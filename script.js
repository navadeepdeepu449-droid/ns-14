
// =====================================
// THE SECRET BOX - BIRTHDAY EXPERIENCE
// =====================================


// 1. GOLDEN FLOATING PARTICLES

const particleContainer = document.getElementById("particles");

function createParticle() {
    const particle = document.createElement("div");

    particle.className = "particle";

    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = (5 + Math.random() * 7) + "s";
    particle.style.animationDelay = Math.random() * 2 + "s";
    particle.style.opacity = Math.random() * 0.7 + 0.2;

    particleContainer.appendChild(particle);

    setTimeout(() => particle.remove(), 13000);
}

for (let i = 0; i < 35; i++) {
    createParticle();
}

setInterval(createParticle, 450);


// 2. ENTER VAULT

function showVault() {
    const intro = document.getElementById("intro");
    const vault = document.getElementById("vault");

    if (!intro || !vault) {
        console.error("Intro or vault section not found!");
        return;
    }

    intro.classList.add("hidden");
    vault.classList.remove("hidden");

    window.scrollTo(0, 0);

    console.log("Vault opened successfully!");
}
function unlockVault() {
    const password = document
        .getElementById("password")
        .value.trim()
        .toUpperCase();

    const message = document.getElementById("passwordMessage");

    if (password === "PRINCESS") {

        message.style.color = "#ffe2a0";
        message.textContent = "ACCESS GRANTED ✨";

        document.querySelector(".vault-lock").textContent = "🔓";

        setTimeout(() => {
            document.getElementById("vault").classList.add("hidden");

            document.getElementById("mainContent")
                .classList.remove("hidden");

            window.scrollTo(0, 0);
        }, 1000);

    } else {
        message.textContent = "WRONG CODE! TRY AGAIN 💗";
    }
}

// Press Enter to unlock
document.getElementById("password").addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        unlockVault();
    }
});


// 3. SECTION NAVIGATION

function goTo(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: "smooth"
    });
}


// 4. HEART CATCHING GAME

let score = 0;
let gameRunning = false;
let gameTimeout = null;

function startGame() {

    if (gameRunning) return;

    score = 0;
    gameRunning = true;

    document.getElementById("score").textContent = score;
    document.getElementById("gameMessage").textContent = "";

    document.getElementById("gameInstructions").classList.add("hidden");

    dropHeart();
}

function dropHeart() {

    if (!gameRunning) return;

    const board = document.getElementById("gameBoard");

    const heart = document.createElement("button");

    heart.className = "game-heart-button";
    heart.textContent = "💗";
    heart.type = "button";
    heart.setAttribute("aria-label", "Catch this heart");

    heart.style.left = (10 + Math.random() * 80) + "%";
    heart.style.top = (15 + Math.random() * 65) + "%";

    board.appendChild(heart);

    let caught = false;

    heart.onclick = function() {

        if (caught || !gameRunning) return;

        caught = true;

        score++;

        document.getElementById("score").textContent = score;

        heart.textContent = "✨";

        heart.remove();

        if (score >= 5) {
            finishGame();
        } else {
            gameTimeout = setTimeout(dropHeart, 400);
        }
    };

    // Heart disappears if it is not caught
    gameTimeout = setTimeout(() => {

        if (caught || !gameRunning) return;

        heart.remove();

        dropHeart();

    }, 1700);
}

function finishGame() {

    gameRunning = false;

    clearTimeout(gameTimeout);

    document.querySelectorAll(".game-heart-button").forEach(h => h.remove());

    document.getElementById("gameMessage").textContent =
        "AMAZING! YOU UNLOCKED THE HEART CHALLENGE! 💗";

    const button = document.createElement("button");

    button.className = "gold-btn";
    button.textContent = "PLAY AGAIN";

    button.onclick = function() {
        button.remove();
        startGame();
    };

    document.getElementById("gameBoard").appendChild(button);
    button.style.position = "absolute";
    button.style.left = "50%";
    button.style.top = "50%";
    button.style.transform = "translate(-50%, -50%)";
}


// 5. MYSTERY GIFT

let giftOpened = false;

function openMysteryGift() {

    if (giftOpened) return;

    giftOpened = true;

    const gift = document.getElementById("mysteryGift");

    gift.style.transform = "scale(0.2) rotate(360deg)";
    gift.style.opacity = "0";

    setTimeout(() => {

        gift.classList.add("hidden");

        document.getElementById("mysteryMessage")
            .classList.remove("hidden");

        smallCelebration();

    }, 600);
}


// 6. BLOW THE CANDLES

let candlesBlown = false;

function blowCandles() {

    if (candlesBlown) return;

    candlesBlown = true;

    document.querySelectorAll(".flame").forEach(flame => {
        flame.classList.add("off");
    });

    document.getElementById("cakeMessage").textContent =
        "May all your wishes come true! ✨💗";

    document.getElementById("blowButton").textContent =
        "WISH MADE! 💗";

    smallCelebration();
}


// 7. OPEN THE LETTER

let letterOpened = false;

function openLetter() {

    if (letterOpened) return;

    letterOpened = true;

    document.querySelector(".letter-front").classList.add("hidden");

    document.getElementById("letterContent")
        .classList.remove("hidden");

    document.getElementById("letterBox")
        .scrollIntoView({ behavior: "smooth", block: "center" });
}


// 8. ADD THE FINAL REVEAL BUTTON

const revealButton = document.createElement("button");

revealButton.className = "gold-btn";
revealButton.textContent = "UNLOCK THE FINAL SURPRISE ✨";

revealButton.style.marginTop = "35px";

revealButton.onclick = function() {
    goTo("final");
    setTimeout(celebrateAgain, 800);
};

document.getElementById("letterBox")
    .insertAdjacentElement("afterend", revealButton);


// 9. CONFETTI CELEBRATION

function smallCelebration() {

    const symbols = ["✨", "💗", "⭐", "♥"];

    for (let i = 0; i < 25; i++) {

        const item = document.createElement("div");

        item.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        item.style.position = "fixed";
        item.style.left = Math.random() * 100 + "vw";
        item.style.top = "-30px";
        item.style.fontSize = (15 + Math.random() * 20) + "px";
        item.style.zIndex = "100";
        item.style.pointerEvents = "none";

        document.body.appendChild(item);

        const duration = 1800 + Math.random() * 1800;

        const animation = item.animate([
            {
                transform: "translateY(0) rotate(0deg)",
                opacity: 1
            },
            {
                transform:
                    `translateY(${window.innerHeight + 100}px) rotate(720deg)`,
                opacity: 0
            }
        ], {
            duration: duration,
            easing: "ease-in"
        });

        animation.onfinish = () => item.remove();
    }
}


// 10. FINAL BIRTHDAY CELEBRATION

function celebrateAgain() {

    smallCelebration();

    setTimeout(smallCelebration, 500);
    setTimeout(smallCelebration, 1000);

    const title = document.querySelector(".final-section h1");

    title.animate([
        {
            transform: "scale(0.8)",
            opacity: 0.4
        },
        {
            transform: "scale(1.1)",
            opacity: 1
        },
        {
            transform: "scale(1)",
            opacity: 1
        }
    ], {
        duration: 1200,
        easing: "ease-out"
    });
}
