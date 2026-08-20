/* =========================================
   SECRET PASSWORD
   ========================================= */

const correctPassword = "074743";

let enteredPassword = "";

let attempts = 0;

let isLocked = false;

let lockTime = 10;


/* ELEMENTS */

const display =
    document.getElementById(
        "passwordDisplay"
    );

const keys =
    document.querySelectorAll(
        ".key[data-number]"
    );

const clearButton =
    document.getElementById(
        "clearButton"
    );

const enterButton =
    document.getElementById(
        "enterButton"
    );

const message =
    document.getElementById(
        "passwordMessage"
    );

const lockMessage =
    document.getElementById(
        "lockMessage"
    );

const passwordScreen =
    document.getElementById(
        "passwordScreen"
    );

const secretContent =
    document.getElementById(
        "secretContent"
    );


/* =========================================
   DISPLAY
   ========================================= */

function updateDisplay() {

    display.textContent =
        enteredPassword
            .split("")
            .map(() => "•")
            .join("");

}


/* =========================================
   NUMBER KEYS
   ========================================= */

keys.forEach((key) => {

    key.addEventListener(
        "click",
        () => {

            if (isLocked) {
                return;
            }


            if (
                enteredPassword.length >= 6
            ) {
                return;
            }


            enteredPassword +=
                key.dataset.number;


            updateDisplay();

        }
    );

});


/* =========================================
   CLEAR
   ========================================= */

clearButton.addEventListener(
    "click",
    () => {

        if (isLocked) {
            return;
        }


        enteredPassword = "";

        updateDisplay();

        message.textContent = "";

    }
);


/* =========================================
   ENTER
   ========================================= */

enterButton.addEventListener(
    "click",
    checkPassword
);


/* =========================================
   CHECK
   ========================================= */

function checkPassword() {

    if (isLocked) {
        return;
    }


    if (
        enteredPassword ===
        correctPassword
    ) {

        unlockSecret();

        return;

    }


    attempts++;

    enteredPassword = "";

    updateDisplay();


    /* FIRST */

    if (attempts === 1) {

        message.textContent =
            "OH SAD! TRY AGAIN.";

        message.style.fontSize =
            "15px";

    }


    /* SECOND */

    else if (attempts === 2) {

        message.textContent =
            "USE YOUR PARIETAL LOBE— ";

        message.style.fontSize =
            "18px";

    }


    /* THIRD */

    else if (attempts === 3) {

        message.textContent =
            "OH FANTASTIC!";

        message.style.fontSize =
            "22px";


        setTimeout(() => {

            startLock();

        }, 700);

    }

}


/* =========================================
   10 SECOND LOCK
   ========================================= */

function startLock() {

    isLocked = true;

    lockTime = 10;

    lockMessage.style.display =
        "block";

    updateLockMessage();


    const countdown =
        setInterval(() => {

            lockTime--;

            updateLockMessage();


            if (lockTime <= 0) {

                clearInterval(countdown);

                finishLock();

            }

        }, 1000);

}


/* =========================================
   COUNTDOWN
   ========================================= */

function updateLockMessage() {

    lockMessage.textContent =
        `YOU'RE NOW LOCKED. TRY AGAIN IN ${lockTime} SECONDS.`;

}


/* =========================================
   AFTER LOCK
   ========================================= */

function finishLock() {

    isLocked = false;

    attempts = 0;

    enteredPassword = "";

    updateDisplay();

    message.textContent = "";

    lockMessage.textContent =
        "FOR FUCK'S SAKE... ENTER THE CORRECT PASSWORD.";


    setTimeout(() => {

        lockMessage.style.display =
            "none";

    }, 1500);

}


/* =========================================
   CORRECT PASSWORD
   ========================================= */

function unlockSecret() {

    passwordScreen.style.display =
        "none";

    secretContent.style.display =
        "flex";

}