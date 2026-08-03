/*====================================
JESUSPEAK SERVICE WORKER V2.1
====================================*/

const CACHE_NAME = "jesuspeak-cache-v2.1";

const urlsToCache = [

    "/",
    "index.html",
    "home.html",
    "belikeJesus.html",
    "books.html",
    "reflection.html",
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


/* Install */

self.addEventListener("install", event => {

    event.waitUntil(

        caches.open(CACHE_NAME)

        .then(cache => {

            return cache.addAll(urlsToCache);

        })

    );

    self.skipWaiting();

});


/* Activate */

self.addEventListener("activate", event => {

    event.waitUntil(

        caches.keys().then(keys => {

            return Promise.all(

                keys.map(key => {

                    if (key !== CACHE_NAME) {

                        return caches.delete(key);

                    }

                })

            );

        })

    );

    self.clients.claim();

});


/* Fetch */

self.addEventListener("fetch", event => {

    event.respondWith(

        caches.match(event.request)

        .then(response => {

            return response || fetch(event.request);

        })

    );

});