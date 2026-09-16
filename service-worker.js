/*====================================
 JESUSPEAK SERVICE WORKER V5.0
 CLEAN CACHE / NETWORK-FIRST
 -------------------------------------
 Purpose:
 - Remove stale JesuSpeak pages
 - Always load current HTML and JS
 - Keep CSS/data available offline
 - Prevent old Reflection/Digest code
   from being served from cache
====================================*/

const CACHE_NAME = "jesuspeak-cache-v5.0";


/*====================================
 FILES TO CACHE
====================================*/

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

    /* CSS */
    "css/style.css",
    "css/home.css",
    "css/digest.css",
    "css/reflection.css",
    "css/reading.css",
    "css/responsive.css",
    "css/reader.css",

    /* JAVASCRIPT */
    "js/home.js",
    "js/scriptureEngine.js",
    "js/digestEngine.js",
    "js/favorites.js",
    "js/search.js",
    "js/reader.js",
    "js/reading.js",

    /* DATA */
    "assets/data/quotes.js",
    "assets/data/digests.js",

    "assets/data/source/Matthew.json",
    "assets/data/source/Mark.json",
    "assets/data/source/Luke.json",
    "assets/data/source/John.json",

    /* IMAGE */
    "assets/images/logo/logo.png"

];


/*====================================
 INSTALL
====================================*/

self.addEventListener("install", event => {

    console.log(
        "JesuSpeak Service Worker V5.0 installing..."
    );

    self.skipWaiting();

    event.waitUntil(

        caches.open(CACHE_NAME)

            .then(cache => {

                return cache.addAll(
                    urlsToCache
                );

            })

    );

});


/*====================================
 ACTIVATE
 -------------------------------------
 DELETE ALL OLD CACHE VERSIONS
====================================*/

self.addEventListener("activate", event => {

    console.log(
        "JesuSpeak Service Worker V5.0 activated."
    );

    event.waitUntil(

        caches.keys()

            .then(keys => {

                return Promise.all(

                    keys.map(key => {

                        if (
                            key !== CACHE_NAME
                        ) {

                            console.log(
                                "Deleting old cache:",
                                key
                            );

                            return caches.delete(
                                key
                            );

                        }

                    })

                );

            })

            .then(() => {

                return self.clients.claim();

            })

    );

});


/*====================================
 FETCH
 -------------------------------------
 NETWORK-FIRST
 -------------------------------------
 This is important during development.

 Browser first requests the current
 file from the server.

 If the server is unavailable,
 the cached version is used.
====================================*/

self.addEventListener("fetch", event => {

    if (
        event.request.method !== "GET"
    ) {
        return;
    }


    event.respondWith(

        fetch(event.request)

            .then(response => {

                /*
                 * Store a fresh copy of the
                 * successful response.
                 */

                if (
                    response &&
                    response.status === 200
                ) {

                    const responseClone =
                        response.clone();


                    caches.open(CACHE_NAME)
                        .then(cache => {

                            cache.put(
                                event.request,
                                responseClone
                            );

                        });

                }


                return response;

            })

            .catch(() => {

                /*
                 * Server unavailable.
                 * Use cached version.
                 */

                return caches.match(
                    event.request
                );

            })

    );

});