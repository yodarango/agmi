import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest


ROOT = Path(__file__).resolve().parents[1]


class DeployScriptTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        root = Path(self.temp.name)
        self.remote = root / 'remote.git'
        self.repo = root / 'client'
        subprocess.run(['git', 'init', '--bare', '--initial-branch=main', str(self.remote)], check=True, capture_output=True)
        subprocess.run(['git', 'clone', str(self.remote), str(self.repo)], check=True, capture_output=True)
        self.git('config', 'user.name', 'Deploy Test')
        self.git('config', 'user.email', 'deploy-test@example.invalid')
        shutil.copy2(ROOT / 'deploy.sh', self.repo / 'deploy.sh')
        shutil.copy2(ROOT / '.gitignore', self.repo / '.gitignore')
        (self.repo / 'tracked.txt').write_text('before\n')
        self.git('add', '-A')
        self.git('commit', '-m', 'Initial commit')
        self.git('push', '-u', 'origin', 'main')
        self.password = root / 'password'
        self.password.write_text('test-password\n')
        self.marker = root / 'request.json'
        fake_bin = root / 'bin'
        fake_bin.mkdir()
        fake_curl = fake_bin / 'curl'
        fake_curl.write_text('#!/bin/sh\nprintf "%s\\n" "$@" > "$TEST_CURL_ARGS"\ncat > "$TEST_REQUEST"\nexit "${TEST_CURL_EXIT:-0}"\n')
        fake_curl.chmod(0o755)
        self.env = dict(os.environ, PATH=str(fake_bin) + os.pathsep + os.environ['PATH'],
                        DEPLOY_PASSWORD_FILE=str(self.password), TEST_REQUEST=str(self.marker),
                        TEST_CURL_ARGS=str(root / 'curl-args'))

    def git(self, *args):
        return subprocess.run(['git', '-C', str(self.repo), *args], check=True,
                              capture_output=True, text=True).stdout.strip()

    def run_deploy(self, *args):
        return subprocess.run([str(self.repo / 'deploy.sh'), *args], cwd=self.repo,
                              env=self.env, capture_output=True, text=True)

    def test_commits_pushes_and_requests_agmi_deployment_without_env(self):
        (self.repo / 'tracked.txt').write_text('after\n')
        (self.repo / '.env').write_text('SECRET=not-for-git\n')
        result = self.run_deploy('Update site')
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(json.loads(self.marker.read_text()), {'password': 'test-password'})
        args = (self.marker.parent / 'curl-args').read_text().splitlines()
        self.assertIn('https://vps.shrood.app/deploy/agmi', args)
        self.assertIn('Origin: https://vps.shrood.app', args)
        self.assertEqual(self.git('rev-parse', 'HEAD'), self.git('rev-parse', 'origin/main'))
        self.assertEqual(self.git('show', 'origin/main:tracked.txt'), 'after')
        self.assertNotIn('.env', self.git('ls-tree', '--name-only', 'HEAD').splitlines())

    def test_missing_password_and_wrong_branch_stop_before_request(self):
        self.password.unlink()
        result = self.run_deploy('Update site')
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('Cannot read deployment password', result.stderr)
        self.assertFalse(self.marker.exists())
        self.password.write_text('test-password\n')
        self.git('checkout', '-b', 'feature')
        result = self.run_deploy('Update site')
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('Deployments must start from main', result.stderr)
        self.assertFalse(self.marker.exists())

    def test_request_failure_is_reported(self):
        self.env['TEST_CURL_EXIT'] = '22'
        result = self.run_deploy('Update site')
        self.assertNotEqual(result.returncode, 0)
        self.assertNotIn('Deployment complete', result.stdout)


if __name__ == '__main__':
    unittest.main()