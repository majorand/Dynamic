// Service worker for Dynamic
// Note: This assumes the built Dynamic files are served from /dynamic/
// and a Bare server is available (local or external).

importScripts('/dynamic/dynamic.config.js');
importScripts('/dynamic/dynamic.worker.js');

const dynamic = new Dynamic();
self.dynamic = dynamic;

self.addEventListener('fetch', event => {
  event.respondWith(
    (async () => {
      if (await dynamic.route(event)) {
        return await dynamic.fetch(event);
      }
      return await fetch(event.request);
    })()
  );
});
