const openLetterButton = document.querySelector("#open-letter");
const birthdayLetter = document.querySelector("#birthday-letter");
const greetingTitle = document.querySelector("#greeting-title");
const revealGiftButton = document.querySelector("#reveal-gift");
const birthdayGift = document.querySelector("#birthday-gift");
const giftTitle = document.querySelector("#gift-title");
const celebration = document.querySelector("#celebration");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const confettiColors = ["#dc7a70", "#f0c77e", "#b29ac2", "#a4c4a8", "#e7a4a0"];

function celebrate() {
  if (prefersReducedMotion.matches) return;

  celebration.replaceChildren();

  for (let index = 0; index < 38; index += 1) {
    const piece = document.createElement("span");
    const size = 5 + Math.random() * 7;

    piece.className = "celebration-piece";
    piece.style.setProperty("--left", `${Math.random() * 100}%`);
    piece.style.setProperty("--size", `${size}px`);
    piece.style.setProperty("--color", confettiColors[index % confettiColors.length]);
    piece.style.setProperty("--duration", `${2 + Math.random() * 1.5}s`);
    piece.style.setProperty("--delay", `${Math.random() * 0.35}s`);
    piece.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
    piece.style.setProperty("--spin", `${Math.random() * 900 - 450}deg`);
    celebration.append(piece);
  }

  window.setTimeout(() => {
    celebration.replaceChildren();
    startPetalFall();
  }, 3800);
}

function startPetalFall() {
  if (prefersReducedMotion.matches) return;

  for (let index = 0; index < 12; index += 1) {
    const petal = document.createElement("span");
    petal.className = "falling-petal";
    petal.style.setProperty("--left", `${Math.random() * 100}%`);
    petal.style.setProperty("--delay", `${Math.random() * 8}s`);
    petal.style.setProperty("--duration", `${7 + Math.random() * 5}s`);
    petal.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
    petal.style.setProperty("--spin", `${Math.random() * 720 - 360}deg`);
    petal.style.setProperty("--scale", `${0.65 + Math.random() * 0.7}`);
    celebration.append(petal);
  }
}

startPetalFall();

function vibrate(pattern) {
  if (typeof navigator.vibrate === "function") {
    navigator.vibrate(pattern);
  }
}

openLetterButton.addEventListener("pointermove", (event) => {
  if (openLetterButton.disabled) return;

  const bounds = openLetterButton.getBoundingClientRect();
  const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
  const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;

  openLetterButton.style.setProperty("--tilt-x", `${-vertical * 12}deg`);
  openLetterButton.style.setProperty("--tilt-y", `${horizontal * 14}deg`);
});

openLetterButton.addEventListener("pointerleave", () => {
  openLetterButton.style.removeProperty("--tilt-x");
  openLetterButton.style.removeProperty("--tilt-y");
});

openLetterButton.addEventListener("click", () => {
  vibrate(18);
  openLetterButton.disabled = true;
  openLetterButton.classList.add("is-opening");
  openLetterButton.setAttribute("aria-expanded", "true");

  window.setTimeout(() => {
    openLetterButton.hidden = true;
    birthdayLetter.hidden = false;
    greetingTitle.focus();
  }, prefersReducedMotion.matches ? 0 : 850);
});

revealGiftButton.addEventListener("click", () => {
  vibrate([25, 50, 25]);
  celebrate();
  revealGiftButton.hidden = true;
  birthdayGift.hidden = false;
  giftTitle.focus();
  birthdayGift.scrollIntoView({
    behavior: prefersReducedMotion.matches ? "auto" : "smooth",
    block: "center",
  });
});

