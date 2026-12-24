// This domain used to serve an Angular PWA. This worker uninstalls it
// from browsers that still have it.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith("ngsw:")).map((k) => caches.delete(k)));
      await self.registration.unregister();
    })(),
  );
});
