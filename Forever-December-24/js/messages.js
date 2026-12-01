
const birthdayWishes = [
    {
        language: "English",
        flag: "🇬🇧",
        message: "Happy Birthday, Nikky! May your life always shine with happiness and love. 💗"
    },
    {
        language: "Hindi",
        flag: "🇮🇳",
        message: "जन्मदिन की बहुत-बहुत शुभकामनाएँ, निक्की! तुम्हारी ज़िंदगी खुशियों से भरी रहे। 💗"
    },
    {
        language: "Bengali",
        flag: "🇧🇩",
        message: "শুভ জন্মদিন, নিক্কি! তোমার জীবন সুখ, ভালোবাসা আর আনন্দে ভরে উঠুক। 💗"
    },
    {
        language: "French",
        flag: "🇫🇷",
        message: "Joyeux anniversaire, Nikky ! Que ta vie soit remplie de bonheur et d'amour. 💗"
    },
    {
        language: "Spanish",
        flag: "🇪🇸",
        message: "¡Feliz cumpleaños, Nikky! Que tu vida esté llena de alegría y amor. 💗"
    },
    {
        language: "German",
        flag: "🇩🇪",
        message: "Alles Gute zum Geburtstag, Nikky! Möge dein Leben voller Glück sein. 💗"
    },
    {
        language: "Italian",
        flag: "🇮🇹",
        message: "Buon compleanno, Nikky! Che la tua vita sia piena di felicità e amore. 💗"
    },
    {
        language: "Japanese",
        flag: "🇯🇵",
        message: "ニッキー、お誕生日おめでとう！幸せと愛に満ちた毎日になりますように。💗"
    },
    {
        language: "Korean",
        flag: "🇰🇷",
        message: "닉키, 생일 축하해요! 행복과 사랑이 가득한 하루하루가 되길 바라요. 💗"
    },
    {
        language: "Portuguese",
        flag: "🇵🇹",
        message: "Feliz aniversário, Nikky! Que sua vida seja cheia de felicidade e amor. 💗"
    }
];

// Display birthday wishes
function showLanguageWishes() {
    const container = document.getElementById("languageMessages");

    if (!container) return;

    container.innerHTML = "";

    birthdayWishes.forEach((wish, index) => {
        const card = document.createElement("div");

        card.className = "wish-petal";
        card.style.animationDelay = `${index * 0.15}s`;

        const heading = document.createElement("h3");
        heading.textContent = `${wish.flag} ${wish.language}`;

        const message = document.createElement("p");
        message.textContent = wish.message;

        card.appendChild(heading);
        card.appendChild(message);

        container.appendChild(card);
    });

    container.classList.remove("hidden");
    container.classList.add("wishes-visible");

    container.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}
