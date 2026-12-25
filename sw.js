"use strict";

// Precache the entire app shell. Cache Storage is shared by all projects on the
// same origin, so include the registration scope to isolate GitHub Pages repos.
const CACHE_PREFIX = "calsa-shell:" + self.registration.scope + ":";
const CACHE_NAME = CACHE_PREFIX + "e419625f1a46";
const APP_FILES = [
  "./",
  "./index.html",
  "./styles.css",
  "./foods.js",
  "./app.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
];
const APP_URLS = new Set(
  APP_FILES.map((path) => new URL(path, self.registration.scope).href),
);
const HOME_URL = new URL("./", self.registration.scope).href;
const INDEX_URL = new URL("./index.html", self.registration.scope).href;

self.addEventListener("install", (event) => {
  // Install only when the whole offline shell was saved successfully.
  // Bypass HTTP cache to avoid mixing assets from different deployments.
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        cache.addAll(
          APP_FILES.map(
            (path) =>
              new Request(new URL(path, self.registration.scope), {
                cache: "reload",
              }),
          ),
        ),
      ),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      // Delete old versions of this app only, not other repos' caches.
      const names = await caches.keys();
      await Promise.all(
        names
          .filter(
            (name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME,
          )
          .map((name) => caches.delete(name)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;

  // Do not intercept or persist Groq/Gemini/Open Food Facts requests,
  // credentials, external image requests, non-GETs, or other websites.
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Cache-first for the installed version of the app, including navigation
  // to the app's root or index.html (with optional query/hash).
  // This keeps HTML, CSS, and JS from a single matching deployment.
  const cleanUrl = new URL(url.href);
  cleanUrl.search = "";
  cleanUrl.hash = "";
  if (
    request.mode === "navigate" &&
    (cleanUrl.href === HOME_URL || cleanUrl.href === INDEX_URL)
  ) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        return (
          (await cache.match(cleanUrl.href)) ||
          (await cache.match(INDEX_URL)) ||
          fetch(request)
        );
      })(),
    );
    return;
  }

  if (APP_URLS.has(url.href)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        return (await cache.match(request)) || fetch(request);
      })(),
    );
  }
});
