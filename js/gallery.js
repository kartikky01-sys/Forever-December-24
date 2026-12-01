



// Add a smooth reveal effect to gallery photos
document.addEventListener("DOMContentLoaded", () => {
    const photos = document.querySelectorAll(".gallery img");

    photos.forEach((photo, index) => {
        photo.style.opacity = "0";
        photo.style.transform = "translateY(20px)";

        photo.style.transition =
            `opacity 0.8s ease ${index * 0.2}s, transform 0.8s ease ${index * 0.2}s`;
    });
});

// Reveal photos when gallery opens
function revealGalleryPhotos() {
    const photos = document.querySelectorAll(".gallery img");

    photos.forEach(photo => {
        photo.style.opacity = "1";
        photo.style.transform = "translateY(0)";
    });
}
