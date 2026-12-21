# TechStore — Vanilla JS and React

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Use the controls to switch between Vanilla JS and React, or between Fetch and Axios. The app uses the same product data and Bootstrap layout in both modes.

## Build and preview

```bash
npm run build
npm run preview
```

Vite writes the static site to `dist/`. The config uses relative asset paths (`base: './'`), suitable for a static subdirectory. For a GitHub Pages project site, set `base` in `vite.config.js` to `'/repository-name/'`, then rebuild and publish the contents of `dist/`.

`package-lock.json` records the resolved dependency versions. Keep it with the source; do not include `node_modules/` in source archives.

## Source map

- `src/services/products.js`: Fetch/Axios HTTP client comparison.
- `src/vanilla/app.js`: DOM creation, event listeners and explicit rendering.
- `src/react/App.jsx`: JSX, components, props, state, effects and conditional/list rendering.
- `public/data/products.json`: shared TechStore data copied to `dist/data/products.json` for static hosting.
