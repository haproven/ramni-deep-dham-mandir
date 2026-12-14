










// header sider

document.addEventListener("DOMContentLoaded", () => {

    const openBtn = document.getElementById("heroOpenBtn");
    const closeBtn = document.getElementById("heroCloseBtn");
    const side = document.getElementById("hero-side");

    if (!openBtn || !closeBtn || !side) return;


    // Open
    openBtn.addEventListener("click", (e) => {
        e.preventDefault();

        side.classList.add("open");
    });


    // Close button
    closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();

        side.classList.remove("open");
    });


    // Page me kahi bhi click → close
    document.addEventListener("click", (e) => {

        // Agar side open nahi hai
        if (!side.classList.contains("open")) return;

        // Agar click aside ke andar hua
        if (side.contains(e.target)) return;

        // Brand par click hua to open wala event handle karega
        if (openBtn.contains(e.target)) return;

        side.classList.remove("open");
    });

});



















//  FOOTER DITEKT


document.addEventListener("DOMContentLoaded", () => {

    const currentPage = document.body.dataset.page;
    const navItems = document.querySelectorAll(".nav-item");

    // Sabhi items se active remove
    navItems.forEach(item => {
        item.classList.remove("active");
    });

    // Current page ke according active item
    navItems.forEach(item => {

        const href = item.getAttribute("href");

        // HOME
        if (
            currentPage === "home" &&
            (href === "/" || href === "/index.html")
        ) {
            item.classList.add("active");
        }

        // SEARCH
        else if (
            currentPage === "search" &&
            href === "/pages/search/"
        ) {
            item.classList.add("active");
        }

        // GALLERY
        else if (
            currentPage === "gallery" &&
            href === "/pages/gallery/"
        ) {
            item.classList.add("active");
        }

        // TEAMS
        else if (
            currentPage === "teams" &&
            href === "/pages/teams/"
        ) {
            item.classList.add("active");
        }

        // PROFILE
        else if (
            currentPage === "temple" &&
            href === "/pages/temple/"
        ) {
            item.classList.add("active");
        }

    });

});




















document.addEventListener("DOMContentLoaded", () => {

    const sidebarToggle =
        document.getElementById("sidebarToggle");

    const sidebar =
        document.getElementById("sidebar");

    const sidebarOverlay =
        document.getElementById("sidebarOverlay");


    if (!sidebarToggle || !sidebar || !sidebarOverlay) {
        return;
    }


    // OPEN / CLOSE
    sidebarToggle.addEventListener("click", (e) => {

        e.preventDefault();

        sidebar.classList.toggle("open");
        sidebarOverlay.classList.toggle("open");

    });


    // OVERLAY CLICK → CLOSE
    sidebarOverlay.addEventListener("click", () => {

        sidebar.classList.remove("open");
        sidebarOverlay.classList.remove("open");

    });


    // ESC → CLOSE
    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape") {

            sidebar.classList.remove("open");
            sidebarOverlay.classList.remove("open");

        }

    });

});





















document.addEventListener("DOMContentLoaded", () => {

    const notificationButton =
        document.querySelector(".header-notification");

    const notificationBox =
        document.querySelector(".info-box");


    if (!notificationButton || !notificationBox) return;


    // Initially hide
    notificationBox.style.display = "none";


    // Button click
    notificationButton.addEventListener("click", (e) => {

        e.stopPropagation();

        const isOpen =
            notificationBox.style.display === "block";

        notificationBox.style.display =
            isOpen ? "none" : "block";

    });


    // Notification box ke andar click karne par close nahi hoga
    notificationBox.addEventListener("click", (e) => {
        e.stopPropagation();
    });


    // Page par kahin bhi click → close
    document.addEventListener("click", () => {
        notificationBox.style.display = "none";
    });

});














document.querySelectorAll(".featured-card h3").forEach(title => {
    const text = title.textContent.trim();

    if (text.length > 10) {
        title.textContent = text.substring(0, 10) + "...";
    }
});








if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker.register("/service.js")
            .then(registration => {

                console.log(
                    "Service Worker registered:",
                    registration.scope
                );

                registration.update();

            })
            .catch(error => {

                console.error(
                    "Service Worker registration failed:",
                    error
                );

            });

    });

}





















document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll("a[href]").forEach(link => {

        link.addEventListener("click", e => {

            const url = new URL(link.href, window.location.href);

            // Normal browser behavior
            if (
                link.target === "_blank" ||
                link.hasAttribute("download") ||
                url.origin !== window.location.origin ||
                url.pathname === window.location.pathname
            ) {
                return;
            }

            e.preventDefault();

            // Browser ko next page immediately open karne do
            window.location.href = url.href;

        });

    });

});







// ////////////////////////////////////////////////////////////////////////////////////////////////////////////

const CACHE_NAME = "haproshow-v4";


// ========================================
// INSTALL
// ========================================

self.addEventListener("install", event => {

    event.waitUntil(
        self.skipWaiting()
    );

});


// ========================================
// ACTIVATE
// ========================================

self.addEventListener("activate", event => {

    event.waitUntil(

        caches.keys().then(cacheNames => {

            return Promise.all(

                cacheNames
                    .filter(name => name !== CACHE_NAME)
                    .map(name => caches.delete(name))

            );

        }).then(() => {

            return self.clients.claim();

        })

    );

});


// ========================================
// FETCH
// ========================================

self.addEventListener("fetch", event => {

    const request = event.request;

    // GET only
    if (request.method !== "GET") {
        return;
    }

    const url = new URL(request.url);

    // Only same website
    if (url.origin !== self.location.origin) {
        return;
    }


    // ====================================
    // HTML PAGES
    // Network First
    // ====================================

    if (request.mode === "navigate") {

        event.respondWith(

            fetch(request, {
                cache: "no-store"
            })

            .then(response => {

                // Latest HTML cache me save
                if (response.ok) {

                    const copy = response.clone();

                    caches.open(CACHE_NAME)
                        .then(cache => {
                            cache.put(request, copy);
                        });

                }

                return response;

            })

            .catch(() => {

                // Offline → cached page
                return caches.match(request);

            })

        );

        return;
    }


    // ====================================
    // CSS / JS / IMAGE / FONT
    // Stale While Revalidate
    // ====================================

    event.respondWith(

        caches.match(request)
            .then(cachedResponse => {

                // Background me latest version check
                const update = fetch(request)
                    .then(response => {

                        if (
                            response.ok &&
                            response.type === "basic"
                        ) {

                            const copy =
                                response.clone();

                            caches.open(CACHE_NAME)
                                .then(cache => {

                                    cache.put(
                                        request,
                                        copy
                                    );

                                });

                        }

                        return response;

                    })
                    .catch(() => null);


                // Cache hai → immediately return
                if (cachedResponse) {
                    return cachedResponse;
                }


                // First time → network
                return update.then(response => {

                    if (response) {
                        return response;
                    }

                    return new Response(
                        "",
                        {
                            status: 503,
                            statusText: "Offline"
                        }
                    );

                });

            })

    );

});


// ////////////////////////////////////////////////////////////////////////////////////////////////////////////








// document.addEventListener("DOMContentLoaded", () => {

//     const content = document.querySelector("#page-content");

//     if (!content) return;

//     document.addEventListener("click", async (e) => {

//         const link = e.target.closest("a");

//         if (!link) return;

//         const url = new URL(link.href, window.location.href);

//         // External link ignore
//         if (url.origin !== window.location.origin) return;

//         // New tab ignore
//         if (link.target === "_blank") return;

//         // Download link ignore
//         if (link.hasAttribute("download")) return;

//         // Same page ignore
//         if (url.pathname === window.location.pathname) return;

//         e.preventDefault();

//         try {

//             const response = await fetch(url.href);

//             if (!response.ok) {
//                 window.location.href = url.href;
//                 return;
//             }

//             const html = await response.text();

//             const parser = new DOMParser();
//             const doc = parser.parseFromString(html, "text/html");

//             const newContent = doc.querySelector("#page-content");

//             if (!newContent) {
//                 window.location.href = url.href;
//                 return;
//             }

//             // Sirf main content replace
//             content.innerHTML = newContent.innerHTML;

//             // URL change, page reload nahi
//             history.pushState({}, "", url.href);

//             // Page ke top par
//             window.scrollTo(0, 0);

//             // Page title update
//             document.title = doc.title;

//         } catch (error) {

//             // Error aaye to normal navigation
//             window.location.href = url.href;

//         }

//     });


//     // Browser Back / Forward
//     window.addEventListener("popstate", () => {
//         window.location.reload();
//     });

// });













// document.addEventListener("DOMContentLoaded", () => {

//     const content = document.querySelector("#page-content");

//     if (!content) return;

//     let currentURL = window.location.href;
//     let isUpdating = false;


//     // =========================================
//     // PAGE LOAD WITHOUT FULL RELOAD
//     // =========================================

//     async function loadPage(url, pushHistory = true) {

//         if (isUpdating) return;

//         isUpdating = true;

//         try {

//             const response = await fetch(url, {
//                 cache: "no-store"
//             });

//             if (!response.ok) {
//                 window.location.href = url;
//                 return;
//             }

//             const html = await response.text();

//             const parser = new DOMParser();
//             const doc = parser.parseFromString(html, "text/html");

//             const newContent = doc.querySelector("#page-content");

//             if (!newContent) {
//                 window.location.href = url;
//                 return;
//             }

//             // Current scroll position save
//             const scrollX = window.scrollX;
//             const scrollY = window.scrollY;

//             // Main content replace
//             content.innerHTML = newContent.innerHTML;

//             // Title update
//             document.title = doc.title;

//             // URL update
//             if (pushHistory) {
//                 history.pushState({}, "", url);
//             }

//             // User jahan tha wahi rahe
//             window.scrollTo(scrollX, scrollY);

//             currentURL = window.location.href;

//         } catch (error) {

//             console.error("Page update error:", error);

//         } finally {

//             isUpdating = false;

//         }

//     }


//     // =========================================
//     // INTERNAL LINK
//     // =========================================

//     document.addEventListener("click", (e) => {

//         const link = e.target.closest("a");

//         if (!link) return;

//         const url = new URL(link.href, window.location.href);

//         if (url.origin !== window.location.origin) return;

//         if (link.target === "_blank") return;

//         if (link.hasAttribute("download")) return;

//         if (url.pathname === window.location.pathname) return;

//         e.preventDefault();

//         loadPage(url.href, true);

//     });


//     // =========================================
//     // AUTOMATIC PAGE UPDATE
//     // =========================================

//     setInterval(async () => {

//         if (document.hidden) return;

//         if (isUpdating) return;

//         try {

//             const response = await fetch(window.location.href, {
//                 cache: "no-store"
//             });

//             if (!response.ok) return;

//             const html = await response.text();

//             const parser = new DOMParser();
//             const doc = parser.parseFromString(html, "text/html");

//             const newContent = doc.querySelector("#page-content");

//             if (!newContent) return;

//             // Current page ka content compare
//             if (newContent.innerHTML !== content.innerHTML) {

//                 const scrollX = window.scrollX;
//                 const scrollY = window.scrollY;

//                 content.innerHTML = newContent.innerHTML;

//                 document.title = doc.title;

//                 // User ki position bilkul same
//                 window.scrollTo(scrollX, scrollY);

//             }

//         } catch (error) {

//             console.log("Auto update check failed");

//         }

//     }, 5000);


//     // =========================================
//     // BACK / FORWARD
//     // =========================================

//     window.addEventListener("popstate", () => {

//         loadPage(window.location.href, false);

//     });

// });




















