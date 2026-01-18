const heroMask = document.querySelector(".hero-mask");

const MIN_RADIUS = 75;
const MAX_RADIUS = 9050;

let currentRadius = MIN_RADIUS;

window.addEventListener(
  "wheel",
  (event) => {
    if (event.deltaY > 0) {
      currentRadius += 200;
    } else {
      currentRadius -= 200;
    }

    currentRadius = Math.max(MIN_RADIUS, Math.min(MAX_RADIUS, currentRadius));

    heroMask.style.clipPath = `circle(${currentRadius}px at 50% 50%)`;
  },
  { passive: false }
);
