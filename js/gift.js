
function openGift() {
    const giftBox = document.getElementById("giftBox");
    const giftContent = document.getElementById("giftContent");
    const giftButton = document.getElementById("giftButton");
    const envelope = document.querySelector(".envelope");

    if (!giftBox || !giftContent || !giftButton || !envelope) {
        console.error("Gift elements not found!");
        return;
    }

    if (giftButton.disabled) return;

    giftButton.disabled = true;
    giftBox.classList.add("gift-open-animation");

    setTimeout(() => {
        giftBox.style.display = "none";
        giftButton.style.display = "none";

        giftContent.classList.remove("hidden");

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                envelope.classList.add("open");
            });
        });
    }, 900);
}
