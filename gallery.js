
/* =================================
   GALLERY LIGHTBOX
================================= */

const galleryItems = Array.from(
    document.querySelectorAll(".gallery-item")
);

const galleryLightbox = document.getElementById("gallery-lightbox");
const galleryFullImage = document.getElementById("gallery-full-image");
const galleryCaption = document.getElementById("gallery-caption");

const galleryClose = document.getElementById("gallery-close");
const galleryPrev = document.getElementById("gallery-prev");
const galleryNext = document.getElementById("gallery-next");

let currentGalleryIndex = 0;

function showGalleryImage(index) {

    if (!galleryItems.length) return;

    currentGalleryIndex =
        (index + galleryItems.length) % galleryItems.length;

    const item = galleryItems[currentGalleryIndex];
    const image = item.querySelector("img");

    galleryFullImage.src = item.dataset.full;
    galleryFullImage.alt = image.alt;
    galleryCaption.textContent = image.alt;

}

function openGallery(index) {

    showGalleryImage(index);

    galleryLightbox.classList.add("active");
    galleryLightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

}

function closeGallery() {

    galleryLightbox.classList.remove("active");
    galleryLightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}

galleryItems.forEach((item, index) => {

    item.addEventListener("click", () => {
        openGallery(index);
    });

});

galleryClose.addEventListener("click", closeGallery);

galleryPrev.addEventListener("click", () => {
    showGalleryImage(currentGalleryIndex - 1);
});

galleryNext.addEventListener("click", () => {
    showGalleryImage(currentGalleryIndex + 1);
});

galleryLightbox.addEventListener("click", event => {

    if (event.target === galleryLightbox) {
        closeGallery();
    }

});

document.addEventListener("keydown", event => {

    if (!galleryLightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeGallery();
    }

    if (event.key === "ArrowRight") {
        showGalleryImage(currentGalleryIndex + 1);
    }

    if (event.key === "ArrowLeft") {
        showGalleryImage(currentGalleryIndex - 1);
    }

});
