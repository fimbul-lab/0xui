# TanStack Start: the smoke page lives on /smoke.
CSS=src/styles.css

scaffold() { shadcn_init --template start --name app; }

add_page() {
  cp "$SMOKE_APP" src/smoke-app.tsx
  cat > src/routes/smoke.tsx <<'TSX'
import { createFileRoute } from "@tanstack/react-router"
import App from "@/smoke-app"

export const Route = createFileRoute("/smoke")({ component: App })
TSX
}
