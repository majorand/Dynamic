# Dynamic Frontend for GitHub Pages

Static frontend for Dynamic. These files live in `docs/` so GitHub Pages can serve them.

## Setup

1. Build the Dynamic bundles from the repo root:
   ```bash
   npm install
   npm run build
   ```

2. Copy the built files into `docs/dynamic/` next to `dynamic.config.js`:
   - `dynamic.client.js`
   - `dynamic.handler.js`
   - `dynamic.worker.js`

   Prebuilt copies are already in `docs/examples/uv-dynamic-multi/dynamic/`.

3. Point `bare.path` in `docs/dynamic/dynamic.config.js` at a working Bare server. GitHub Pages cannot run the Bare server itself.

4. Enable GitHub Pages:
   - Settings → Pages
   - Source: Deploy from a branch
   - Branch: `main`
   - Folder: `/docs`

5. Open https://majorand.github.io/Dynamic/
