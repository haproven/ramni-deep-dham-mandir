// document.addEventListener("DOMContentLoaded", () => {

//     /* =========================================
//        ELEMENTS
//     ========================================= */

//     const galleryGrid =
//         document.getElementById("galleryGrid");

//     const gallerySearch =
//         document.getElementById("gallerySearch");

//     const clearGallerySearch =
//         document.getElementById("clearGallerySearch");

//     const totalGalleryItems =
//         document.getElementById("totalGalleryItems");

//     const galleryEmpty =
//         document.getElementById("galleryEmpty");


//     /* =========================================
//        DATA
//     ========================================= */

//     let galleryData = [];


//     /* =========================================
//        LOAD JSON
//     ========================================= */

//     fetch("/assets/json/gallery.json")
//         .then(response => {

//             if (!response.ok) {
//                 throw new Error("Gallery JSON load nahi hua.");
//             }

//             return response.json();
//         })

//         .then(data => {

//             galleryData =
//                 Array.isArray(data) ? data : [];

//             renderGallery(galleryData);

//         })

//         .catch(error => {

//             console.error("Gallery Error:", error);

//             galleryGrid.innerHTML = "";

//             galleryEmpty.hidden = false;

//             galleryEmpty.innerHTML = `
//                 <i class="fa-solid fa-triangle-exclamation"></i>

//                 <h2>Unable to load gallery</h2>

//                 <p>
//                     Gallery load karne mein problem hui.
//                 </p>
//             `;

//             totalGalleryItems.textContent = "0";

//         });


//     /* =========================================
//        RENDER GALLERY
//     ========================================= */

//     function renderGallery(data) {

//         galleryGrid.innerHTML = "";

//         totalGalleryItems.textContent = data.length;


//         /* No Result */

//         if (data.length === 0) {

//             galleryEmpty.hidden = false;

//             return;
//         }

//         galleryEmpty.hidden = true;


//         /* Latest First */

//         const sortedData = [...data].sort((a, b) => {

//             return new Date(b.date) - new Date(a.date);

//         });


//         /* Create Cards */

//         sortedData.forEach(item => {

//             const card =
//                 document.createElement("article");

//             card.className = "gallery-card";

//             card.dataset.title =
//                 item.title || "";

//             card.dataset.category =
//                 item.category || "";

//             card.dataset.date =
//                 item.date || "";


//             card.innerHTML = `

//                 <div class="gallery-image">

//                     <img
//                         src="${item.image || ""}"
//                         alt="${item.title || "Gallery image"}"
//                         loading="lazy"
//                     >

//                     <div class="gallery-overlay">

//                         <i class="fa-solid fa-expand"></i>

//                     </div>

//                 </div>


//                 <div class="gallery-content">

//                     <h2>
//                         ${item.title || "Untitled"}
//                     </h2>

//                     <p>
//                         ${item.description || ""}
//                     </p>

//                 </div>

//             `;


//             galleryGrid.appendChild(card);

//         });

//     }


//     /* =========================================
//        SEARCH
//     ========================================= */

//     gallerySearch.addEventListener("input", () => {

//         const searchValue =
//             gallerySearch.value
//                 .trim()
//                 .toLowerCase();


//         /* Show / Hide Clear Button */

//         if (searchValue) {

//             clearGallerySearch.classList.add("show");

//         } else {

//             clearGallerySearch.classList.remove("show");

//         }


//         /* Empty Search */

//         if (!searchValue) {

//             renderGallery(galleryData);

//             return;
//         }


//         /* Filter */

//         const filteredData =
//             galleryData.filter(item => {

//                 const title =
//                     (item.title || "")
//                         .toLowerCase();

//                 const description =
//                     (item.description || "")
//                         .toLowerCase();

//                 const category =
//                     (item.category || "")
//                         .toLowerCase();

//                 return (
//                     title.includes(searchValue) ||
//                     description.includes(searchValue) ||
//                     category.includes(searchValue)
//                 );

//             });


//         renderGallery(filteredData);

//     });


//     /* =========================================
//        CLEAR SEARCH
//     ========================================= */

//     clearGallerySearch.addEventListener("click", () => {

//         gallerySearch.value = "";

//         clearGallerySearch.classList.remove("show");

//         gallerySearch.focus();

//         renderGallery(galleryData);

//     });


//     /* =========================================
//        IMAGE ERROR
//     ========================================= */

//     galleryGrid.addEventListener("error", event => {

//         if (event.target.tagName === "IMG") {

//             event.target.src =
//                 "/assets/images/gallery/placeholder.jpg";

//         }

//     }, true);

// });

























document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       ELEMENTS
    ========================================= */

    const galleryGrid =
        document.getElementById("galleryGrid");

    const gallerySearch =
        document.getElementById("gallerySearch");

    const clearGallerySearch =
        document.getElementById("clearGallerySearch");

    const totalGalleryItems =
        document.getElementById("totalGalleryItems");

    const galleryEmpty =
        document.getElementById("galleryEmpty");


    /* =========================================
       DATA
    ========================================= */

    let galleryData = [];


    /* =========================================
       LOAD JSON
    ========================================= */

    fetch("/assets/json/gallery.json")
        .then(response => {

            if (!response.ok) {
                throw new Error("Gallery JSON load nahi hua.");
            }

            return response.json();

        })

        .then(data => {

            galleryData =
                Array.isArray(data) ? data : [];

            renderGallery(galleryData);

        })

        .catch(error => {

            console.error("Gallery Error:", error);

            galleryGrid.innerHTML = "";

            galleryEmpty.hidden = false;

            galleryEmpty.innerHTML = `
                <i class="fa-solid fa-triangle-exclamation"></i>

                <h2>Unable to load gallery</h2>

                <p>
                    Gallery load karne mein problem hui.
                </p>
            `;

            totalGalleryItems.textContent = "0";

        });


    /* =========================================
       RENDER GALLERY
    ========================================= */

    function renderGallery(data) {

        galleryGrid.innerHTML = "";

        totalGalleryItems.textContent = data.length;


        /* No Result */

        if (data.length === 0) {

            galleryEmpty.hidden = false;

            return;
        }

        galleryEmpty.hidden = true;


        /* =====================================
           LATEST FIRST
        ===================================== */

        const sortedData =
            [...data].sort((a, b) => {

                return new Date(b.date) -
                       new Date(a.date);

            });


        /* =====================================
           CREATE CARDS
        ===================================== */

        sortedData.forEach((item, index) => {

            const card =
                document.createElement("article");

            card.className = "gallery-card";

            card.dataset.title =
                item.title || "";

            card.dataset.category =
                item.category || "";

            card.dataset.date =
                item.date || "";


            /*
             * First images get high priority.
             * Baaki images bhi immediately load hongi.
             */

            const imagePriority =
                index < 3 ? "high" : "auto";


            card.innerHTML = `

                <div class="gallery-image">

                    <img
                        src="${item.image || ""}"
                        alt="${item.title || "Gallery image"}"
                        loading="eager"
                        fetchpriority="${imagePriority}"
                        decoding="async"
                    >

                    <div class="gallery-overlay">

                        <i class="fa-solid fa-expand"></i>

                    </div>

                </div>


                <div class="gallery-content">

                    <h2>
                        ${item.title || "Untitled"}
                    </h2>

                    <p>
                        ${item.description || ""}
                    </p>

                </div>

            `;


            galleryGrid.appendChild(card);

        });


        /* =====================================
           FORCE IMAGE LOADING
        ===================================== */

        const images =
            galleryGrid.querySelectorAll("img");

        images.forEach(img => {

            /*
             * Browser ko image immediately
             * load karne ke liye.
             */

            img.loading = "eager";
            img.decoding = "async";

        });

    }


    /* =========================================
       SEARCH
    ========================================= */

    gallerySearch.addEventListener("input", () => {

        const searchValue =
            gallerySearch.value
                .trim()
                .toLowerCase();


        /* Show / Hide Clear Button */

        if (searchValue) {

            clearGallerySearch.classList.add("show");

        } else {

            clearGallerySearch.classList.remove("show");

        }


        /* Empty Search */

        if (!searchValue) {

            renderGallery(galleryData);

            return;
        }


        /* Filter */

        const filteredData =
            galleryData.filter(item => {

                const title =
                    (item.title || "")
                        .toLowerCase();

                const description =
                    (item.description || "")
                        .toLowerCase();

                const category =
                    (item.category || "")
                        .toLowerCase();

                return (
                    title.includes(searchValue) ||
                    description.includes(searchValue) ||
                    category.includes(searchValue)
                );

            });


        renderGallery(filteredData);

    });


    /* =========================================
       CLEAR SEARCH
    ========================================= */

    clearGallerySearch.addEventListener("click", () => {

        gallerySearch.value = "";

        clearGallerySearch.classList.remove("show");

        gallerySearch.focus();

        renderGallery(galleryData);

    });


    /* =========================================
       IMAGE ERROR
    ========================================= */

    galleryGrid.addEventListener(
        "error",
        event => {

            if (event.target.tagName === "IMG") {

                event.target.src =
                    "/assets/images/gallery/placeholder.jpg";

            }

        },
        true
    );

});