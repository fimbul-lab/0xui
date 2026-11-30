# Astro: the smoke page is one React island on the index page.
CSS=src/styles/global.css

scaffold() { shadcn_init --template astro --name app; }

add_page() {
  cp "$SMOKE_APP" src/components/smoke-app.tsx
  cat > src/pages/index.astro <<'ASTRO'
---
import Layout from "@/layouts/main.astro"
import SmokeApp from "@/components/smoke-app"
---

<Layout>
  <SmokeApp client:load />
</Layout>
ASTRO
}
