/* =========================
   PERSONALISATION
========================= */

const recipientName = "My Special Lady";

const photos = [
    {
        src: "images/263b5ba9-4997-40bb-a5fe-f9462c73ab29.JPG",
        caption: "A beautiful beginning"
    },
    {
        src: "images/3010e6ee-6bee-44af-8173-dd2390a99a05.JPG",
        caption: "A moment worth remembering"
    },
    {
        src: "images/645fab6b-9088-491f-ad14-a6e8d250b8de.JPG",
        caption: "A beautiful smile"
    },
    {
        src: "images/a0553efd-4920-4d10-b381-089611267de7.JPG",
        caption: "A special memory"
    },
    {
        src: "images/ddd98404-67b1-4030-a793-72e9e77954fa.JPG",
        caption: "A truly wonderful person"
    }
];

document.querySelector(".recipient-name").textContent =
    recipientName;


/* =========================
   SCENE NAVIGATION
========================= */

const scenes = [
    "welcome",
    "celebration",
    "gallery",
    "letter",
    "gift",
    "final"
];

let currentScene = 0;

function showScene(sceneId) {

    const index = scenes.indexOf(sceneId);

    if (index === -1) return;

    scenes.forEach(function(id) {

        const scene = document.getElementById(id);

        scene.hidden = true;
        scene.classList.remove("active");
    });

    const nextScene = document.getElementById(sceneId);

    nextScene.hidden = false;
    nextScene.classList.add("active");

    currentScene = index;

    updateProgress();

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

    if (sceneId === "celebration" || sceneId === "final") {
        launchConfetti();
    }
}

document.querySelectorAll("[data-next]").forEach(function(button) {

    button.addEventListener("click", function() {

        showScene(button.dataset.next);

    });

});


/* =========================
   PROGRESS BAR
========================= */

function updateProgress() {

    const percentage =
        ((currentScene + 1) / scenes.length) * 100;

    document.getElementById("progress-bar").style.width =
        percentage + "%";

    document.getElementById("scene-counter").textContent =
        (currentScene + 1) + " / " + scenes.length;
}


/* =========================
   PHOTO GALLERY
========================= */

let currentPhoto = 0;

const galleryImage =
    document.getElementById("gallery-image");

const photoCaption =
    document.getElementById("photo-caption");

const photoCounter =
    document.getElementById("photo-counter");

const galleryDots =
    document.getElementById("gallery-dots");


function displayPhoto(index) {

    currentPhoto =
        (index + photos.length) % photos.length;

    galleryImage.src = photos[currentPhoto].src;

    galleryImage.alt =
        "Birthday memory " + (currentPhoto + 1);

    photoCaption.textContent =
        photos[currentPhoto].caption;

    photoCounter.textContent =
        (currentPhoto + 1) + " / " + photos.length;

    document.querySelectorAll(".gallery-dot")
        .forEach(function(dot, i) {

            dot.classList.toggle(
                "selected",
                i === currentPhoto
            );

            dot.setAttribute(
                "aria-current",
                i === currentPhoto ? "true" : "false"
            );

        });
}


document.getElementById("next-photo")
    .addEventListener("click", function() {

        displayPhoto(currentPhoto + 1);

    });


document.getElementById("previous-photo")
    .addEventListener("click", function() {

        displayPhoto(currentPhoto - 1);

    });


/* Create gallery navigation dots */

photos.forEach(function(photo, index) {

    const dot = document.createElement("button");

    dot.className = "gallery-dot";

    dot.setAttribute(
        "aria-label",
        "Show photograph " + (index + 1)
    );

    dot.addEventListener("click", function() {

        displayPhoto(index);

    });

    galleryDots.appendChild(dot);

});


/* Swipe support for mobile phones */

let touchStartX = 0;

galleryImage.addEventListener("touchstart", function(event) {

    touchStartX = event.changedTouches[0].screenX;

}, { passive: true });


galleryImage.addEventListener("touchend", function(event) {

    const touchEndX = event.changedTouches[0].screenX;

    const difference = touchStartX - touchEndX;

    if (difference > 50) {
        displayPhoto(currentPhoto + 1);
    }

    if (difference < -50) {
        displayPhoto(currentPhoto - 1);
    }

}, { passive: true });


/* =========================
   VIRTUAL GIFT
========================= */

const giftButton =
    document.getElementById("gift-box");

const giftMessage =
    document.getElementById("gift-message");

giftButton.addEventListener("click", function() {

    giftButton.hidden = true;

    giftMessage.hidden = false;

    launchConfetti();

});


/* =========================
   BACKGROUND MUSIC
========================= */

const music =
    document.getElementById("birthday-music");

const musicToggle =
    document.getElementById("music-toggle");

music.volume = 0.35;

musicToggle.addEventListener("click", async function() {

    if (music.paused) {

        try {

            await music.play();

        } catch (error) {

            alert(
                "Music could not be played. " +
                "Check that music/birthday.mp3 exists."
            );

        }

    } else {

        music.pause();

    }

});


function updateMusicControl() {

    const playing = !music.paused;

    musicToggle.classList.toggle("playing", playing);

    musicToggle.setAttribute(
        "aria-pressed",
        String(playing)
    );

    musicToggle.setAttribute(
        "aria-label",
        playing
            ? "Pause background music"
            : "Play background music"
    );

}

music.addEventListener("play", updateMusicControl);
music.addEventListener("pause", updateMusicControl);


/* =========================
   FLOATING HEARTS
========================= */

const heartContainer =
    document.getElementById("floating-hearts");

const reducedMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

if (!reducedMotion) {

    for (let i = 0; i < 18; i++) {

        const heart = document.createElement("span");

        heart.className = "floating-heart";

        heart.textContent = i % 3 === 0 ? "♡" : "♥";

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            (12 + Math.random() * 18) + "px";

        heart.style.animationDuration =
            (10 + Math.random() * 12) + "s";

        heart.style.animationDelay =
            (-Math.random() * 20) + "s";

        heartContainer.appendChild(heart);

    }

}


/* =========================
   CONFETTI ANIMATION
========================= */

const canvas =
    document.getElementById("confetti");

const ctx = canvas.getContext("2d");

let particles = [];
let animationId = null;

const confettiColors = [
    "#d95b91",
    "#f8a9c8",
    "#ffffff",
    "#c83f79",
    "#ffd9e9"
];


function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();


function launchConfetti() {

    if (reducedMotion) return;

    if (animationId !== null) {
        cancelAnimationFrame(animationId);
    }

    particles = [];

    for (let i = 0; i < 140; i++) {

        particles.push({

            x: Math.random() * canvas.width,

            y: -Math.random() * canvas.height,

            width: 5 + Math.random() * 7,

            height: 5 + Math.random() * 9,

            speed: 2 + Math.random() * 4,

            rotation: Math.random() * Math.PI,

            spin: (Math.random() - 0.5) * 0.15,

            drift: (Math.random() - 0.5) * 2,

            color: confettiColors[
                Math.floor(
                    Math.random() * confettiColors.length
                )
            ]

        });

    }

    animateConfetti();

}


function animateConfetti() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    particles.forEach(function(particle) {

        particle.y += particle.speed;
        particle.x += particle.drift;
        particle.rotation += particle.spin;

        ctx.save();

        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.rotation);

        ctx.fillStyle = particle.color;

        ctx.fillRect(
            0,
            0,
            particle.width,
            particle.height
        );

        ctx.restore();

    });

    particles = particles.filter(function(particle) {

        return particle.y < canvas.height + 20;

    });

    if (particles.length > 0) {

        animationId = requestAnimationFrame(
            animateConfetti
        );

    } else {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        animationId = null;

    }

}


/* =========================
   REPLAY EXPERIENCE
========================= */

document.getElementById("replay")
    .addEventListener("click", function() {

        displayPhoto(0);

        giftButton.hidden = false;
        giftMessage.hidden = true;

        showScene("welcome");

    });


/* =========================
   INITIALISE WEBSITE
========================= */

displayPhoto(0);
updateProgress();