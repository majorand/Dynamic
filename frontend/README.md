# Dynamic Frontend for GitHub Pages

This is a static frontend for the Dynamic interception proxy, designed to work with GitHub Pages.

## Setup

1. Build the Dynamic bundles (from the root of the repo):
   ```bash
   npm install
   npm run build
   ```
   This produces the client/worker/handler files.

2. Copy the built files into a `dynamic/` folder next to these frontend files:
   - `dynamic.client.js`
   - `dynamic.handler.js`
   - `dynamic.worker.js`
   - `dynamic.config.js` (or use the one already here)

   You can also copy the prebuilt ones from `docs/examples/uv-dynamic-multi/dynamic/`.

3. (Optional but required for full proxying) Point the `bare.path` in `dynamic.config.js` to a working Bare server.
   - Local: `/bare/` (only works if you also run a Node server)
   - External: full URL to a public Bare v2 server

4. Enable GitHub Pages:
   - Go to repo Settings → Pages
   - Source: Deploy from a branch
   - Branch: `main` / folder: `/` (or put these files in `/docs` and choose `/docs`)
   - Or use the `gh-pages` branch

5. Visit `https://majorand.github.io/Dynamic/` (or whatever path you choose).

The service worker registers under `/service/`. Enter a URL and it will route through Dynamic.

**Note:** Pure static hosting cannot run the Bare server itself. The frontend + SW work on GH Pages; the transport needs an external Bare endpoint.
