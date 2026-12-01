
let candlesBlown = false;

function blowCandles() {
    if (candlesBlown) return;

    candlesBlown = true;

    const flames = document.querySelectorAll(".candle-flame");
    const blowButton = document.getElementById("blowButton");

    // Candles ki flames off
    flames.forEach(flame => {
        flame.classList.add("flame-out");
    });

    if (blowButton) {
        blowButton.textContent = "Make a Wish! ✨";
        blowButton.disabled = true;
    }

    // Birthday message
    const messages = document.getElementById("birthdayMessages");

    if (messages) {
        messages.innerHTML = `
            <h2 class="glow-text">Happy Birthday Nikky! 💗</h2>
            <p>May all your beautiful wishes come true! ✨</p>
        `;
    }

    // 1 second baad fireworks aur sound
    setTimeout(() => {
        startFireworks();
        playBirthdayAudio();
    }, 1000);
}

// FIREWORK SOUND PLAY
// Background music continuously chalta rahega
function playBirthdayAudio() {
    const sound = document.getElementById("fireworkSound");

    if (sound) {
        sound.currentTime = 0;
        sound.volume = 0.7;

        sound.play().catch(error => {
            console.log("Firework sound could not play:", error);
        });
    }
}

// FIREWORKS ANIMATION
let fireworksRunning = false;
let fireworksFrame = null;
let fireworksTimeout = null;
let fireworksResizeHandler = null;

function startFireworks() {
    const canvas = document.getElementById("fireworks");

    if (!canvas || fireworksRunning) return;

    fireworksRunning = true;

    const ctx = canvas.getContext("2d");
    const particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();

    fireworksResizeHandler = resizeCanvas;
    window.addEventListener("resize", resizeCanvas);

    const colors = [
        "#ffd700",
        "#ff69b4",
        "#ffffff",
        "#ff9f43",
        "#c084fc"
    ];

    function createFirework() {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height * 0.55;
        const color = colors[Math.floor(Math.random() * colors.length)];

        for (let i = 0; i < 55; i++) {
            const angle = (Math.PI * 2 * i) / 55;
            const speed = 1 + Math.random() * 4;

            particles.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                alpha: 1,
                color,
                size: 2 + Math.random() * 2
            });
        }
    }

    let lastBurst = 0;

    function animate(timestamp) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (timestamp - lastBurst > 650) {
            createFirework();
            lastBurst = timestamp;
        }

        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];

            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.025;
            p.alpha -= 0.012;

            ctx.globalAlpha = Math.max(0, p.alpha);
            ctx.fillStyle = p.color;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            if (p.alpha <= 0) {
                particles.splice(i, 1);
            }
        }

        ctx.globalAlpha = 1;

        if (fireworksRunning) {
            fireworksFrame = requestAnimationFrame(animate);
        }
    }

    fireworksFrame = requestAnimationFrame(animate);

    // 12 seconds baad fireworks stop
    fireworksTimeout = setTimeout(() => {
        stopFireworks();
    }, 12000);
}

// STOP FIREWORKS
function stopFireworks() {
    fireworksRunning = false;

    if (fireworksFrame) {
        cancelAnimationFrame(fireworksFrame);
        fireworksFrame = null;
    }

    if (fireworksTimeout) {
        clearTimeout(fireworksTimeout);
        fireworksTimeout = null;
    }

    const canvas = document.getElementById("fireworks");

    if (canvas) {
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    if (fireworksResizeHandler) {
        window.removeEventListener("resize", fireworksResizeHandler);
        fireworksResizeHandler = null;
    }
}
