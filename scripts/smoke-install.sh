#!/usr/bin/env bash
# Installs every 0xui registry item into a fresh shadcn app for one React
# framework, renders them on a page, and builds. Proves `shadcn add @0xui/<item>`
# yields code that compiles. Run after `bun run registry:build`.
#
#   scripts/smoke-install.sh [vite|next|react-router|start|astro|laravel|rails|django]
#
# SMOKE_DIR: where to scaffold (default: a temp dir).
# SMOKE_PORT: registry port (default: 4399).
# SMOKE_NO_SERVE=1: reuse a registry already served on SMOKE_PORT.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TEMPLATE="${1:-vite}"
WORK="${SMOKE_DIR:-$(mktemp -d)}"
PORT="${SMOKE_PORT:-4399}"
SMOKE_APP="$ROOT/scripts/smoke-app.tsx"

# stdin from /dev/null: fail instead of hanging if shadcn adds a new prompt.
# 0xui ships its own primitives on ui-sdk, so --base only skips the flavor prompt.
shadcn_init() {
  bunx --bun shadcn@latest init "$@" --base base --preset nova --no-monorepo --yes </dev/null
}

# Defaults a template can override.
fixup() { :; }
build_app() { bun run build; }

# Each template sets CSS (the global stylesheet) and defines scaffold (creates
# ./app) and add_page (puts smoke-app.tsx on a page).
if [ ! -f "$ROOT/scripts/smoke/$TEMPLATE.sh" ]; then
  echo "Unknown template: $TEMPLATE" >&2
  exit 1
fi
# shellcheck source=/dev/null
source "$ROOT/scripts/smoke/$TEMPLATE.sh"

# Serve the freshly built registry.
if [ -z "${SMOKE_NO_SERVE:-}" ]; then
  bun -e "Bun.serve({ port: $PORT, fetch: (req) => new Response(Bun.file('$ROOT/public' + new URL(req.url).pathname)) })" &
  SERVER=$!
  trap 'kill $SERVER' EXIT
fi

mkdir -p "$WORK"
cd "$WORK"
scaffold
cd app
fixup

# ui-sdk's cascade layer must come first in the global stylesheet.
printf '@layer ui-sdk;\n' | cat - "$CSS" > "$CSS.tmp"
mv "$CSS.tmp" "$CSS"

# Point the @0xui namespace at the local server.
bun -e "
const c = await Bun.file('components.json').json();
c.registries = { '@0xui': 'http://localhost:$PORT/r/{name}.json' };
await Bun.write('components.json', JSON.stringify(c, null, 2));
"

ITEMS=$(bun -e "console.log((await Bun.file('$ROOT/registry.json').json()).items.map(i => '@0xui/' + i.name).join(' '))")
# shellcheck disable=SC2086 # one argument per item
bunx --bun shadcn@latest add $ITEMS --yes --overwrite </dev/null

add_page
build_app
echo "Smoke install OK ($TEMPLATE): $ITEMS"
