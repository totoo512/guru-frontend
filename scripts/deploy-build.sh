#!/usr/bin/env bash
# Build standalone dist/ and pack a deployable tarball (includes hidden .next/).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

SKIP_INSTALL=0
SKIP_BUILD=0
OUT_DIR="${RELEASE_DIR:-$ROOT/release}"

usage() {
  cat <<'EOF'
Usage: scripts/deploy-build.sh [options]

Options:
  --skip-install   Skip npm ci
  --skip-build     Reuse existing dist/ (only repackage)
  --out DIR        Output directory for the tarball (default: ./release)
  -h, --help       Show help

Environment (optional, baked into build-time public config if set before build):
  SITE_URL
  NEXT_PUBLIC_BASE_PATH

After unpacking on the server:
  cd <release-dir>
  ARTICLE_API_BASE_URL=... HOSTNAME=127.0.0.1 PORT=3000 ./start-prod.sh
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --skip-install) SKIP_INSTALL=1; shift ;;
    --skip-build) SKIP_BUILD=1; shift ;;
    --out) OUT_DIR="$2"; shift 2 ;;
    -h|--help) usage; exit 0 ;;
    *) echo "unknown option: $1" >&2; usage; exit 1 ;;
  esac
done

if ! command -v node >/dev/null 2>&1; then
  echo "error: Node.js is required" >&2
  exit 1
fi

NODE_MAJOR="$(node -p "process.versions.node.split('.')[0]")"
echo "==> Node.js $(node -v) (major ${NODE_MAJOR})"
echo "==> branch: $(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo unknown)"
echo "==> commit: $(git rev-parse --short HEAD 2>/dev/null || echo unknown)"

if [[ "$SKIP_INSTALL" -eq 0 ]]; then
  echo "==> npm ci"
  npm ci
else
  echo "==> skip npm ci"
fi

if [[ "$SKIP_BUILD" -eq 0 ]]; then
  echo "==> npm run build"
  npm run build
else
  echo "==> skip build (reuse dist/)"
fi

if [[ ! -f "$ROOT/dist/server.js" ]]; then
  echo "error: dist/server.js missing. Run without --skip-build." >&2
  exit 1
fi

# Ship start helpers with the release payload.
cp "$ROOT/scripts/start-prod.sh" "$ROOT/dist/start-prod.sh"
cp "$ROOT/scripts/ecosystem.config.cjs" "$ROOT/dist/ecosystem.config.cjs"
chmod +x "$ROOT/dist/start-prod.sh"

BRANCH="$(git rev-parse --abbrev-ref HEAD 2>/dev/null | tr '/' '-' || echo local)"
COMMIT="$(git rev-parse --short HEAD 2>/dev/null || echo unknown)"
STAMP="$(date +%Y%m%d-%H%M%S)"
NAME="guru-frontend-${BRANCH}-${COMMIT}-${STAMP}.tar.gz"

mkdir -p "$OUT_DIR"
ARCHIVE="$OUT_DIR/$NAME"

echo "==> packing dist/ -> ${ARCHIVE}"
# -C dist . keeps hidden .next/ and avoids nesting an extra dist/ folder.
tar -czf "$ARCHIVE" -C "$ROOT/dist" .

BYTES="$(wc -c < "$ARCHIVE" | tr -d ' ')"
echo ""
echo "Release ready:"
echo "  archive: $ARCHIVE"
echo "  size:    ${BYTES} bytes"
echo ""
echo "Deploy:"
echo "  1. Upload the archive to the server"
echo "  2. mkdir -p /path/to/app && tar -xzf $NAME -C /path/to/app"
echo "  3. cd /path/to/app"
echo "  4. PM2 (recommended):"
echo "       pm2 delete speakguru-official-website 2>/dev/null || true"
echo "       HOSTNAME=127.0.0.1 PORT=3000 ARTICLE_API_BASE_URL=https://... pm2 start ecosystem.config.cjs"
echo "       # or: pm2 start server.js --name speakguru-official-website --update-env"
echo "     Manual / no PM2:"
echo "       ARTICLE_API_BASE_URL=https://... HOSTNAME=127.0.0.1 PORT=3000 ./start-prod.sh"
echo ""
echo "Notes:"
echo "  - Do NOT point PM2 at start-prod.sh (PM2 runs it with Node and crashes)."
echo "  - Build on the same OS/arch/Node major as production (Linux → build on Linux)."
echo "  - Do not run npm install on the server; dist already includes runtime deps."
echo "  - Proxy with Nginx to 127.0.0.1:\$PORT."
