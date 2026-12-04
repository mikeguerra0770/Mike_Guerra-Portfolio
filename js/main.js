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

// Project screenshot galleries and image zoom modal.
const lightbox = document.createElement("div");
lightbox.className = "project-lightbox";
lightbox.hidden = true;
lightbox.setAttribute("role", "dialog");
lightbox.setAttribute("aria-modal", "true");
lightbox.setAttribute("aria-label", "Project image preview");
lightbox.innerHTML = `
  <div class="lightbox-panel">
    <div class="lightbox-topbar">
      <span class="lightbox-title">Project screenshot</span>
      <button class="lightbox-close" type="button" aria-label="Close image preview">×</button>
    </div>
    <div class="lightbox-image-wrap">
      <img class="lightbox-image" alt="">
    </div>
    <div class="lightbox-bottom">
      <button class="lightbox-arrow lightbox-previous" type="button" aria-label="Previous project image">←</button>
      <span class="lightbox-count" aria-live="polite">1 / 1</span>
      <button class="lightbox-arrow lightbox-next" type="button" aria-label="Next project image">→</button>
    </div>
  </div>
`;
document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector(".lightbox-image");
const lightboxTitle = lightbox.querySelector(".lightbox-title");
const lightboxCount = lightbox.querySelector(".lightbox-count");
const lightboxClose = lightbox.querySelector(".lightbox-close");
const lightboxPrevious = lightbox.querySelector(".lightbox-previous");
const lightboxNext = lightbox.querySelector(".lightbox-next");
let activeGallery = null;
let previouslyFocusedElement = null;

const closeLightbox = () => {
  if (lightbox.hidden) return;
  lightbox.hidden = true;
  document.body.classList.remove("lightbox-open");
  if (previouslyFocusedElement) previouslyFocusedElement.focus();
  activeGallery = null;
};

const updateLightbox = () => {
  if (!activeGallery) return;
  const { images, current, label } = activeGallery;
  lightboxImage.src = images[current];
  lightboxImage.alt = `${label} ${current + 1}`;
  lightboxTitle.textContent = label;
  lightboxCount.textContent = `${current + 1} / ${images.length}`;
};

const openLightbox = (gallery) => {
  activeGallery = gallery;
  previouslyFocusedElement = document.activeElement;
  updateLightbox();
  lightbox.hidden = false;
  document.body.classList.add("lightbox-open");
  lightboxClose.focus();
};

document.querySelectorAll(".image-carousel").forEach((carousel) => {
  const images = JSON.parse(carousel.dataset.images || "[]");
  const image = carousel.querySelector(".carousel-image");
  const stage = carousel.querySelector(".carousel-stage");
  const count = carousel.querySelector(".carousel-count");
  const previous = carousel.querySelector(".previous");
  const next = carousel.querySelector(".next");
  const label = carousel.dataset.label || "Project screenshot";
  let current = 0;

  if (!images.length || !image || !stage || !count || !previous || !next) return;

  const gallery = { images, get current() { return current; }, label };

  const showImage = (index) => {
    current = (index + images.length) % images.length;
    stage.classList.remove("image-missing");
    image.alt = `${label} ${current + 1}`;
    image.src = images[current];
    count.textContent = `${current + 1} / ${images.length}`;
    if (activeGallery === gallery) updateLightbox();
  };

  image.setAttribute("role", "button");
  image.setAttribute("tabindex", "0");
  image.setAttribute("aria-label", `Enlarge ${label}`);
  image.addEventListener("click", () => openLightbox(gallery));
  image.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(gallery);
    }
  });
  image.addEventListener("error", () => stage.classList.add("image-missing"));
  image.addEventListener("load", () => stage.classList.remove("image-missing"));
  previous.addEventListener("click", () => showImage(current - 1));
  next.addEventListener("click", () => showImage(current + 1));

  gallery.showImage = showImage;
  showImage(0);
});

lightboxClose.addEventListener("click", closeLightbox);
lightboxPrevious.addEventListener("click", () => {
  if (activeGallery) activeGallery.showImage(activeGallery.current - 1);
});
lightboxNext.addEventListener("click", () => {
  if (activeGallery) activeGallery.showImage(activeGallery.current + 1);
});
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft" && activeGallery) {
    activeGallery.showImage(activeGallery.current - 1);
  }
  if (event.key === "ArrowRight" && activeGallery) {
    activeGallery.showImage(activeGallery.current + 1);
  }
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
