# Rails + Inertia + React: the smoke page replaces the home page.
# Needs Ruby 3.4+, Rails (`gem install rails`), Bundler, Node 22+ and Bun on PATH
# (CI: ruby/setup-ruby, actions/setup-node, oven-sh/setup-bun). Rails's own
# `rails new` runs bundle and npm install, so no other tooling is needed.
CSS=app/javascript/entrypoints/application.css

# The inertia-rails generator (React, TypeScript, Tailwind) is the official
# way to start; its env vars answer every prompt. Then a plain `shadcn init`.
scaffold() {
  INERTIA_FRAMEWORK=react INERTIA_STARTER_KIT=0 INERTIA_TS=1 INERTIA_TAILWIND=1 \
    INERTIA_SHADCN=0 INERTIA_ESLINT=0 INERTIA_SSR=1 INERTIA_TYPELIZER=0 \
    INERTIA_ALBA=0 INERTIA_SYSTEM_TESTS=0 INERTIA_TEST_FRAMEWORK=minitest \
    rails new app -m https://inertia-rails.dev --skip-git --skip-kamal --skip-docker </dev/null
  (cd app && shadcn_init)
}

# The starter turns the React Compiler on, which turns bigint literals like
# `0n` into undefined, so the page renders blank. Turn it off. Also lift the
# TS target to ES2023 (0xui uses Intl roundingMode).
fixup() {
  sed -i.bak \
    -e 's/import react, { reactCompilerPreset }/import react/' \
    -e '/@rolldown\/plugin-babel/d' \
    -e '/reactCompilerPreset/d' vite.config.ts
  rm vite.config.ts.bak
  if grep -q -i compiler vite.config.ts; then
    echo "React Compiler still on in vite.config.ts" >&2
    exit 1
  fi
  sed -i.bak 's/ES2022/ES2023/g' tsconfig.app.json
  rm tsconfig.app.json.bak
}

add_page() { cp "$SMOKE_APP" app/javascript/pages/home/index.tsx; }

build_app() {
  # Production assets, then the SSR bundle (ssr/ssr.js).
  RAILS_ENV=production bin/rails assets:precompile
  bunx vite build --ssr
  # composite is on in the starter's tsconfig and breaks declaration emit.
  bunx tsc -p tsconfig.app.json --composite false --incremental false
  # Boot Rails on the built assets. Puma starts the Inertia SSR process on the
  # first request, and that request can still come back as the client shell
  # (no data-server-rendered). Keep fetching until the rendered page shows up.
  RAILS_ENV=production SECRET_KEY_BASE=smoke bin/rails server -p 3999 &
  local server=$!
  local html=""
  local ok=0
  for _ in $(seq 1 40); do
    html=$(curl -fsS http://localhost:3999/ 2>/dev/null || true)
    case "$html" in
      *'/vite/assets/inertia-'*'"component":"home\/index"'*'data-server-rendered="true"'*)
        ok=1
        break
        ;;
    esac
    sleep 1
  done
  kill "$server" 2>/dev/null || true
  wait "$server" 2>/dev/null || true
  if [ "$ok" != 1 ]; then
    echo "Rails did not serve the server-rendered Inertia page:" >&2
    echo "$html" | head -c 3000 >&2
    exit 1
  fi
}
