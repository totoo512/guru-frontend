#!/usr/bin/env bash
# Manual / systemd start helper for the unpacked release directory.
# For PM2: use server.js (or ecosystem.config.cjs), NOT this file.
set -euo pipefail

cd "$(dirname "$0")"

export NODE_ENV=production
export HOSTNAME="${HOSTNAME:-127.0.0.1}"
export PORT="${PORT:-3000}"

if [[ ! -f server.js ]]; then
  echo "error: server.js not found. Unpack the release archive first, then run this script from that directory." >&2
  exit 1
fi

echo "Starting SpeakGuru site on ${HOSTNAME}:${PORT}"
if [[ -n "${ARTICLE_API_BASE_URL:-}" ]]; then
  echo "ARTICLE_API_BASE_URL=${ARTICLE_API_BASE_URL}"
fi

exec node server.js
