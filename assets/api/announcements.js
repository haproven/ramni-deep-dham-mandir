document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       ELEMENTS
    ========================================= */

    const announcementsList =
        document.getElementById("announcementsList");

    const searchInput =
        document.getElementById("announcementSearch");

    const clearButton =
        document.getElementById("clearAnnouncementSearch");

    const totalAnnouncements =
        document.getElementById("totalAnnouncements");

    const announcementEmpty =
        document.getElementById("announcementEmpty");


    /* =========================================
       DATA
    ========================================= */

    let announcements = [];


    /* =========================================
       LOAD JSON
    ========================================= */

    fetch("/assets/json/announcements.json")
        .then(response => {

            if (!response.ok) {
                throw new Error("Announcements JSON load nahi hua.");
            }

            return response.json();
        })

        .then(data => {

            announcements = Array.isArray(data) ? data : [];

            renderAnnouncements(announcements);

        })

        .catch(error => {

            console.error("Announcements Error:", error);

            announcementsList.innerHTML = `
                <div class="announcement-empty">
                    <i class="fa-solid fa-triangle-exclamation"></i>

                    <h2>Unable to load announcements</h2>

                    <p>
                        Announcements load karne mein problem hui.
                    </p>
                </div>
            `;

            totalAnnouncements.textContent = "0";
        });


    /* =========================================
       RENDER ANNOUNCEMENTS
    ========================================= */

    function renderAnnouncements(data) {

        announcementsList.innerHTML = "";

        totalAnnouncements.textContent = data.length;


        /* No Result */

        if (data.length === 0) {

            announcementEmpty.hidden = false;

            return;
        }

        announcementEmpty.hidden = true;


        /* Newest first */

        const sortedData = [...data].sort((a, b) => {

            return new Date(b.date) - new Date(a.date);

        });


        sortedData.forEach(item => {

            const article =
                document.createElement("article");

            article.className = "announcement-card";

            article.dataset.title =
                item.title || "";

            article.dataset.date =
                item.date || "";


            article.innerHTML = `

                <div class="announcement-icon">

                    <i class="${item.icon || "fa-solid fa-bell"}"></i>

                </div>


                <div class="announcement-content">

                    <div class="announcement-meta">

                        <span class="announcement-type">
                            ${item.type || "Announcement"}
                        </span>

                        <time datetime="${item.date || ""}">
                            ${item.displayDate || formatDate(item.date)}
                        </time>

                    </div>


                    <h2>
                        ${item.title || "Untitled Announcement"}
                    </h2>


                    <p>
                        ${item.description || ""}
                    </p>

                </div>

            `;


            announcementsList.appendChild(article);

        });

    }


    /* =========================================
       SEARCH
    ========================================= */

    searchInput.addEventListener("input", () => {

        const searchValue =
            searchInput.value
                .trim()
                .toLowerCase();


        /* Clear button */

        if (searchValue.length > 0) {

            clearButton.classList.add("show");

        } else {

            clearButton.classList.remove("show");

        }


        /* Empty search */

        if (!searchValue) {

            renderAnnouncements(announcements);

            return;
        }


        /* Search */

        const filteredAnnouncements =
            announcements.filter(item => {

                const title =
                    (item.title || "").toLowerCase();

                const description =
                    (item.description || "").toLowerCase();

                const type =
                    (item.type || "").toLowerCase();

                return (
                    title.includes(searchValue) ||
                    description.includes(searchValue) ||
                    type.includes(searchValue)
                );

            });


        renderAnnouncements(filteredAnnouncements);


        /* Empty result */

        if (filteredAnnouncements.length === 0) {

            announcementEmpty.hidden = false;

        } else {

            announcementEmpty.hidden = true;

        }

    });


    /* =========================================
       CLEAR SEARCH
    ========================================= */

    clearButton.addEventListener("click", () => {

        searchInput.value = "";

        clearButton.classList.remove("show");

        searchInput.focus();

        renderAnnouncements(announcements);

    });


    /* =========================================
       FORMAT DATE
    ========================================= */

    function formatDate(dateString) {

        if (!dateString) {
            return "";
        }

        const date =
            new Date(dateString);

        if (isNaN(date)) {
            return dateString;
        }

        return date.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    }

});