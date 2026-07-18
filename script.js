// ==========================================
// FILTERABLE IMAGE GALLERY
// ==========================================

// Select Elements
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");
const galleryContainer = document.querySelector(".gallery-container");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close-btn");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");

// Variables
let visibleImages = [];
let currentIndex = 0;

// ==========================================
// Update Visible Images
// ==========================================
function updateVisibleImages() {
    visibleImages = [...galleryItems]
        .filter(item => !item.classList.contains("hide"))
        .map(item => item.querySelector(".gallery-img"));
}

// ==========================================
// Display Image
// ==========================================
function showImage(index) {

    if (index < 0) {
        currentIndex = visibleImages.length - 1;
    } else if (index >= visibleImages.length) {
        currentIndex = 0;
    } else {
        currentIndex = index;
    }

    lightboxImg.src = visibleImages[currentIndex].src;
    lightboxImg.alt = visibleImages[currentIndex].alt;
}

// ==========================================
// Open Lightbox
// ==========================================
function openLightbox(image) {

    lightbox.style.display = "flex";

    setTimeout(() => {
        lightbox.classList.add("show");
    }, 10);

    document.body.style.overflow = "hidden";

    currentIndex = visibleImages.indexOf(image);

    showImage(currentIndex);
}

// ==========================================
// Close Lightbox
// ==========================================
function closeLightbox() {

    lightbox.classList.remove("show");

    setTimeout(() => {
        lightbox.style.display = "none";
    }, 300);

    document.body.style.overflow = "";
}

// ==========================================
// Filter Images
// ==========================================
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        document.querySelector(".filter-btn.active").classList.remove("active");
        button.classList.add("active");

     const category = button.dataset.target;
console.log("Selected:", category);

        galleryItems.forEach(item => {
console.log(item.dataset.category);
            if (category === "all" || item.dataset.category === category) {
                item.classList.remove("hide");
            } else {
                item.classList.add("hide");
            }

        });

        updateVisibleImages();
        currentIndex = 0;

    });

});

// ==========================================
// Image Click
// ==========================================
galleryContainer.addEventListener("click", (e) => {

    if (e.target.classList.contains("gallery-img")) {
        openLightbox(e.target);
    }

});

// ==========================================
// Previous & Next
// ==========================================
nextBtn.addEventListener("click", () => {
    showImage(currentIndex + 1);
});

prevBtn.addEventListener("click", () => {
    showImage(currentIndex - 1);
});

// ==========================================
// Close Events
// ==========================================
closeBtn.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {
        closeLightbox();
    }

});

// ==========================================
// Keyboard Controls
// ==========================================
document.addEventListener("keydown", (e) => {

    if (!lightbox.classList.contains("show")) return;

    switch (e.key) {

        case "ArrowRight":
            showImage(currentIndex + 1);
            break;

        case "ArrowLeft":
            showImage(currentIndex - 1);
            break;

        case "Escape":
            closeLightbox();
            break;
    }

});

// ==========================================
// Initialize Gallery
// ==========================================
updateVisibleImages();