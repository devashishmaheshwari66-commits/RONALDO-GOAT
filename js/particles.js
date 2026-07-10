/* =====================================================
   THE GOAT PROJECT
   particles.js
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const container = document.getElementById("particles");

    if (!container) return;

    const TOTAL_PARTICLES = 90;

    function random(min, max) {
        return Math.random() * (max - min) + min;
    }

    function createParticle() {

        const particle = document.createElement("div");

        particle.className = "particle";

        const size = random(2, 8);

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        particle.style.left = random(0, 100) + "vw";

        particle.style.animationDuration =
            random(10, 24) + "s";

        particle.style.animationDelay =
            random(0, 15) + "s";

        particle.style.opacity =
            random(0.15, 0.6);

        particle.style.background =
            Math.random() > 0.5
                ? "#FFD700"
                : "#FFFFFF";

        container.appendChild(particle);

    }

    for (let i = 0; i < TOTAL_PARTICLES; i++) {

        createParticle();

    }

});