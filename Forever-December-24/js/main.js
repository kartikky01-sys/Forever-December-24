

// =====================================
// PAGE NAVIGATION
// =====================================


const BIRTHDAY_DATE = new Date(2026, 11, 24, 0, 0, 0);

function isBirthdayUnlocked() {
    return new Date() >= BIRTHDAY_DATE;
}

function showSection(sectionId) {

    // Birthday se pehle countdown ke alawa
    // koi bhi page open nahi hoga
    const lockedPages = [
        "bouquet",
        "cake",
        "gallery",
        "gift"
    ];

    if (!isBirthdayUnlocked() && lockedPages.includes(sectionId)) {
        alert("Surprise abhi locked hai! 💗 24 December ko wapas aana!");
        return;
    }

    stopFireworkSound();

    document.querySelectorAll(".page").forEach(section => {
        section.style.display = "none";
        section.classList.remove("active");
    });

    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {
        selectedSection.style.display = "flex";
        selectedSection.classList.add("active", "fade-in");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
}


function startJourney() {
    showSection("countdown");
}

function showBouquet() {
    showSection("bouquet");

    if (typeof startBouquetAnimation === "function") {
        startBouquetAnimation();
    }
}

function showGallery() {
    // Gallery par jaate hi dono sounds band
    stopAllSounds();

    showSection("gallery");

    if (typeof revealGalleryPhotos === "function") {
        revealGalleryPhotos();
    }
}

function showGift() {
    showSection("gift");
}


// =====================================
// DREAMY SKY
// =====================================

function createDreamySky() {

    if (document.querySelector(".dreamy-stars")) return;

    const sky = document.createElement("div");
    sky.className = "dreamy-stars";

    for (let i = 0; i < 65; i++) {
        const star = document.createElement("span");

        star.className = "star";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDelay = Math.random() * 3 + "s";

        sky.appendChild(star);
    }

    for (let i = 0; i < 3; i++) {
        const shooting = document.createElement("span");
        shooting.className = "shooting-star";
        sky.appendChild(shooting);
    }

    document.body.prepend(sky);
}


// =====================================
// BACKGROUND MUSIC
// =====================================

function startBackgroundMusic() {

    const music = document.getElementById("birthdaySong");

    if (!music || !music.paused) return;

    music.volume = 0.35;

    music.play().catch(error => {
        console.log("Music waiting for user interaction:", error);
    });
}


// =====================================
// STOP ALL SOUNDS
// =====================================

function stopAllSounds() {

    const music = document.getElementById("birthdaySong");
    const fireworks = document.getElementById("fireworkSound");

    [music, fireworks].forEach(audio => {

        if (audio) {
            audio.pause();
            audio.currentTime = 0;
        }

    });
}


// =====================================
// STOP FIREWORK SOUND
// =====================================

function stopFireworkSound() {

    const sound = document.getElementById("fireworkSound");

    if (sound) {
        sound.pause();
        sound.currentTime = 0;
    }
}


// =====================================
// WEBSITE START
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    document.body.classList.add("dreamy-mode");

    createDreamySky();

    showSection("welcome");

    // Try automatic music playback
    startBackgroundMusic();

    // If browser blocks autoplay, try after interaction
    document.addEventListener("pointerdown", startBackgroundMusic);
    document.addEventListener("keydown", startBackgroundMusic);

});
