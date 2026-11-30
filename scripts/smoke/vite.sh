# Vite: the smoke page replaces App.tsx.
CSS=src/index.css

scaffold() { shadcn_init --template vite --name app; }

add_page() { cp "$SMOKE_APP" src/App.tsx; }
