// ==========================================================
// Config — edit these two values to change the terminal intro
// ==========================================================
const FULL_NAME = "Ishmael Kibet";
const ROLE_TEXT = "Software Engineering Student";

// ==========================================================
// Typewriter effect for the hero terminal
// ==========================================================
function typeInto(el, text, speed, onDone) {
  let i = 0;
  el.textContent = "";
  const interval = setInterval(() => {
    el.textContent += text.charAt(i);
    i++;
    if (i >= text.length) {
      clearInterval(interval);
      if (onDone) onDone();
    }
  }, speed);
}

document.addEventListener("DOMContentLoaded", () => {
  const nameEl = document.getElementById("typedName");
  const roleEl = document.getElementById("typedRole");

  if (nameEl && roleEl) {
    typeInto(nameEl, FULL_NAME, 65, () => {
      setTimeout(() => typeInto(roleEl, ROLE_TEXT, 45), 300);
    });
  }

  // ==========================================================
  // Mobile nav toggle
  // ==========================================================
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  // ==========================================================
  // Scroll reveal for sections
  // ==========================================================
  const revealTargets = document.querySelectorAll(
    ".section-title, .section-text, .skill-card, .project-card, .achievements-list, .contact-form"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealTargets.forEach((el) => observer.observe(el));

  // ==========================================================
  // Back-to-top button
  // ==========================================================
  const toTop = document.getElementById("toTop");
  window.addEventListener("scroll", () => {
    toTop.classList.toggle("visible", window.scrollY > 480);
  });
  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ==========================================================
  // Contact form (client-side only — no backend wired up)
  // ==========================================================
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();

    if (!form.checkValidity()) {
      status.textContent = "Please fill in all fields with a valid email.";
      status.style.color = "var(--danger)";
      return;
    }

    // NOTE: This demo only simulates sending. To actually deliver messages,
    // connect this form to a backend/service (e.g. Formspree, EmailJS, or
    // your own API endpoint) and replace this block with that call.
    status.style.color = "var(--accent)";
    status.textContent = `Thanks, ${name}! Your message was captured locally (demo only — connect a backend to send it for real).`;
    form.reset();
  });

  // ==========================================================
  // Footer year
  // ==========================================================
  document.getElementById("year").textContent = new Date().getFullYear();
});
