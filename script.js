// =========================
// MOBILE MENU
// =========================
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
    menuBtn.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
  });

  document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("active");
      menuBtn.textContent = "☰";
    });
  });
}

// =========================
// SCROLL REVEAL ANIMATION
// =========================
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  revealElements.forEach(function (element) {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 90) {
      element.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// =========================
// LANGUAGE SWITCH
// =========================
const typingWords = {
  en: [
    "Machine Learning",
    "Mathematical Modelling",
    "Cybersecurity",
    "Medical Imaging",
    "Environmental AI",
    "Community Impact"
  ],
  fr: [
    "le Machine Learning",
    "la modélisation mathématique",
    "la cybersécurité",
    "l’imagerie médicale",
    "l’IA environnementale",
    "l’impact communautaire"
  ]
};

const enBtn = document.getElementById("enBtn");
const frBtn = document.getElementById("frBtn");
const typingWord = document.getElementById("typingWord");

let currentLanguage = localStorage.getItem("portfolioLanguage") || "en";
let wordIndex = 0;
let letterIndex = 0;
let isDeleting = false;

function updateYear() {
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }
}

function switchLanguage(language) {
  currentLanguage = language;
  localStorage.setItem("portfolioLanguage", language);
  document.documentElement.lang = language;

  document.querySelectorAll("[data-en][data-fr]").forEach(function (element) {
    element.innerHTML = element.getAttribute("data-" + language);
  });

  if (enBtn && frBtn) {
    enBtn.classList.toggle("active", language === "en");
    frBtn.classList.toggle("active", language === "fr");
  }

  wordIndex = 0;
  letterIndex = 0;
  isDeleting = false;
  if (typingWord) typingWord.textContent = "";

  updateYear();
}

if (enBtn && frBtn) {
  enBtn.addEventListener("click", function () {
    switchLanguage("en");
  });

  frBtn.addEventListener("click", function () {
    switchLanguage("fr");
  });
}

function typeEffect() {
  if (!typingWord) return;

  const words = typingWords[currentLanguage] || typingWords.en;
  const currentWord = words[wordIndex];

  if (!isDeleting) {
    typingWord.textContent = currentWord.substring(0, letterIndex + 1);
    letterIndex++;

    if (letterIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }
  } else {
    typingWord.textContent = currentWord.substring(0, letterIndex - 1);
    letterIndex--;

    if (letterIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  const speed = isDeleting ? 55 : 95;
  setTimeout(typeEffect, speed);
}

// Apply saved/default language first, then start typing.
switchLanguage(currentLanguage);
typeEffect();

// =========================
// SCROLL PROGRESS BAR
// =========================
const scrollProgress = document.getElementById("scrollProgress");

function updateScrollProgress() {
  if (!scrollProgress) return;

  const scrollTop = window.scrollY;
  const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;

  scrollProgress.style.width = progress + "%";
}

window.addEventListener("scroll", updateScrollProgress);
window.addEventListener("load", updateScrollProgress);

// =========================
// PLACEHOLDER LINKS
// Prevent unfinished links from jumping to the top of the page.
// Replace href="#" with a real link when available.
// =========================
document.querySelectorAll('a[href="#"]').forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
  });
});
