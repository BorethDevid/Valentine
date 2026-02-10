// Screen Management
let currentScreen = 1;
let revealedCount = 0;
const totalHearts = 6;

function goToScreen(screenNumber) {
    // Hide current screen
    const current = document.getElementById(`screen${currentScreen}`);
    current.classList.remove('active');

    // Show new screen
    const next = document.getElementById(`screen${screenNumber}`);
    next.classList.add('active');

    currentScreen = screenNumber;

    // Special actions for specific screens
    if (screenNumber === 5) {
        createConfetti();
    }
}

// Screen 3: Reveal Reasons
function revealReason(card) {
    if (card.classList.contains('revealed')) {
        return;
    }

    card.classList.add('revealed');
    const reason = card.querySelector('.reason');
    reason.classList.remove('hidden');

    revealedCount++;

    // Show continue button when all hearts are revealed
    if (revealedCount === totalHearts) {
        setTimeout(() => {
            const continueBtn = document.getElementById('continueBtn');
            continueBtn.classList.remove('hidden');
        }, 500);
    }
}

// Screen 4: Move "No" Button
function moveNoButton() {
    const noBtn = document.getElementById('noBtn');
    const container = noBtn.parentElement;
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    // Calculate max positions
    const maxX = window.innerWidth - btnRect.width - 40;
    const maxY = window.innerHeight - btnRect.height - 40;

    // Generate random position
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    // Apply position
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.transition = 'all 0.3s ease';
}

function handleNo() {
    // Make it even harder to click No
    moveNoButton();

    // Optional: Show a playful message
    const hint = document.querySelector('#screen4 .hint');
    const messages = [
        'Are you sure? 🥺',
        'Think about it... 💭',
        'Really? 😢',
        'One more chance? 💕',
        'Pretty please? 🥰'
    ];
    hint.textContent = messages[Math.floor(Math.random() * messages.length)];
}

function handleYes() {
    goToScreen(5);
}

// Screen 5: Confetti Effect
function createConfetti() {
    const container = document.querySelector('#screen5 .confetti-container');
    const colors = ['#ff6b6b', '#ee5a6f', '#ff9a9e', '#fad0c4', '#a8e063', '#56ab2f', '#ffd1dc', '#ffb6c1'];
    const shapes = ['💖', '💕', '💗', '💝', '💓', '💞', '⭐', '✨'];

    // Create 50 confetti pieces
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'absolute';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = -20 + 'px';
            confetti.style.fontSize = (Math.random() * 20 + 20) + 'px';
            confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
            confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear`;
            confetti.style.opacity = '1';
            confetti.style.animationDelay = '0s';

            container.appendChild(confetti);

            // Remove confetti after animation
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 50);
    }

    // Continue creating confetti
    setTimeout(() => {
        continuousConfetti(container, colors, shapes);
    }, 2500);
}

function continuousConfetti(container, colors, shapes) {
    const interval = setInterval(() => {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = -20 + 'px';
        confetti.style.fontSize = (Math.random() * 20 + 20) + 'px';
        confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
        confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear`;

        container.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }, 200);

    // Stop after 10 seconds
    setTimeout(() => {
        clearInterval(interval);
    }, 10000);
}

// Create floating hearts in background
function createFloatingHearts() {
    const heartsBackground = document.querySelector('.hearts-background');
    if (!heartsBackground) return;

    const hearts = ['💖', '💕', '💗', '💝', '💓', '💞'];

    setInterval(() => {
        const heart = document.createElement('div');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'absolute';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '-50px';
        heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
        heart.style.opacity = Math.random() * 0.5 + 0.3;
        heart.style.animation = `floatUp ${Math.random() * 3 + 3}s linear`;

        heartsBackground.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);
    }, 500);
}

// Add floating up animation
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        to {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
});

// Add keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && currentScreen === 4) {
        handleYes();
    }
});

// Prevent accidental page reload
window.addEventListener('beforeunload', (e) => {
    if (currentScreen > 1 && currentScreen < 5) {
        e.preventDefault();
        e.returnValue = '';
    }
});
