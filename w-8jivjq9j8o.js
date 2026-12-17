// Stores nothing. Only shows a simple page if the device is offline.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;height:100vh;display:grid;place-items:center;background:#020617;color:#eef4ff;font-family:system-ui,sans-serif"><p>You are offline. Connect to the internet and try again.</p></body>',
    { headers: { "Content-Type": "text/html; charset=utf-8" } })));
});
