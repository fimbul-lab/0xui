# Laravel + Inertia + React: the smoke page replaces the welcome page.
# Needs PHP, Composer and the Laravel installer on PATH.
CSS=resources/css/app.css

# `shadcn init --template laravel` doesn't scaffold, so use the Laravel
# installer (it fails with --bun), then a plain `shadcn init`.
scaffold() {
  laravel new app --react --no-authentication --database=sqlite --no-boost --no-interaction </dev/null
  (cd app && bun install && shadcn_init)
}

# The React Compiler turns bigint literals like `0n` into undefined, so the
# page renders blank. Turn it off.
fixup() {
  sed -i.bak 's/react({ compiler: true })/react()/' vite.config.ts
  rm vite.config.ts.bak
  if grep -q compiler vite.config.ts; then
    echo "React Compiler still on in vite.config.ts" >&2
    exit 1
  fi
}

add_page() { cp "$SMOKE_APP" resources/js/pages/welcome.tsx; }

build_app() {
  bun run build
  bunx tsc --noEmit
}
