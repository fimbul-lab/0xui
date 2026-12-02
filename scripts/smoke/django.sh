# Django + Inertia + React: the smoke page replaces the Home page.
# No one-command scaffold exists, so this writes the Inertia/Vite wiring itself.
# Needs Python 3.12+ and uv on PATH (CI: astral-sh/setup-uv).
CSS=frontend/css/main.css

scaffold() {
  mkdir app && cd app
  uv init --bare --python 3.12
  uv add django inertia-django django-vite
  uv run django-admin startproject config .
  printf '{ "private": true, "type": "module", "scripts": { "build": "vite build" } }\n' > package.json
  bun add react react-dom @inertiajs/react
  bun add -d vite @vitejs/plugin-react typescript tailwindcss @tailwindcss/vite @types/react @types/react-dom @types/node
  mkdir -p frontend/js frontend/css frontend/pages templates
  cat > tsconfig.json <<'JSON'
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ESNext", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "types": ["vite/client"],
    "paths": { "@/*": ["./frontend/*"] }
  },
  "include": ["frontend"]
}
JSON
  cat > vite.config.ts <<'TS'
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "frontend") } },
  base: "/static/",
  build: {
    manifest: "manifest.json",
    outDir: "frontend/dist",
    emptyOutDir: true,
    rollupOptions: { input: "frontend/js/main.tsx" },
  },
});
TS
  echo '@import "tailwindcss";' > frontend/css/main.css
  cat > frontend/js/main.tsx <<'TSX'
import { createInertiaApp } from "@inertiajs/react";
import "../css/main.css";

void createInertiaApp({
  resolve: (name) => {
    const pages = import.meta.glob("../pages/**/*.tsx", { eager: true });
    return pages[`../pages/${name}.tsx`] as never;
  },
  http: { xsrfCookieName: "csrftoken", xsrfHeaderName: "X-CSRFToken" },
});
TSX
  cat > templates/base.html <<'HTML'
{% load django_vite %}
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    {% vite_hmr_client %}
    {% vite_react_refresh %}
    {% vite_asset 'frontend/js/main.tsx' %}
  </head>
  <body>
    {% block inertia %}{% endblock %}
  </body>
</html>
HTML
  cat >> config/settings.py <<'PY'

# Inertia + Vite
import os

INSTALLED_APPS += ["django_vite", "inertia"]
MIDDLEWARE += ["inertia.middleware.InertiaMiddleware"]
INERTIA_LAYOUT = "base.html"
TEMPLATES[0]["DIRS"] = [BASE_DIR / "templates"]
DJANGO_VITE = {
    "default": {
        "dev_mode": os.environ.get("VITE_DEV") == "1",
        "manifest_path": BASE_DIR / "frontend" / "dist" / "manifest.json",
    }
}
STATICFILES_DIRS = [BASE_DIR / "frontend" / "dist"]
PY
  printf 'from inertia import render\n\n\ndef home(request):\n    return render(request, "Home")\n' > config/views.py
  printf '\nfrom . import views  # noqa: E402\n\nurlpatterns += [path("", views.home)]\n' >> config/urls.py
  echo '<h1>placeholder</h1>' > frontend/pages/Home.tsx
  shadcn_init
  cd ..
}

add_page() { cp "$SMOKE_APP" frontend/pages/Home.tsx; }

build_app() {
  bun run build
  bunx tsc --noEmit
  uv run python manage.py check
  # Django must resolve the built manifest and render the Inertia page.
  uv run python manage.py shell -c '
from django.test import Client
r = Client(HTTP_HOST="localhost").get("/")
html = r.content.decode()
assert r.status_code == 200 and "/static/assets/main-" in html and "\"component\": \"Home\"" in html, html
'
}
