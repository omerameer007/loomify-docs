# Loomify documentation

The public documentation and support site for the Loomify Shopify theme by Themora, served by GitHub Pages from the root of the `main` branch.

## Edit and rebuild

- Guide chapters come from the theme's `docs/merchant-guide.md`. To update them, rebuild with its path:
  `node build.mjs "F:/shopfiy themes/themora/docs/merchant-guide.md"`
- Support and Changelog are in `src/support.md` and `src/changelog.md`.
- The support form link, support email, reply time and version are in `site.json`.
- Styles are in `src/style.css`.

`node build.mjs` writes the HTML pages to this folder. Commit them with the sources: GitHub Pages serves the files as they are (`.nojekyll`). No dependencies; Node 18 or later.
