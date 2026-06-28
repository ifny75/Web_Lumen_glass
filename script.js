const root = document.documentElement;
const cursorLight = document.getElementById("cursorLight");
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

let pointerX = window.innerWidth / 2;
let pointerY = window.innerHeight / 2;
let lightX = pointerX;
let lightY = pointerY;

function animateLight() {
  lightX += (pointerX - lightX) * 0.12;
  lightY += (pointerY - lightY) * 0.12;

  if (cursorLight) {
    cursorLight.style.left = `${lightX}px`;
    cursorLight.style.top = `${lightY}px`;
  }

  requestAnimationFrame(animateLight);
}

animateLight();

window.addEventListener("pointermove", (event) => {
  pointerX = event.clientX;
  pointerY = event.clientY;

  if (cursorLight) cursorLight.style.opacity = "1";

  const x = `${(event.clientX / window.innerWidth) * 100}%`;
  const y = `${(event.clientY / window.innerHeight) * 100}%`;
  root.style.setProperty("--mx", x);
  root.style.setProperty("--my", y);
});

window.addEventListener("pointerleave", () => {
  if (cursorLight) cursorLight.style.opacity = "0";
});

menuBtn?.addEventListener("click", () => {
  navMenu?.classList.toggle("open");
});

document.querySelectorAll(".nav-center a").forEach((link) => {
  link.addEventListener("click", () => navMenu?.classList.remove("open"));
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const tiltCards = document.querySelectorAll("[data-tilt]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  tiltCards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const localX = event.clientX - rect.left;
      const localY = event.clientY - rect.top;
      const rotateY = ((localX / rect.width) - 0.5) * 8;
      const rotateX = -((localY / rect.height) - 0.5) * 8;

      card.style.setProperty("--mx", `${(localX / rect.width) * 100}%`);
      card.style.setProperty("--my", `${(localY / rect.height) * 100}%`);
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.removeProperty("--mx");
      card.style.removeProperty("--my");
      card.style.transform = "";
    });
  });
}

document.querySelectorAll(".feature-card a").forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});
