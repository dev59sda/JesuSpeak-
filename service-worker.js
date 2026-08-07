/*====================================
JESUSPEAK SERVICE WORKER V4.0
====================================*/

const CACHE_NAME = "jesuspeak-cache-v4.0";

const urlsToCache = [

    "/",
    "index.html",
    "main.html",
    "belikeJesus.html",
    "books.html",
    "reader.html",
    "reflection.html",
    "digest.html",
    "chapter.html",

    "manifest.json",

    "css/style.css",
    "css/home.css",
    "css/responsive.css",
    "css/reader.css",

    "js/home.js",
    "js/scriptureEngine.js",
    "js/favorites.js",
    "js/search.js",
    "js/reader.js",

    "assets/data/quotes.js",
    "assets/data/source/Matthew.json",
    "assets/data/source/Mark.json",
    "assets/data/source/Luke.json",
    "assets/data/source/John.json",

    "assets/images/logo/logo.png"
];

/*====================================
INSTALL
====================================*/

self.addEventListener("install", event => {

    self.skipWaiting();

    event.waitUntil(

        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))

    );

});

/*====================================
ACTIVATE
====================================*/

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

        )

    );

    self.clients.claim();

});

/*====================================
FETCH
====================================*/

self.addEventListener("fetch", event => {

    if (event.request.method !== "GET") return;

    event.respondWith(

        caches.match(event.request)
            .then(cached => {

                if (cached) {
                    return cached;
                }

                return fetch(event.request);

            })
            .catch(() => caches.match("main.html"))

    );

});