/* =====================================================
   THE GOAT PROJECT
   cursor.js
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       Custom Cursor
    ========================================== */

    const cursor = document.createElement("div");

    cursor.id = "customCursor";

    document.body.appendChild(cursor);

    const style = document.createElement("style");

    style.textContent = `

    #customCursor{

        position:fixed;

        width:18px;

        height:18px;

        border:2px solid gold;

        border-radius:50%;

        pointer-events:none;

        z-index:999999;

        transform:translate(-50%,-50%);

        transition:
        width .2s,
        height .2s,
        background .2s,
        border .2s;

        box-shadow:
        0 0 15px gold,
        0 0 35px gold;

    }

    .cursorSpark{

        position:fixed;

        width:8px;

        height:8px;

        border-radius:50%;

        pointer-events:none;

        z-index:999998;

        animation:sparkFade .7s linear forwards;

    }

    @keyframes sparkFade{

        from{

            opacity:1;

            transform:
            translate(-50%,-50%)
            scale(1);

        }

        to{

            opacity:0;

            transform:
            translate(-50%,-50%)
            scale(0);

        }

    }

    `;

    document.head.appendChild(style);

    /* ==========================================
       Cursor Movement
    ========================================== */

    document.addEventListener("mousemove", (e) => {

        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

        const spark = document.createElement("div");

        spark.className = "cursorSpark";

        spark.style.left = e.clientX + "px";
        spark.style.top = e.clientY + "px";

        spark.style.background =
        Math.random() > .5
        ? "#FFD700"
        : "#FFFFFF";

        spark.style.boxShadow =
        "0 0 10px " + spark.style.background;

        spark.style.width =
        (3 + Math.random()*7) + "px";

        spark.style.height =
        spark.style.width;

        document.body.appendChild(spark);

        setTimeout(() => {

            spark.remove();

        },700);

    });

    /* ==========================================
       Hover Effect
    ========================================== */

    const hoverTargets =
    document.querySelectorAll(

        "button,.club,.hero-image"

    );

    hoverTargets.forEach(item=>{

        item.addEventListener("mouseenter",()=>{

            cursor.style.width="34px";

            cursor.style.height="34px";

            cursor.style.background=
            "rgba(255,215,0,.2)";

        });

        item.addEventListener("mouseleave",()=>{

            cursor.style.width="18px";

            cursor.style.height="18px";

            cursor.style.background="transparent";

        });

    });

});