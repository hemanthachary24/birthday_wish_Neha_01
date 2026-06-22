// --- 1. Background Balloons Setup ---
function createBalloons() {
    const colors = ['#ff477e', '#8b5cf6', '#38bdf8', '#fbbf24'];
    const container = document.getElementById('background-elements');
    for (let i = 0; i < 15; i++) {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        balloon.style.left = Math.random() * 100 + 'vw';
        balloon.style.background = colors[Math.floor(Math.random() * colors.length)];
        balloon.style.animationDuration = (Math.random() * 10 + 10) + 's';
        balloon.style.animationDelay = (Math.random() * 5) + 's';
        container.appendChild(balloon);
    }
}
createBalloons();

// --- 2. Countdown Timer ---
function updateCountdown() {
    const now = new Date();
    let target = new Date(now.getFullYear(), 5, 29); // 5 = June
    
    if (now > target && now.getDate() !== 29) {
        target.setFullYear(now.getFullYear() + 1);
    }

    const diff = target - now;

    if (diff <= 0) {
        document.getElementById('days').innerText = "00";
        document.getElementById('hours').innerText = "00";
        document.getElementById('mins').innerText = "00";
        document.getElementById('secs').innerText = "00";
        return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / 1000 / 60) % 60);
    const s = Math.floor((diff / 1000) % 60);

    document.getElementById('days').innerText = d.toString().padStart(2, '0');
    document.getElementById('hours').innerText = h.toString().padStart(2, '0');
    document.getElementById('mins').innerText = m.toString().padStart(2, '0');
    document.getElementById('secs').innerText = s.toString().padStart(2, '0');
}
setInterval(updateCountdown, 1000);
updateCountdown();

// --- 3. Tab Navigation ---
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        btn.classList.add('active');
        document.getElementById(btn.dataset.target).classList.add('active');
    });
});

// --- 4. Cake Logic ---
const candlesContainer = document.getElementById('candles-container');
const numCandles = 5;
let blownCandles = 0;

function setupCandles() {
    candlesContainer.innerHTML = '';
    blownCandles = 0;
    document.getElementById('cake-message').classList.add('hidden');
    document.getElementById('relight-btn').classList.add('hidden');

    for (let i = 0; i < numCandles; i++) {
        const candle = document.createElement('div');
        candle.className = 'candle';
        const flame = document.createElement('div');
        flame.className = 'flame';
        candle.appendChild(flame);

        candle.addEventListener('click', function() {
            if (!this.classList.contains('blown')) {
                this.classList.add('blown');
                blownCandles++;
                if (blownCandles === numCandles) {
                    triggerConfetti();
                    document.getElementById('cake-message').classList.remove('hidden');
                    document.getElementById('relight-btn').classList.remove('hidden');
                }
            }
        });
        candlesContainer.appendChild(candle);
    }
}
setupCandles();
document.getElementById('relight-btn').addEventListener('click', setupCandles);

// --- 5. EXACT Gifts Logic ---
const giftBoxes = document.querySelectorAll('.gift-box');
const giftMessage = document.getElementById('gift-message');
const giftTitleDisplay = document.getElementById('gift-title-display');
const giftTextDisplay = document.getElementById('gift-text-display');

giftBoxes.forEach(box => {
    box.addEventListener('click', function() {
        triggerConfetti();
        
        // Remove active class from all boxes
        giftBoxes.forEach(b => {
            b.classList.remove('active');
            b.innerHTML = `<span class="icon">🎁</span><span class="text">Open!</span>`;
        });
        
        // Add active class to clicked box and update its internal text
        this.classList.add('active');
        this.innerHTML = `<span class="icon">${this.dataset.icon}</span><span class="text">${this.dataset.title}</span>`;
        
        // Show message card below
        giftMessage.classList.remove('hidden');
        giftTitleDisplay.innerHTML = `<span id="gift-icon-display">${this.dataset.icon}</span><br>${this.dataset.title}`;
        giftTextDisplay.innerText = this.dataset.text;
    });
});

document.getElementById('close-gift-btn').addEventListener('click', () => {
    giftMessage.classList.add('hidden');
    giftBoxes.forEach(b => {
        b.classList.remove('active');
        b.innerHTML = `<span class="icon">🎁</span><span class="text">Open!</span>`;
    });
});

// --- 6. EXACT Message Carousel Logic ---
document.getElementById('open-message-btn').addEventListener('click', () => {
    triggerConfetti();
    document.getElementById('envelope-view').classList.add('hidden');
    document.getElementById('carousel-view').classList.remove('hidden');
});

const messages = [
    {
        icon: "🌷",
        title: "With All My Heart",
        text: "Happy Birthday, Neha! On this special day, I want you to know how incredibly special you are. Your smile lights up the world, your laughter is contagious, and your heart is pure gold. May this year bring you nothing but the best!"
    },
    {
        icon: "🌈",
        title: "Dreams & Joy",
        text: "May your birthday be the beginning of a year filled with beautiful moments, exciting adventures, and all the happiness your heart can hold. You deserve everything wonderful, Neha!"
    },
    {
        icon: "💫",
        title: "Stars Aligned",
        text: "The stars aligned when you were born, Neha! Your presence makes every day brighter. Wishing you a birthday as magical and special as you are. Here's to you — today and always! 🎉"
    }
];

let currentMsg = 0;
const iconEl = document.getElementById('carousel-icon');
const titleEl = document.getElementById('carousel-title');
const textEl = document.getElementById('carousel-text');
const pageNum = document.getElementById('page-num');

function updateCarousel() {
    iconEl.innerText = messages[currentMsg].icon;
    titleEl.innerText = messages[currentMsg].title;
    textEl.innerText = messages[currentMsg].text;
    pageNum.innerText = `${currentMsg + 1} / ${messages.length}`;
}
updateCarousel();

document.getElementById('prev-btn').addEventListener('click', () => {
    currentMsg = (currentMsg - 1 + messages.length) % messages.length;
    updateCarousel();
});

document.getElementById('next-btn').addEventListener('click', () => {
    currentMsg = (currentMsg + 1) % messages.length;
    updateCarousel();
});

// --- 7. Confetti Function ---
function triggerConfetti() {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff477e', '#8b5cf6', '#ffdb58', '#38bdf8']
    });
}