# Next.js (App Router): the smoke page lives on /smoke.
CSS=app/globals.css

scaffold() { shadcn_init --template next --name app; }

# 0xui uses BigInt literals, which need ES2020+.
fixup() {
  sed -i.bak 's/"target": "ES2017"/"target": "ES2022"/' tsconfig.json
  rm tsconfig.json.bak
  grep -q '"target": "ES2022"' tsconfig.json
}

# 0xui files ship without "use client": mount them from a client boundary.
add_page() {
  mkdir -p app/smoke
  { echo '"use client";'; echo; cat "$SMOKE_APP"; } > app/smoke/page.tsx
}
