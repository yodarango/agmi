"""Optional Mac-host integration test; uses temporary Git and Docker resources."""
import os
from pathlib import Path
import shutil
import socket
import subprocess
import sys
import tempfile
import threading
import unittest
from unittest import mock
import uuid


ROOT = Path(__file__).resolve().parents[1]
DASHBOARD = Path('/Users/vps/repos/fruitbasket/app')


@unittest.skipUnless(os.environ.get('AGMI_DEPLOY_INTEGRATION') == '1',
                     'set AGMI_DEPLOY_INTEGRATION=1 on the hosting Mac')
class DeployIntegrationTest(unittest.TestCase):
    def test_deploy_script_through_dashboard_to_isolated_container(self):
        sys.path.insert(0, str(DASHBOARD))
        self.addCleanup(sys.path.remove, str(DASHBOARD))
        import server

        with tempfile.TemporaryDirectory(prefix='.agmi-deploy-test-', dir='/Users/vps/repos') as tmp:
            root = Path(tmp)
            remote, client, production = root / 'remote.git', root / 'client', root / 'production'
            def run(*args, cwd=None, env=None):
                return subprocess.run(args, cwd=cwd, env=env, check=True, text=True,
                                      stdout=subprocess.PIPE, stderr=subprocess.PIPE, timeout=180)
            run('git', 'init', '--bare', '--initial-branch=main', str(remote))
            run('git', 'clone', str(remote), str(client))
            run('git', 'config', 'user.name', 'Deploy Integration Test', cwd=client)
            run('git', 'config', 'user.email', 'deploy-test@example.invalid', cwd=client)
            for name in ('deploy.sh', '.gitignore', '.dockerignore', 'Dockerfile', 'go.mod', 'main.go',
                         'package.json', 'package-lock.json', 'index.html', 'postcss.config.js',
                         'tailwind.config.js', 'vite.config.mjs'):
                shutil.copy2(ROOT / name, client / name)
            for name in ('src', 'public'):
                shutil.copytree(ROOT / name, client / name)
            with socket.socket() as sock:
                sock.bind(('127.0.0.1', 0))
                port = sock.getsockname()[1]
            project = 'agmitest' + uuid.uuid4().hex[:12]
            image = project + ':test'
            compose = (ROOT / 'docker-compose.mac.yml').read_text()
            compose = compose.replace('name: mac-agmi', 'name: ' + project)
            compose = compose.replace('image: agmi:mac', 'image: ' + image)
            compose = compose.replace('127.0.0.1:5000:5000', f'127.0.0.1:{port}:5000')
            (client / 'docker-compose.mac.yml').write_text(compose)
            run('git', 'add', '-A', cwd=client)
            run('git', 'commit', '-m', 'Initial test revision', cwd=client)
            run('git', 'push', '-u', 'origin', 'main', cwd=client)
            run('git', 'clone', '--branch', 'main', str(remote), str(production))
            marker = 'agmi-isolated-deploy-test-' + uuid.uuid4().hex
            with (client / 'index.html').open('a') as f:
                f.write('\n<!-- ' + marker + ' -->\n')

            app = {'agmi': {'project': 'production', 'container': project + '-app-1', 'port': port}}
            targets = {'agmi': {'project': project, 'file': 'docker-compose.mac.yml', 'service': 'app', 'source': 'app'}}
            dashboard = server.DashboardServer(('127.0.0.1', 0), server.Handler)
            dashboard.password_required = True
            dashboard.password = 'isolated-integration-password'
            thread = threading.Thread(target=dashboard.serve_forever, daemon=True)
            password_file = root / 'password'
            password_file.write_text(dashboard.password + '\n')
            fake_bin = root / 'bin'
            fake_bin.mkdir()
            wrapper = fake_bin / 'curl'
            # The isolated dashboard speaks HTTP, so rewrite the one fixed URL and
            # supply the headers normally forwarded by Cloudflare.
            wrapper.write_text('#!/bin/sh\nset -- "$@"\n'
                               'exec /usr/bin/curl --fail --silent --show-error --max-time 180 '
                               '-H "Host: vps.shrood.app" -H "X-Forwarded-Proto: https" '
                               '-H "Origin: https://vps.shrood.app" -H "Content-Type: application/json" '
                               '--data-binary @- "http://127.0.0.1:%s/deploy/agmi"\n' % dashboard.server_port)
            wrapper.chmod(0o755)
            env = dict(os.environ, PATH=str(fake_bin) + os.pathsep + os.environ['PATH'],
                       DEPLOY_PASSWORD_FILE=str(password_file))
            docker = '/Applications/Docker.app/Contents/Resources/bin/docker'
            try:
                with mock.patch.object(server.mac_snapshot, 'REPOS', root), \
                     mock.patch.object(server, 'APPS', app), mock.patch.object(server, 'DEPLOY_TARGETS', targets):
                    thread.start()
                    result = run(str(client / 'deploy.sh'), 'Deploy test update', cwd=client, env=env)
                    self.assertIn('Deployment complete', result.stdout)
                    response = run('/usr/bin/curl', '-fsS', f'http://127.0.0.1:{port}/')
                    self.assertIn(marker, response.stdout)
                    self.assertEqual(run('git', 'rev-parse', 'HEAD', cwd=client).stdout,
                                     run('git', 'rev-parse', 'HEAD', cwd=production).stdout)
            finally:
                dashboard.shutdown()
                dashboard.server_close()
                if thread.is_alive():
                    thread.join(timeout=5)
                subprocess.run([docker, 'compose', '-p', project, '-f', str(production / 'docker-compose.mac.yml'),
                                'down', '--rmi', 'local'], stdout=subprocess.DEVNULL,
                               stderr=subprocess.DEVNULL, timeout=90, check=False)


if __name__ == '__main__':
    unittest.main()