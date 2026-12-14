document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       ELEMENTS
    ========================================= */

    const teamsGrid =
        document.getElementById("teamsGrid");

    const teamSearch =
        document.getElementById("teamSearch");

    const clearTeamSearch =
        document.getElementById("clearTeamSearch");

    const totalTeamItems =
        document.getElementById("totalTeamItems");

    const teamsEmpty =
        document.getElementById("teamsEmpty");


    /* =========================================
       DATA
    ========================================= */

    let teamsData = [];


    /* =========================================
       LOAD JSON
    ========================================= */

    fetch("/assets/json/teams.json")

        .then(response => {

            if (!response.ok) {
                throw new Error("Teams JSON load nahi hua.");
            }

            return response.json();

        })

        .then(data => {

            teamsData =
                Array.isArray(data) ? data : [];

            renderTeams(teamsData);

        })

        .catch(error => {

            console.error("Teams Error:", error);

            teamsGrid.innerHTML = "";

            teamsEmpty.hidden = false;

            teamsEmpty.innerHTML = `
                <i class="fa-solid fa-triangle-exclamation"></i>

                <h2>
                    Unable to load team
                </h2>

                <p>
                    Team data load karne mein problem hui.
                </p>
            `;

            totalTeamItems.textContent = "0";

        });


    /* =========================================
       RENDER
    ========================================= */

    function renderTeams(data) {

        teamsGrid.innerHTML = "";

        totalTeamItems.textContent =
            data.length;


        if (data.length === 0) {

            teamsEmpty.hidden = false;

            return;
        }

        teamsEmpty.hidden = true;


        data.forEach((item, index) => {

            const card =
                document.createElement("article");

            card.className = "team-cards";


            card.innerHTML = `

                <div class="team-image">

                    <img
                        src="${item.image || "/assets/images/team/default.jpg"}"
                        alt="${item.name || "Team member"}"
                        loading="${index < 3 ? "eager" : "lazy"}"
                        decoding="async"
                        ${index < 3 ? 'fetchpriority="high"' : ""}
                    >

                </div>


                <div class="team-content">

                    <h2>
                        ${item.name || "Team Member"}
                    </h2>

                    <div class="team-role">
                        ${item.role || "Team Member"}
                    </div>

                    <p>
                        ${item.description || ""}
                    </p>

                    ${
                        item.profile
                            ? `
                                <a
                                    href="${item.profile}"
                                    class="team-profile"
                                >
                                    View Profile
                                    <i class="fa-solid fa-arrow-right"></i>
                                </a>
                            `
                            : ""
                    }

                </div>

            `;


            teamsGrid.appendChild(card);

        });

    }


    /* =========================================
       SEARCH
    ========================================= */

    teamSearch.addEventListener("input", () => {

        const value =
            teamSearch.value
                .trim()
                .toLowerCase();


        if (value) {

            clearTeamSearch.classList.add("show");

        } else {

            clearTeamSearch.classList.remove("show");

        }


        if (!value) {

            renderTeams(teamsData);

            return;
        }


        const filtered =
            teamsData.filter(item => {

                const name =
                    (item.name || "")
                        .toLowerCase();

                const role =
                    (item.role || "")
                        .toLowerCase();

                const description =
                    (item.description || "")
                        .toLowerCase();


                return (
                    name.includes(value) ||
                    role.includes(value) ||
                    description.includes(value)
                );

            });


        renderTeams(filtered);

    });


    /* =========================================
       CLEAR SEARCH
    ========================================= */

    clearTeamSearch.addEventListener("click", () => {

        teamSearch.value = "";

        clearTeamSearch.classList.remove("show");

        teamSearch.focus();

        renderTeams(teamsData);

    });


    /* =========================================
       IMAGE ERROR
    ========================================= */

    teamsGrid.addEventListener(
        "error",
        event => {

            if (event.target.tagName === "IMG") {

                event.target.src =
                    "/assets/images/team/default.jpg";

            }

        },
        true
    );

});