/* ==========================================================
   Portfolio interactions
   1. Mobile menu   2. Active link highlight
   3. Scroll reveal 4. Rotating role text   5. Footer year
   ========================================================== */

// ---------- 1. Mobile menu ----------
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
}

navToggle.addEventListener("click", () => {
  setMenu(!navLinks.classList.contains("open"));
});

// Close the menu after choosing a link
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

// Close the menu with the Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

// ---------- 2. Highlight the nav link of the section in view ----------
const sections = document.querySelectorAll("main section[id]");
const linkMap = {};
navLinks.querySelectorAll("a").forEach((a) => {
  linkMap[a.getAttribute("href").slice(1)] = a;
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        Object.values(linkMap).forEach((a) => a.classList.remove("active"));
        const active = linkMap[entry.target.id];
        if (active) active.classList.add("active");
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" } // triggers near the middle of the screen
);
sections.forEach((section) => sectionObserver.observe(section));

// ---------- 3. Scroll reveal ----------
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // animate only once
        }
      });
    },
    { threshold: 0.15 }
  );
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  // Older browsers: just show everything
  revealItems.forEach((item) => item.classList.add("visible"));
}

// ---------- 4. Rotating role text in the hero ----------
// EDIT: change the roles to anything you like
const roles = ["AI/ML Engineer", "Software Developer", "Problem Solver"];
const typedEl = document.getElementById("typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let deleting = true;

  function tick() {
    const current = roles[roleIndex];
    if (deleting) {
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    } else {
      charIndex++;
      if (charIndex === roles[roleIndex].length) deleting = true;
    }
    typedEl.textContent = roles[roleIndex].slice(0, charIndex);

    // Pause when a word is complete, otherwise type/delete quickly
    const atFullWord = deleting && charIndex === roles[roleIndex].length;
    setTimeout(tick, atFullWord ? 1800 : deleting ? 45 : 85);
  }
  setTimeout(tick, 2200);
}

// ---------- 5. Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();
