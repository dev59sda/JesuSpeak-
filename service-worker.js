const CACHE_NAME = "jesuspeak-cache-v3";

const urlsToCache = [
  "/",
  "/index.html",
  "/home.html",
  "/reader.html",
  "/reflection.html",
  "/belikeJesus.html",
  
  

  "/manifest.json",
  "/service-worker.js",

  "/css/style.css",
  "/css/home.css",
  "/css/responsive.css",
  "/css/splash.css",

  "/js/app.js",
  "/js/home.js",
  "/js/reader.js",
  "/js/slider.js",
  "/js/splash.js",

  "/assets/data/quotes.js",
  "/assets/data/matthew.json",
"/assets/data/mark.json",
"/assets/data/luke.json",
"/assets/data/john.json",
  
];

// Install
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
      .then(() => self.skipWaiting())
  );
});

// Activate
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      )
    ).then(() => self.clients.claim())
  );
});

// Fetch
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});