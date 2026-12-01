# Lux Protocol website

Static site (GitHub Pages). No build step.

| Page | File | Script |
|---|---|---|
| Home | `index.html` | `assets/js/home.js` |
| Aerial Matrix | `aerial-matrix.html` | `assets/js/aerial.js` |
| Documentation | `documentation.html` | `assets/js/docs.js` |
| Updates | `updates.html` | `assets/js/updates.js` |

Shared: `assets/css/site.css` (styles, theme colors at the top, nav glass styles under "NAV") and `assets/js/site.js` (the `SITE` content object + helpers).

## Common edits
- **Team, advisors, sponsors, subsystems, supported modules, how-to-use steps, diagrams, YouTube ID:** edit the `SITE` object in `assets/js/site.js`.
- **Documents:** drop files in `/documents` (reports) or `/presentations` (design-review decks). They are listed on the Documentation page automatically; add a nice title/description in `SITE.docMeta`.
- **Blog posts:** copy `blogs/_template.md`, rename it (e.g. `2026-11-20-week-12.md`), add a thumbnail at the `image:` path. Files starting with `_` are ignored.
- **Nav links:** the nav/footer markup is repeated at the top/bottom of each of the four HTML files.
- **3D drone model:** `assets/models/fc450.glb` is shown on the home page (the viewer library is bundled in `assets/js/vendor/`). The animated stand-in drone shows until it loads. **Browsers block 3D models when you double-click `index.html`** (file://), so preview with a local server: run `python -m http.server` in this folder and open http://localhost:8000. GitHub Pages works normally.
- When replacing the model: keep textures at 2048 px or smaller and avoid hundreds of separate meshes (`npx @gltf-transform/cli dedup|prune|join|resize|quantize` can do this). Avoid meshopt/Draco compression, which would add an external decoder download.
