/* =====================================================
   THE GOAT PROJECT
   main.js
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       Fade In Animation
    ========================================== */

    const revealElements = document.querySelectorAll(".club");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {

        threshold: 0.25

    });

    revealElements.forEach(card => {

        observer.observe(card);

    });

    /* ==========================================
       SIUU Button
    ========================================== */

    const button = document.getElementById("siuuuButton");

    button.addEventListener("click", () => {

        button.animate([

            {
                transform: "scale(1)"
            },

            {
                transform: "scale(1.15)"
            },

            {
                transform: "scale(.95)"
            },

            {
                transform: "scale(1)"
            }

        ], {

            duration: 400

        });

        launchConfetti();

    });

    /* ==========================================
       Hero Image Parallax
    ========================================== */

    const heroImage = document.getElementById("heroImage");

    document.addEventListener("mousemove", (e) => {

        const x = (e.clientX / window.innerWidth - 0.5) * 20;

        const y = (e.clientY / window.innerHeight - 0.5) * 20;

        heroImage.style.transform =
            `translate(${x}px, ${y}px)`;

    });

    /* ==========================================
       Smooth Scroll
    ========================================== */

    document.documentElement.style.scrollBehavior = "smooth";

    /* ==========================================
       Club Hover Tilt
    ========================================== */

    const clubs = document.querySelectorAll(".club");

    clubs.forEach(card => {

        card.addEventListener("mousemove", (e) => {

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;

            const y = e.clientY - rect.top;

            const rotateX = -(y - rect.height / 2) / 20;

            const rotateY = (x - rect.width / 2) / 20;

            card.style.transform =
                `perspective(900px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                scale(1.04)`;

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

        });

    });

});

/* ==========================================
   Confetti Launcher
========================================== */

function launchConfetti() {

    const container = document.getElementById("confetti-container");

    for (let i = 0; i < 140; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "%";

        piece.style.background =
            `hsl(${Math.random() * 360},100%,55%)`;

        piece.style.animationDuration =
            (2 + Math.random() * 2) + "s";

        piece.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        container.appendChild(piece);

        setTimeout(() => {

            piece.remove();

        }, 4000);

    }

}

/* ==========================================
   Scroll Progress
========================================== */

const progressBar = document.createElement("div");

progressBar.style.position = "fixed";
progressBar.style.left = "0";
progressBar.style.top = "0";
progressBar.style.height = "4px";
progressBar.style.background = "gold";
progressBar.style.width = "0%";
progressBar.style.zIndex = "99999";
progressBar.style.boxShadow = "0 0 15px gold";

document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {

    const total =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const percent =
        (window.scrollY / total) * 100;

    progressBar.style.width = percent + "%";

});