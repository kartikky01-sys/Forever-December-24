

function createPetals() {
    const petalColors = [
        "#ffd6e7",
        "#f7b5d2",
        "#fff0f5",
        "#e9a5c5",
        "#f4c4df"
    ];

    const petal = document.createElement("span");
    petal.className = "petal";

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.background = `
        linear-gradient(
            135deg,
            #fff0f5,
            ${petalColors[Math.floor(Math.random() * petalColors.length)]},
            #d96b9d
        )
    `;

    petal.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    petal.style.animationDelay =
        (Math.random() * 2) + "s";

    petal.style.width = (10 + Math.random() * 10) + "px";
    petal.style.height = (16 + Math.random() * 12) + "px";

    document.body.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 12000);
}

function startBouquetAnimation() {
setInterval(createPetals, 450);
}

// Bouquet se cake section par transition
function transformFlowers() {
    const bouquet = document.getElementById("bouquet");

    if (bouquet) {
        bouquet.classList.add("bouquet-transform");
        createPetals();
    }

    setTimeout(() => {
        showSection("cake");
    }, 1800);
}
