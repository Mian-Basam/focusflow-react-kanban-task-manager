#!/usr/bin/env bash
# ------------------------------------------------------------
# run.sh - one-command launcher for FocusFlow (React + Vite)
#
# Usage:
#   ./run.sh            Install dependencies (if needed) and start the dev server
#   ./run.sh build      Create a production build in ./dist
#   ./run.sh preview    Build, then serve the production bundle locally
#   ./run.sh lint       Run ESLint
# ------------------------------------------------------------
set -euo pipefail
cd "$(dirname "$0")"

MODE="${1:-dev}"

# 1. Check Node.js (Vite 8 needs Node 20.19+ or 22.12+)
if ! command -v node >/dev/null 2>&1; then
  echo "Error: Node.js is not installed. Get it from https://nodejs.org" >&2
  exit 1
fi
NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]')"
if [ "$NODE_MAJOR" -lt 20 ]; then
  echo "Error: Node.js 20+ is required (found $(node -v))." >&2
  exit 1
fi

# 2. Install dependencies on first run or when package.json changed
if [ ! -d node_modules ] || [ package.json -nt node_modules ]; then
  echo "Installing dependencies..."
  if [ -f package-lock.json ]; then npm ci; else npm install; fi
fi

# 3. Run the requested mode
case "$MODE" in
  dev)     npm run dev ;;
  build)   npm run build ;;
  preview) npm run build && npm run preview ;;
  lint)    npm run lint ;;
  *) echo "Unknown mode: $MODE (use dev | build | preview | lint)" >&2; exit 1 ;;
esac
