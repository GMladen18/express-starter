---
paths:
  - "src/views/**/*.njk"
---

# Views (Nunjucks templates)

- Nunjucks works like Jinja: https://mozilla.github.io/nunjucks/templating.html
- Every page starts with `{% extends "base.njk" %}` and fills `{% block title %}` and `{% block content %}`. Shared layout (header, nav, footer) goes in `base.njk` only; small reusable pieces go in `views/partials/` and are added with `{% include %}`.
- One subfolder per controller: `views/<feature>/<page>.njk`.
- Links, form actions and static files use root paths that match the routes and files exactly: `href="/recipes/{{ recipe.id }}"`, `src="/img/logo.png"` (files in `src/public/` are served from `/`).
- No logic beyond display: loops, `if`, filters for formatting, and printing values. Never compute or fetch data in a view; do that in the controller or model.
- Output is auto-escaped. Never use `| safe` on user input.
- Every `<form method="post">` and input has a clear `name`.
- No inline `style="..."`, `<script>` blocks or `onclick=` attributes. Styles go in `src/public/css/style.css`; scripts go in `src/public/js/` and are loaded in `{% block scripts %}` (see the javascript rule). Library `<script>`/`<link>` tags with pinned CDN URLs go in `{% block scripts %}` / `{% block head %}`.
- Design options live in `views/design_lab/<topic>/a.njk`, `b.njk`, `c.njk` (each extends `base.njk`, uses sample content, no data from the database). They are drafts: once the student picks one, it moves into the real view and the topic folder is deleted.
- Hook JavaScript to elements with `data-` attributes (`data-action="..."`), not with styling classes.
- Content and forms must work without JavaScript; JavaScript only enhances them.
- Use semantic, accessible markup: one `<h1>` per page, `alt` text on images, `<label>` for every input, buttons for actions and links for navigation.
