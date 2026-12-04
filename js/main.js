// Portfolio · JavaScript
// 1) Open and close the menu on phones
// 2) Show the current year in the footer

const menuButton = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

// Mobile menu
if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("abierto");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  // Close the menu when a section is selected
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("abierto");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
    });
  });
}

// Current year in the footer
const yearElement = document.getElementById("anio");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Project screenshot galleries: show one image at a time and move with arrows.
document.querySelectorAll(".image-carousel").forEach((carousel) => {
  const images = JSON.parse(carousel.dataset.images || "[]");
  const image = carousel.querySelector(".carousel-image");
  const stage = carousel.querySelector(".carousel-stage");
  const count = carousel.querySelector(".carousel-count");
  const previous = carousel.querySelector(".previous");
  const next = carousel.querySelector(".next");
  let current = 0;

  if (!images.length || !image || !stage || !count || !previous || !next) return;

  const showImage = (index) => {
    current = (index + images.length) % images.length;
    stage.classList.remove("image-missing");
    image.alt = `${carousel.dataset.label || "Project screenshot"} ${current + 1}`;
    image.src = images[current];
    count.textContent = `${current + 1} / ${images.length}`;
  };

  image.addEventListener("error", () => stage.classList.add("image-missing"));
  image.addEventListener("load", () => stage.classList.remove("image-missing"));
  previous.addEventListener("click", () => showImage(current - 1));
  next.addEventListener("click", () => showImage(current + 1));
  showImage(0);
});

// Use initials if the profile photo has not been added to the img folder yet.
const profilePhoto = document.querySelector(".foto");
if (profilePhoto && profilePhoto.tagName === "IMG") {
  profilePhoto.addEventListener("error", () => {
    const initials = document.createElement("div");
    initials.className = "foto foto-fallback";
    initials.setAttribute("role", "img");
    initials.setAttribute("aria-label", "Initials of Mike Guerra");
    initials.textContent = "MG";
    profilePhoto.replaceWith(initials);
  }, { once: true });
}

// Hide optional certification images until the corresponding files are supplied.
document.querySelectorAll(".insignia").forEach((badge) => {
  badge.addEventListener("error", () => { badge.hidden = true; }, { once: true });
});
