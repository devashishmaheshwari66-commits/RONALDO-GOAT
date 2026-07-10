/* =====================================================
   THE GOAT PROJECT
   confetti.js
   ===================================================== */

(function () {

    /* ==========================
       Inject Confetti CSS
    ========================== */

    const style = document.createElement("style");

    style.textContent = `

    .confetti-piece{

        position:fixed;

        width:10px;

        height:18px;

        top:-20px;

        z-index:9999;

        pointer-events:none;

        border-radius:3px;

        animation-name:confettiFall;

        animation-timing-function:linear;

        animation-fill-mode:forwards;

        box-shadow:0 0 10px rgba(255,255,255,.4);

    }

    @keyframes confettiFall{

        0%{

            transform:
            translateY(-30px)
            rotate(0deg);

            opacity:1;

        }

        100%{

            transform:
            translateY(110vh)
            rotate(1080deg);

            opacity:0;

        }

    }

    `;

    document.head.appendChild(style);

    /* ==========================
       Initial Celebration
    ========================== */

    window.addEventListener("load", () => {

        if (typeof launchConfetti === "function") {

            launchConfetti();

        }

    });

    /* ==========================
       Extra Celebration on SIUU
    ========================== */

    const button = document.getElementById("siuuuButton");

    if (button) {

        button.addEventListener("click", () => {

            setTimeout(() => {

                if (typeof launchConfetti === "function") {

                    launchConfetti();

                }

            }, 250);

        });

    }

})();