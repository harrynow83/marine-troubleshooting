#!/usr/bin/env bash
set -euo pipefail

PORT=3001
BASE_URL="http://localhost:${PORT}"

echo "Starting backend for tests..."
node server.js > test-backend.log 2>&1 &
PID=$!

trap 'echo "Cleaning up"; kill $PID >/dev/null 2>&1 || true' EXIT

# wait for server
for i in {1..20}; do
  if curl -sSf "${BASE_URL}/api/status" >/dev/null 2>&1; then
    echo "Backend ready"
    break
  fi
  sleep 0.5
done

# Run checks
echo "Checking /api/status"
STATUS=$(curl -sSf "${BASE_URL}/api/status")
if ! echo "$STATUS" | grep -q 'voltage'; then
  echo "status payload missing voltage"; exit 1
fi

echo "Checking /api/config"
CONFIG=$(curl -sSf "${BASE_URL}/api/config")
if ! echo "$CONFIG" | grep -q 'device'; then
  echo "config payload missing device"; exit 1
fi

echo "Checking POST /api/move/up"
UP=$(curl -sSf -X POST "${BASE_URL}/api/move/up")
if ! echo "$UP" | grep -q 'ok'; then
  echo "/api/move/up failed"; exit 1
fi

echo "Checking POST /api/stop"
STOP=$(curl -sSf -X POST "${BASE_URL}/api/stop")
if ! echo "$STOP" | grep -q 'ok'; then
  echo "/api/stop failed"; exit 1
fi

echo "All backend endpoint checks passed"

# success
exit 0
