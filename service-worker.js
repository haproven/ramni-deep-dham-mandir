const CACHE_NAME = 'ramni-deep-dham-cache-v2';

const OFFLINE_URL = '/offline.html';
const NOT_FOUND_URL = '/404.html';


/* ==================================================
   STATIC ASSETS
================================================== */

const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/404.html',
    '/403.html',
    '/offline.html',
    '/manifest.json'
];


/* ==================================================
   INSTALL
================================================== */

self.addEventListener('install', (event) => {

    event.waitUntil(

        caches.open(CACHE_NAME)
            .then((cache) => {

                return cache.addAll(STATIC_ASSETS);

            })

    );

    self.skipWaiting();

});


/* ==================================================
   ACTIVATE
================================================== */

self.addEventListener('activate', (event) => {

    event.waitUntil(

        caches.keys()
            .then((keys) => {

                return Promise.all(

                    keys.map((key) => {

                        if (key !== CACHE_NAME) {

                            return caches.delete(key);

                        }

                    })

                );

            })

    );

    self.clients.claim();

});


/* ==================================================
   FETCH
================================================== */

self.addEventListener('fetch', (event) => {

    const request = event.request;


    /* ==================================================
       HTML / PAGE REQUESTS
    ================================================== */

    if (request.mode === 'navigate') {

        event.respondWith(

            fetch(request)

                .then((response) => {

                    /*
                     * Save latest HTML
                     */

                    const responseClone =
                        response.clone();

                    caches.open(CACHE_NAME)
                        .then((cache) => {

                            cache.put(
                                request,
                                responseClone
                            );

                        });


                    /*
                     * Custom 404
                     */

                    if (response.status === 404) {

                        return caches.match(
                            NOT_FOUND_URL
                        );

                    }


                    return response;

                })


                /*
                 * Offline fallback
                 */

                .catch(async () => {

                    return (
                        await caches.match(request) ||
                        await caches.match(OFFLINE_URL)
                    );

                })

        );

        return;

    }


    /* ==================================================
       CSS / JS / IMAGES / FONTS / OTHER FILES
    ================================================== */

    event.respondWith(

        caches.match(request)
            .then((cachedResponse) => {

                const fetchPromise =
                    fetch(request)

                        .then((networkResponse) => {

                            /*
                             * Only cache valid responses
                             */

                            if (
                                networkResponse &&
                                networkResponse.status === 200
                            ) {

                                const responseClone =
                                    networkResponse.clone();

                                caches.open(CACHE_NAME)
                                    .then((cache) => {

                                        cache.put(
                                            request,
                                            responseClone
                                        );

                                    });

                            }


                            return networkResponse;

                        })

                        .catch(() => {

                            return cachedResponse;

                        });


                /*
                 * Cache first
                 * Network update in background
                 */

                return cachedResponse || fetchPromise;

            })

    );

});