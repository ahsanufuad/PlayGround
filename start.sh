#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"
PORT="${PORT:-3000}"
[[ "$PORT" =~ ^[0-9]+$ ]] && (( PORT > 0 && PORT < 65536 )) || { echo "Invalid PORT: $PORT" >&2; exit 1; }
export PORT

if [[ -f package.json ]]; then
  if [[ -f package-lock.json ]]; then
    /usr/bin/time -p npm ci --no-audit --no-fund
  else
    /usr/bin/time -p npm install --no-audit --no-fund
  fi
  if node -e "const p=require('./package.json');process.exit(p.scripts?.build?0:1)"; then
    /usr/bin/time -p npm run build
  fi
fi

# This game is a dependency-free static app; stage it into the deployment directory.
if [[ -f app/index.html ]]; then
  /usr/bin/time -p mkdir -p "$PROJECT_DIR/dist"
  /usr/bin/time -p cp app/index.html "$PROJECT_DIR/dist/index.html"
elif [[ ! -f dist/index.html && -f index.html ]]; then
  /usr/bin/time -p mkdir -p "$PROJECT_DIR/dist"
  /usr/bin/time -p cp index.html "$PROJECT_DIR/dist/index.html"
fi
[[ -f "$PROJECT_DIR/dist/index.html" ]] || { echo 'Build did not produce dist/index.html.' >&2; exit 1; }

DEPLOYMENT_METADATA="/home/runner/work/_temp/omgithub-web/deployment-output.json"
/usr/bin/time -p mkdir -p "$(dirname "$DEPLOYMENT_METADATA")"
/usr/bin/time -p node -e 'const fs=require("node:fs");const path=require("node:path");const out=process.argv[1];fs.writeFileSync(out,JSON.stringify({project:process.argv[2],directory:path.resolve(process.argv[3])})+"\n")' "$DEPLOYMENT_METADATA" "$PROJECT_DIR" "$PROJECT_DIR/dist"

/usr/bin/time -p node "$PROJECT_DIR/scripts/serve-static.mjs"
