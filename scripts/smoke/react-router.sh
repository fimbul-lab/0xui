# React Router (framework mode): the smoke page replaces the home route.
CSS=app/app.css

scaffold() { shadcn_init --template react-router --name app; }

# The template's alias is "~/", not "@/".
add_page() { sed 's#"@/#"~/#g' "$SMOKE_APP" > app/routes/home.tsx; }
