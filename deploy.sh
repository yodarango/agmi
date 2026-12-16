#!/usr/bin/env bash
set -euo pipefail

# Deploy the current local working tree; unlike the Bennana script, this does
# not automatically commit, push, or reset a remote Git checkout.
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SSH_TARGET="${SSH_TARGET:-root@96.30.194.79}"
REMOTE_ROOT="/var/www/repos/agmi"
REMOTE_DIR="$REMOTE_ROOT/app"

echo "Preparing the dedicated deployment directory on $SSH_TARGET..."
ssh -o BatchMode=yes "$SSH_TARGET" "set -eu; if [ -e '$REMOTE_DIR' ] && [ ! -f '$REMOTE_ROOT/.agmi-managed' ]; then echo 'Refusing to overwrite an unmanaged deployment directory' >&2; exit 1; fi; mkdir -p '$REMOTE_DIR'; touch '$REMOTE_ROOT/.agmi-managed'"

echo "Syncing the application..."
rsync -az --delete \
  --exclude '.git/' --exclude 'node_modules/' --exclude 'dist/' \
  --exclude '.DS_Store' \
  "$ROOT_DIR/" "$SSH_TARGET:$REMOTE_DIR/"

echo "Building and starting the container..."
ssh -o BatchMode=yes "$SSH_TARGET" "set -eu; cd '$REMOTE_DIR'; docker compose -p agmi build; docker compose -p agmi up -d; for i in \$(seq 1 30); do if curl -fsS http://127.0.0.1:8017/ >/dev/null; then echo 'Application is responding on port 8017'; exit 0; fi; sleep 2; done; docker compose -p agmi logs --tail=50; exit 1"

echo "Deployment complete. Check https://tmp.danielrangel.net/"