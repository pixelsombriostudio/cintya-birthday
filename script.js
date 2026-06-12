// =========================
// ELEMENTOS
// =========================

const startButton =
  document.getElementById("startButton");

const finalButton =
  document.getElementById("finalButton");

const transitionSection =
  document.querySelector(".transition");

const musicSection =
  document.querySelector(".music-section");

const memoriesSection =
  document.querySelector(".memories");

const admirationSection =
  document.querySelector(".admiration");

const letterSection =
  document.querySelector(".letter-section");

const finalSection =
  document.querySelector(".final-section");

const secretMessage =
  document.querySelector(".secret-message");

const birthdaySong =
  document.getElementById("birthdaySong");

// =========================
// INICIAR EXPERIENCIA
// =========================

startButton.addEventListener("click", () => {

  // Fade cinematográfico del hero
  document
    .querySelector(".hero")
    .classList.add("fade-out");

  // Ocultar botón
  startButton.style.display = "none";

  // Mostrar transición
  transitionSection.classList.remove("hidden");

  // Reveal cinematográfico
  setTimeout(() => {

    transitionSection.classList.add("show");

  }, 100);

  // Scroll suave
  transitionSection.scrollIntoView({
    behavior: "smooth"
  });

  // Reproducir música
  birthdaySong.volume = 0.8;

  birthdaySong.play();

  // Mostrar música
  setTimeout(() => {

    musicSection.classList.remove("hidden");

  }, 1800);

  // Mostrar recuerdos
  setTimeout(() => {

    memoriesSection.classList.remove("hidden");

  }, 2800);

  // Mostrar admiración
  setTimeout(() => {

    admirationSection.classList.remove("hidden");

  }, 3800);

  // Mostrar carta
  setTimeout(() => {

    letterSection.classList.remove("hidden");

  }, 4800);

  // Mostrar botón final
  setTimeout(() => {

    finalSection.classList.remove("hidden");

  }, 5800);

});

// =========================
// MENSAJE FINAL
// =========================

finalButton.addEventListener("click", () => {

  // Activar modo cinematográfico final
  document.body.classList.add("final-mode");

  // Mostrar mensaje secreto
  secretMessage.classList.remove("hidden");

  // Scroll suave
  secretMessage.scrollIntoView({
    behavior: "smooth"
  });

  // Reveal elegante
  setTimeout(() => {

    secretMessage.classList.add("show");

  }, 400);

});

// =========================
// SCROLL ANIMATIONS
// =========================

const fadeElements =
  document.querySelectorAll(".fade-up");

const observer =
  new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        setTimeout(() => {

          entry.target.classList.add("show");

        }, 150);

      }

    });

  }, {
    threshold: 0.15
  });

fadeElements.forEach((element) => {

  observer.observe(element);

});

// =========================
// PARTICLES
// =========================

const particlesContainer =
  document.querySelector(".particles");

function createParticle() {

  const particle =
    document.createElement("div");

  particle.classList.add("particle");

  particle.style.left =
    Math.random() * 100 + "vw";

  particle.style.animationDuration =
    8 + Math.random() * 10 + "s";

  particle.style.opacity =
    Math.random();

  particle.style.transform =
    `scale(${Math.random() * 1.5})`;

  particlesContainer.appendChild(particle);

  setTimeout(() => {

    particle.remove();

  }, 18000);

}

// Crear partículas continuamente

const particleInterval =
  setInterval(createParticle, 400);

// =========================
// MOSTRAR HERO
// =========================

window.addEventListener("load", () => {

  setTimeout(() => {

    document
      .querySelector(".hero-content")
      .classList.add("show");

  }, 300);

});

// =========================
// CURSOR GLOW
// =========================

const cursorGlow =
  document.querySelector(".cursor-glow");

window.addEventListener("mousemove", (e) => {

  cursorGlow.style.left =
    e.clientX + "px";

  cursorGlow.style.top =
    e.clientY + "px";

});