#!/usr/bin/env bash
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Use project-bundled Node.js if system node is not present
if ! command -v node >/dev/null 2>&1; then
  export PATH="$SCRIPT_DIR/.node/bin:$PATH"
fi

echo "🚀 Starting Shared Mobility Web App (DUGO)..."
echo "📍 Local URL: http://localhost:5173"
echo "🌐 Public Tunnel is available via: $SCRIPT_DIR/.tools/cloudflared tunnel --url http://localhost:5173"

npm run dev -- --host
