
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const message = document.getElementById("message");
const friendCard = document.querySelector(".friend-card");

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

// YES button celebration
yesBtn.addEventListener("click", () => {
  if (yesBtn.disabled) return;

  yesBtn.disabled = true;
  yesBtn.textContent = "Friends Forever 💖";

  message.textContent =
    "Yayyy! ❤️ Hetvi ne YES kar diya! Tushar is the happiest person today! 🥹💗";

  friendCard.classList.add("yes-success");

  // NO button hide
  noBtn.style.display = "none";

  // Heart celebration
  if (!reducedMotion) {
    createCelebration();
  }
});

// Create floating hearts and confetti
function createCelebration() {
  const symbols = ["❤️", "💗", "💕", "💖", "✨", "🌸"];

  for (let i = 0; i < 35; i++) {
    const heart = document.createElement("span");

    heart.className = "celebration-heart";
    heart.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.setProperty(
      "--duration",
      2.5 + Math.random() * 3 + "s"
    );
    heart.style.setProperty(
      "--size",
      16 + Math.random() * 24 + "px"
    );

    document.body.appendChild(heart);

    heart.addEventListener("animationend", () => {
      heart.remove();
    });
  }

  // Confetti
  for (let i = 0; i < 45; i++) {
    const piece = document.createElement("span");

    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.setProperty(
      "--fall-duration",
      2 + Math.random() * 3 + "s"
    );
    piece.style.setProperty(
      "--fall-delay",
      Math.random() * 1.5 + "s"
    );
    piece.style.setProperty(
      "--rotation",
      Math.random() * 720 + "deg"
    );

    document.body.appendChild(piece);

    piece.addEventListener("animationend", () => {
      piece.remove();
    });
  }
}

// NO button movement
function moveButton() {
  const margin = 15;

  const maxX = Math.max(
    margin,
    window.innerWidth - noBtn.offsetWidth - margin
  );

  const maxY = Math.max(
    margin,
    window.innerHeight - noBtn.offsetHeight - margin
  );

  const x = margin + Math.random() * (maxX - margin);
  const y = margin + Math.random() * (maxY - margin);

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

// Desktop: move when mouse approaches
noBtn.addEventListener("pointerenter", (event) => {
  if (event.pointerType === "mouse") {
    moveButton();
  }
});

// Mobile: move on touch
noBtn.addEventListener(
  "touchstart",
  (event) => {
    event.preventDefault();
    moveButton();
  },
  { passive: false }
);

// Also move if clicked
noBtn.addEventListener("click", (event) => {
  event.preventDefault();
  moveButton();
});

// Keep button inside screen after resize
window.addEventListener("resize", () => {
  if (noBtn.style.display !== "none") {
    moveButton();
  }
});
