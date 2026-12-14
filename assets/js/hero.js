document.addEventListener("DOMContentLoaded", () => {

    const hero = document.querySelector(".main-gate");

    if (!hero) return;

    const decoration = document.createElement("div");

    decoration.className = "temple-flowers";

    const total = 20;
    const center = (total - 1) / 2;

    for (let i = 0; i < total; i++) {

        const flower = document.createElement("span");

        flower.className = "flower-hang";

        const distance = Math.abs(i - center);

        const baseHeight = 45 + distance * 15;
        const randomChange = Math.random() * 35 - 17;

        flower.style.left = `${i * 5}%`;

        flower.style.height =
            `${Math.max(35, baseHeight + randomChange)}px`;

        const size = 20 + Math.random() * 7;
        flower.style.setProperty("--flower-size", `${size}px`);

        // Different flowers
        flower.innerHTML =
            i % 2 === 0 ? "🌼" : "🌺";

        decoration.appendChild(flower);
    }

    hero.appendChild(decoration);

});