document.addEventListener("DOMContentLoaded", () => {

    const social = {
        location: document.getElementById("socialLocation"),
        facebook: document.getElementById("socialFacebook"),
        instagram: document.getElementById("socialInstagram"),
        youtube: document.getElementById("socialYoutube"),
        x: document.getElementById("socialX")
    };


    fetch("/assets/json/notifications.json")

        .then(response => {

            if (!response.ok) {
                throw new Error(
                    "notifications.json not found"
                );
            }

            return response.json();

        })

        .then(data => {

            const links = data.social || {};


            Object.keys(social).forEach(platform => {

                const element =
                    social[platform];

                const item =
                    links[platform];


                if (
                    !element ||
                    !item ||
                    !item.enabled ||
                    !item.url
                ) {

                    if (element) {
                        element.style.display = "none";
                    }

                    return;
                }


                element.href = item.url;

            });

        })

        .catch(error => {

            console.error(
                "Social Media Error:",
                error
            );

        });

});
























document.addEventListener("DOMContentLoaded", () => {

    const headerBrand =
        document.getElementById("heroOpenBtn");

    const headerLogo =
        document.getElementById("headerLogo");

    const headerName =
        document.getElementById("headerName");


    if (
        !headerBrand ||
        !headerLogo ||
        !headerName
    ) return;


    fetch("/assets/json/notifications.json")

        .then(response => {

            if (!response.ok) {
                throw new Error(
                    "notifications.json not found"
                );
            }

            return response.json();

        })

        .then(data => {

            const site =
                data.site;

            if (!site) return;


            /* ================================
               SITE NAME
            ================================= */

            if (site.name) {

                headerName.innerHTML = `
        <span class="main-name">Ramni Deep Dham</span>
        <span class="sub-name">Mandir</span>
    `;

                document.title = site.name;

            }


            /* ================================
               LOGO
            ================================= */

            if (site.logo) {

                headerLogo.src =
                    site.logo;

            }


            /* ================================
               ALT TEXT
            ================================= */

            if (site.alt) {

                headerLogo.alt =
                    site.alt;

            }


            /* ================================
               HEADER LINK
            ================================= */

            if (site.url) {

                headerBrand.href =
                    site.url;

            }

        })

        .catch(error => {

            console.error(
                "Site Data Error:",
                error
            );

        });

});











document.addEventListener("DOMContentLoaded", () => {

    const notificationBox =
        document.getElementById("notificationsList");

    if (!notificationBox) return;


    fetch("/assets/json/notifications.json")

        .then(response => {

            if (!response.ok) {
                throw new Error(
                    "notifications.json not found"
                );
            }

            return response.json();

        })

        .then(data => {

            const notifications =
                data.notifications || [];


            /* =================================
               SORT BY NEWEST DATE
            ================================= */

            notifications.sort((a, b) =>
                new Date(b.date) -
                new Date(a.date)
            );


            /* =================================
               GET LATEST
            ================================= */

            const latest =
                notifications[0];


            if (!latest) {

                notificationBox.innerHTML = `
                    <p>
                        No notifications available.
                    </p>
                `;

                return;
            }


            /* =================================
               FORMAT DATE
            ================================= */

            const date =
                new Date(latest.date);

            const formattedDate =
                date.toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                });


            /* =================================
               DISPLAY
            ================================= */

            notificationBox.innerHTML = `

                <h2>
                    ${latest.title}
                </h2>

                <time datetime="${latest.date}">
                    ${formattedDate}
                </time>

                <p>
                    ${latest.description}
                </p>

            `;

        })

        .catch(error => {

            console.error(
                "Notification Error:",
                error
            );

            notificationBox.innerHTML = `
                <p class="notification-error">
                    Notifications could not be loaded.
                </p>
            `;

        });

});













document.addEventListener("DOMContentLoaded", () => {

    const whatsappButton =
        document.getElementById("whatsappJoin");

    if (!whatsappButton) return;


    fetch("/assets/json/notifications.json")

        .then(response => {

            if (!response.ok) {
                throw new Error("notifications.json not found");
            }

            return response.json();

        })

        .then(data => {

            const whatsapp =
                data.whatsapp || [];


            /* ================================
               NEWEST WHATSAPP FIRST
            ================================= */

            whatsapp.sort((a, b) =>
                new Date(b.date) - new Date(a.date)
            );


            /* ================================
               GET LATEST WHATSAPP
            ================================= */

            const latest =
                whatsapp[0];


            if (!latest || !latest.url) {

                whatsappButton.style.display =
                    "none";

                return;
            }


            /* ================================
               UPDATE BUTTON
            ================================= */

            whatsappButton.href =
                latest.url;

            whatsappButton.querySelector("span")
                .textContent =
                latest.text || "Join";

        })

        .catch(error => {

            console.error(
                "WhatsApp Error:",
                error
            );

            whatsappButton.style.display =
                "none";

        });

});