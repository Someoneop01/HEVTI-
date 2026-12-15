
/* ==========================================
   HETVI WEBSITE - COMPLETE JAVASCRIPT
   Hearts + Reveal + Smile + Music
   WhatsApp + Supabase + Gallery + Roses
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // ELEMENTS
    // ======================================

    const heartLayer = document.getElementById("heart-layer");
    const revealBtn = document.getElementById("reveal-btn");
    const smileBtn = document.getElementById("smile-btn");
    const smileMessage = document.getElementById("smile-message");
    const musicBtn = document.getElementById("music-btn");
    const backgroundMusic = document.getElementById("background-music");

    const visitorForm = document.getElementById("visitorMessageForm");
    const visitorText = document.getElementById("visitorText");
    const visitorName = document.getElementById("visitorName");
    const messageStatus = document.getElementById("messageStatus");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // ======================================
    // REVEAL MESSAGE SECTION
    // ======================================

    if (revealBtn) {
        revealBtn.addEventListener("click", () => {

            const messageSection = document.getElementById("message");

            if (messageSection) {
                messageSection.scrollIntoView({
                    behavior: reducedMotion ? "auto" : "smooth",
                    block: "start"
                });
            }

            createHeartBurst();
        });
    }


    // ======================================
    // FLOATING HEART ANIMATION
    // ======================================

    function createFloatingHeart() {

        if (reducedMotion || !heartLayer) return;

        if (heartLayer.children.length >= 35) return;

        const heart = document.createElement("span");

        heart.className = "floating-heart";
        heart.textContent = Math.random() > 0.5 ? "♥" : "♡";

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            (12 + Math.random() * 20) + "px";

        heart.style.animationDuration =
            (7 + Math.random() * 6) + "s";

        heartLayer.appendChild(heart);

        heart.addEventListener("animationend", () => {
            heart.remove();
        }, { once: true });
    }


    // ======================================
    // HEART BURST EFFECT
    // ======================================

    function createHeartBurst() {

        if (reducedMotion || !heartLayer) return;

        for (let i = 0; i < 18; i++) {

            setTimeout(() => {
                createFloatingHeart();
            }, i * 70);

        }
    }


    // ======================================
    // AMBIENT FLOATING HEARTS
    // ======================================

    if (!reducedMotion && heartLayer) {

        for (let i = 0; i < 7; i++) {

            setTimeout(() => {
                createFloatingHeart();
            }, i * 500);

        }

        setInterval(createFloatingHeart, 1300);
    }


    // ======================================
    // SMILE BUTTON
    // ======================================

    const sweetMessages = [
        "Tumhari smile bahut precious hai. ❤️",
        "Aaj thoda sa extra khush rehna. 🌸",
        "You deserve all the beautiful things. 💗",
        "Bas aise hi muskurate rehna. ✨",
        "Sending you a little virtual hug. 🫶",
        "Tumhari khushi sabse special hai. 💖",
        "Keep smiling, beautiful soul. 🌷"
    ];

    if (smileBtn && smileMessage) {

        smileBtn.addEventListener("click", () => {

            const randomIndex = Math.floor(
                Math.random() * sweetMessages.length
            );

            smileMessage.textContent =
                sweetMessages[randomIndex];

            createHeartBurst();
        });
    }


    // ======================================
    // BACKGROUND MUSIC
    // ======================================

    if (musicBtn && backgroundMusic) {

        musicBtn.addEventListener("click", async () => {

            if (backgroundMusic.paused) {

                try {

                    await backgroundMusic.play();

                    musicBtn.textContent = "♫ Music: On";

                } catch (error) {

                    musicBtn.textContent = "Music unavailable";

                    console.error(
                        "Music could not play:",
                        error
                    );
                }

            } else {

                backgroundMusic.pause();

                musicBtn.textContent = "♫ Music: Off";
            }
        });

        backgroundMusic.addEventListener("play", () => {
            musicBtn.textContent = "♫ Music: On";
        });

        backgroundMusic.addEventListener("pause", () => {
            musicBtn.textContent = "♫ Music: Off";
        });
    }


    // ======================================
    // SUPABASE + WHATSAPP VISITOR MESSAGES
    // ======================================

    if (visitorForm && visitorText) {

        visitorForm.addEventListener("submit", async (event) => {

            event.preventDefault();

            const name = visitorName
                ? visitorName.value.trim()
                : "Someone";

            const message = visitorText.value.trim();

            if (!message) {

                if (messageStatus) {
                    messageStatus.textContent =
                        "Pehle apna message likho ❤️";
                }

                visitorText.focus();
                return;
            }

            if (visitorName && !name) {

                if (messageStatus) {
                    messageStatus.textContent =
                        "Apna naam bhi likho ❤️";
                }

                visitorName.focus();
                return;
            }

            // WhatsApp number with country code
            const YOUR_NUMBER = "917484993096";

            const whatsappMessage =
                "Hetvi Website Message 💌\n\n" +
                "From: " + name + "\n\n" +
                "Message: " + message;

            const whatsappURL =
                "https://wa.me/" +
                YOUR_NUMBER +
                "?text=" +
                encodeURIComponent(whatsappMessage);

            // Open WhatsApp
            window.open(
                whatsappURL,
                "_blank",
                "noopener,noreferrer"
            );

            if (messageStatus) {
                messageStatus.textContent =
                    "Message save ho raha hai... ❤️";
            }

            // Save message in Supabase
            try {

                if (!window.supabaseClient) {
                    throw new Error(
                        "Supabase connection not found."
                    );
                }

                const { error } = await window.supabaseClient
                    .from("visitor_messages")
                    .insert([
                        {
                            name: name,
                            message: message
                        }
                    ]);

                if (error) {
                    throw error;
                }

                if (messageStatus) {
                    messageStatus.textContent =
                        "Message database mein save ho gaya! WhatsApp par Send bhi kar dena ❤️";
                }

                visitorForm.reset();

            } catch (error) {

                console.error("Supabase Error:", error);

                if (messageStatus) {
                    messageStatus.textContent =
                        "Database mein save nahi hua. WhatsApp par message bhej sakte ho.";
                }
            }

        });
    }

});


// =================================
// PHONE PHOTO UPLOAD GALLERY
// =================================

const photoUpload = document.getElementById("photo-upload");
const uploadedGallery = document.getElementById("uploaded-gallery");
const galleryEmpty = document.getElementById("gallery-empty");
const uploadStatus = document.getElementById("upload-status");

if (photoUpload && uploadedGallery) {

    const selectedPhotos = [];

    function updateGallery() {

        uploadedGallery.innerHTML = "";

        selectedPhotos.forEach((photo, index) => {

            const photoCard = document.createElement("div");
            photoCard.className = "uploaded-photo";

            const image = document.createElement("img");
            image.src = photo.url;
            image.alt = `Selected memory ${index + 1}`;
            image.loading = "lazy";

            const removeButton = document.createElement("button");
            removeButton.className = "remove-photo";
            removeButton.type = "button";
            removeButton.textContent = "×";

            removeButton.setAttribute(
                "aria-label",
                `Remove photo ${index + 1}`
            );

            removeButton.addEventListener("click", () => {

                URL.revokeObjectURL(photo.url);

                selectedPhotos.splice(index, 1);

                updateGallery();
            });

            photoCard.appendChild(image);
            photoCard.appendChild(removeButton);

            uploadedGallery.appendChild(photoCard);
        });

        if (galleryEmpty) {
            galleryEmpty.style.display =
                selectedPhotos.length === 0 ? "block" : "none";
        }

        if (uploadStatus) {
            uploadStatus.textContent =
                selectedPhotos.length === 0
                    ? "No photos selected yet."
                    : `${selectedPhotos.length} photo(s) selected.`;
        }
    }

    photoUpload.addEventListener("change", (event) => {

        const files = Array.from(event.target.files || []);

        const imageFiles = files.filter(file =>
            file.type.startsWith("image/")
        );

        if (imageFiles.length !== files.length && uploadStatus) {
            uploadStatus.textContent =
                "Only image files can be selected.";
        }

        imageFiles.forEach(file => {

            selectedPhotos.push({
                file: file,
                url: URL.createObjectURL(file)
            });

        });

        updateGallery();

        photoUpload.value = "";
    });

    updateGallery();

    window.addEventListener("beforeunload", () => {

        selectedPhotos.forEach(photo => {
            URL.revokeObjectURL(photo.url);
        });

    });
}


/* ==============================
   CINEMATIC LOVE LETTER JS
============================== */

const cinematicStage = document.getElementById("cinematic-stage");
const openLetterBtn = document.getElementById("letter-open-btn");
const letterCaption = document.getElementById("letter-caption");
const sparkleContainer = document.getElementById("letter-sparkles");

if (cinematicStage && openLetterBtn) {

    let letterOpened = false;

    openLetterBtn.addEventListener("click", () => {

        if (letterOpened) {

            cinematicStage.classList.remove("opened");

            openLetterBtn.textContent = "Open My Letter 💌";

            if (letterCaption) {
                letterCaption.textContent =
                    "A little surprise is waiting for you...";
            }

            letterOpened = false;

            if (sparkleContainer) {
                sparkleContainer.innerHTML = "";
            }

            return;
        }

        letterOpened = true;

        cinematicStage.classList.add("opened");

        openLetterBtn.textContent = "Close My Letter 💗";

        if (letterCaption) {
            letterCaption.textContent =
                "A little piece of my heart, just for you. ❤️";
        }

        createLetterSparkles();

    });

    function createLetterSparkles() {

        if (!sparkleContainer) return;

        const symbols = ["✨", "💗", "💕", "♥", "🌸"];

        for (let i = 0; i < 35; i++) {

            const spark = document.createElement("span");

            spark.className = "letter-spark";

            spark.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            spark.style.left = "50%";
            spark.style.top = "50%";

            spark.style.setProperty(
                "--x",
                `${Math.random() * 500 - 250}px`
            );

            spark.style.setProperty(
                "--y",
                `${Math.random() * 400 - 200}px`
            );

            spark.style.animationDelay =
                `${Math.random() * 0.8}s`;

            spark.style.fontSize =
                `${12 + Math.random() * 17}px`;

            sparkleContainer.appendChild(spark);

            spark.addEventListener("animationend", () => {
                spark.remove();
            }, { once: true });
        }
    }
}


/* =========================================
   HETVI - REALISTIC ROSE PETAL RAIN 🌹
   Uses 57 separate PNG images
========================================= */

(function () {

    function startRoseRain() {

        if (document.getElementById("hetvi-rose-rain")) return;

        const petalFiles = Array.from(
            { length: 57 },
            (_, i) =>
                `rose-petals/petal-${String(i + 1).padStart(2, "0")}.png`
        );

        const style = document.createElement("style");

        style.textContent = `
            #hetvi-rose-rain {
                position: fixed;
                inset: 0;
                overflow: hidden;
                pointer-events: none;
                z-index: 9999;
            }

            .hetvi-falling-petal {
                position: absolute;
                top: -100px;
                display: block;
                height: auto;
                object-fit: contain;
                opacity: 0;
                pointer-events: none;
                filter: drop-shadow(0 3px 5px rgba(80, 0, 25, 0.25));
                will-change: transform, opacity;
                animation: hetviPetalFall var(--fall-time) linear forwards;
            }

            @keyframes hetviPetalFall {
                0% {
                    opacity: 0;
                    transform:
                        translate3d(0, -10vh, 0)
                        rotate(0deg)
                        rotateY(0deg);
                }

                10% {
                    opacity: 1;
                }

                25% {
                    transform:
                        translate3d(var(--drift-one), 25vh, 0)
                        rotate(120deg)
                        rotateY(100deg);
                }

                50% {
                    transform:
                        translate3d(var(--drift-two), 55vh, 0)
                        rotate(240deg)
                        rotateY(210deg);
                }

                75% {
                    transform:
                        translate3d(var(--drift-three), 85vh, 0)
                        rotate(360deg)
                        rotateY(300deg);
                }

                100% {
                    opacity: 0;
                    transform:
                        translate3d(var(--drift-four), 115vh, 0)
                        rotate(520deg)
                        rotateY(360deg);
                }
            }
        `;

        document.head.appendChild(style);

        const rainLayer = document.createElement("div");

        rainLayer.id = "hetvi-rose-rain";

        document.body.appendChild(rainLayer);

        function createRosePetal() {

            if (rainLayer.children.length >= 35) return;

            const petal = document.createElement("img");

            const randomImage =
                petalFiles[Math.floor(Math.random() * petalFiles.length)];

            petal.src = randomImage;
            petal.className = "hetvi-falling-petal";
            petal.alt = "";

            const size = 22 + Math.random() * 38;
            const duration = 8 + Math.random() * 7;

            petal.style.left = Math.random() * 100 + "vw";
            petal.style.width = size + "px";

            petal.style.setProperty("--fall-time", duration + "s");

            petal.style.setProperty(
                "--drift-one",
                (Math.random() * 160 - 80) + "px"
            );

            petal.style.setProperty(
                "--drift-two",
                (Math.random() * 200 - 100) + "px"
            );

            petal.style.setProperty(
                "--drift-three",
                (Math.random() * 180 - 90) + "px"
            );

            petal.style.setProperty(
                "--drift-four",
                (Math.random() * 200 - 100) + "px"
            );

            rainLayer.appendChild(petal);

            petal.addEventListener("animationend", function () {
                petal.remove();
            }, { once: true });

            petal.addEventListener("error", function () {
                console.warn("Rose petal image not found:", randomImage);
                petal.remove();
            }, { once: true });
        }

        for (let i = 0; i < 18; i++) {
            setTimeout(createRosePetal, i * 300);
        }

        setInterval(createRosePetal, 450);

        console.log("HETVI ROSE PETAL RAIN STARTED 🌹");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", startRoseRain);
    } else {
        startRoseRain();
    }

})();
