document.addEventListener("DOMContentLoaded", () => {

    let deferredPrompt = null;

    const installBtn =
        document.getElementById("installAppBtn");

    if (!installBtn) return;


    /* =========================================
       PWA INSTALL PROMPT
    ========================================= */

    window.addEventListener("beforeinstallprompt", (event) => {

        // Browser ka default mini-infobar rokna
        event.preventDefault();

        // Prompt ko save karna
        deferredPrompt = event;

        // Install button show
        installBtn.hidden = false;

    });


    /* =========================================
       INSTALL APP
    ========================================= */

    installBtn.addEventListener("click", async () => {

        if (!deferredPrompt) return;

        // Install prompt show
        deferredPrompt.prompt();

        // User ka response
        const { outcome } =
            await deferredPrompt.userChoice;

        console.log(
            "PWA Install:",
            outcome
        );

        // Prompt ko dobara use nahi kar sakte
        deferredPrompt = null;

        // Button hide
        installBtn.hidden = true;

    });


    /* =========================================
       APP INSTALLED
    ========================================= */

    window.addEventListener("appinstalled", () => {

        console.log(
            "Ramni Deep Dham App Installed"
        );

        deferredPrompt = null;

        installBtn.hidden = true;

    });

});