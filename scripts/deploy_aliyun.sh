#!/usr/bin/env bash
set -euo pipefail

# Simple manual deploy to Aliyun over SSH without CI/CD and no reverse proxy.
# Prerequisites:
# - SSH host alias "aliyun" set up (in ~/.ssh/config) and reachable
# - Docker installed on the server and current user has permission to run it
# - Port 80 open in the server security group / firewall

REMOTE_HOST=${REMOTE_HOST:-aliyun}
REMOTE_DIR=${REMOTE_DIR:-$HOME/apps/ppt-frame}
IMAGE_NAME=${IMAGE_NAME:-ppt-frame:latest}
CONTAINER_NAME=${CONTAINER_NAME:-ppt-frame}
HOST_PORT=${HOST_PORT:-80}
APP_PORT=${APP_PORT:-3000}

echo "==> Rsync sources to $REMOTE_HOST:$REMOTE_DIR"
ssh "$REMOTE_HOST" "mkdir -p '$REMOTE_DIR'"
rsync -az --delete --exclude 'node_modules' --exclude '.next' --exclude '.git' ./ "$REMOTE_HOST":"$REMOTE_DIR"/

echo "==> Build image on server"
ssh "$REMOTE_HOST" "cd '$REMOTE_DIR' && docker build -t '$IMAGE_NAME' ."

echo "==> Restart container on server"
ssh "$REMOTE_HOST" " \
  docker rm -f '$CONTAINER_NAME' 2>/dev/null || true && \
  docker run -d --name '$CONTAINER_NAME' \
    -p ${HOST_PORT}:${APP_PORT} \
    --restart unless-stopped \
    '$IMAGE_NAME'"

echo "==> Done. Visit: http://<server-ip>:${HOST_PORT}"

