const me =
    document.querySelector(".character-me");

const boyfriend =
    document.querySelector(".character-boyfriend");

const string =
    document.querySelector(".red-string");

const heart =
    document.querySelector(".heart");

const message =
    document.querySelector(".page-message");

const nextButton =
    document.querySelector(".next-link");


window.addEventListener("load", () => {

    const duration = 4000;

    const startTime =
        performance.now();

    const startMe = -5;

    const startBoyfriend = -5;

    const finalMe = 27;

    const finalBoyfriend = 27;


    function animate(currentTime) {

        const elapsed =
            currentTime - startTime;

        let progress =
            elapsed / duration;


        if (progress > 1) {
            progress = 1;
        }


        const eased =
            1 - Math.pow(1 - progress, 3);


        /* GIRL */

        const mePosition =
            startMe +
            (finalMe - startMe) *
            eased;

        me.style.left =
            `${mePosition}%`;


        /* BOY */

        const boyfriendPosition =
            startBoyfriend +
            (finalBoyfriend - startBoyfriend) *
            eased;

        boyfriend.style.right =
            `${boyfriendPosition}%`;


        /* STRING */

        const stringWidth =
            64 -
            (34 * eased);

        string.style.width =
            `${stringWidth}%`;

        string.style.left =
            `${50 - stringWidth / 2}%`;


        if (progress < 1) {

            requestAnimationFrame(animate);

        } else {

            finishAnimation();

        }

    }


    requestAnimationFrame(animate);

});


function finishAnimation() {

    /* REMOVE STRING */

    string.style.opacity = "0";


    /* HEART */

    setTimeout(() => {

        heart.style.opacity = "1";

        heart.style.transform =
            "translate(-50%, -50%) scale(1)";

    }, 400);


    /* TOP MESSAGE */

    setTimeout(() => {

        message.style.opacity = "1";

    }, 1000);


    /* PAGE LINK */

    setTimeout(() => {

        nextButton.style.opacity = "1";

        nextButton.style.pointerEvents =
            "auto";

    }, 2000);

}