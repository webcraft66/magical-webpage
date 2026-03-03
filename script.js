// Create Stars Background
function createStars() {
    const container = document.getElementById('starsContainer');
    const starCount = 150;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = (Math.random() * 3 + 1) + 'px';
        star.style.height = star.style.width;
        star.style.setProperty('--duration', (Math.random() * 3 + 2) + 's');
        star.style.setProperty('--delay', (Math.random() * 3) + 's');
        container.appendChild(star);
    }
}

// Create Sparkles
function createSparkles() {
    const container = document.getElementById('sparkles');
    const sparkleChars = ['✨', '⭐', '🌟', '💫', '✦'];
    const sparkleCount = 30;
    
    for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.textContent = sparkleChars[Math.floor(Math.random() * sparkleChars.length)];
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = (Math.random() * 3) + 's';
        sparkle.style.animationDuration = (Math.random() * 2 + 2) + 's';
        container.appendChild(sparkle);
    }
}

// Create Magic Dust
function createMagicDust() {
    const container = document.getElementById('magicDust');
    const dustCount = 50;
    
    for (let i = 0; i < dustCount; i++) {
        const dust = document.createElement('div');
        dust.className = 'dust';
        dust.style.left = Math.random() * 100 + '%';
        dust.style.animationDelay = (Math.random() * 4) + 's';
        dust.style.animationDuration = (Math.random() * 2 + 3) + 's';
        container.appendChild(dust);
    }
}

// Create Floating Hearts
function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    const heartCount = 15;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = '💖';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = (Math.random() * 5) + 's';
        heart.style.animationDuration = (Math.random() * 3 + 5) + 's';
        container.appendChild(heart);
    }
}

// Reveal Surprise
function revealSurprise() {
    const openingScreen = document.getElementById('openingScreen');
    const surpriseContent = document.getElementById('surpriseContent');
    
    // Add fade out animation to opening
    openingScreen.style.transition = 'opacity 1s ease-out';
    openingScreen.style.opacity = '0';
    
    // Hide opening after animation
    setTimeout(() => {
        openingScreen.style.display = 'none';
        surpriseContent.style.display = 'block';
        
        // Trigger entrance animations
        createFloatingHearts();
    }, 1000);
}

// Show Big Surprise
function showBigSurprise() {
    const bigSurprise = document.getElementById('bigSurprise');
    bigSurprise.style.display = 'block';
    createConfetti();
    
    // Scroll to the surprise
    bigSurprise.scrollIntoView({ behavior: 'smooth' });
}

// Create Confetti
function createConfetti() {
    const container = document.getElementById('confettiContainer');
    const colors = ['#ff69b4', '#ffd700', '#9400d3', '#00ced1', '#ff6b6b', '#6bcb77'];
    const confettiCount = 100;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        confetti.style.animationDelay = (Math.random() * 2) + 's';
        
        // Random shapes
        const shapes = ['50%', '0%', '30% 70% 70% 30% / 30% 30% 70% 70%'];
        confetti.style.borderRadius = shapes[Math.floor(Math.random() * shapes.length)];
        
        container.appendChild(confetti);
        
        // Remove confetti after animation
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// Mouse Trail Effect
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    createTrailDot(mouseX, mouseY);
});

function createTrailDot(x, y) {
    const container = document.getElementById('magicTrail');
    const dot = document.createElement('div');
    dot.className = 'trail-dot';
    dot.style.left = x + 'px';
    dot.style.top = y + 'px';
    container.appendChild(dot);
    
    // Remove dot after animation
    setTimeout(() => {
        dot.remove();
    }, 1000);
}

// Interactive Orb Effect
const orb = document.getElementById('magicOrb');
orb.addEventListener('mouseenter', () => {
    orb.style.transform = 'scale(1.15)';
});

orb.addEventListener('mouseleave', () => {
    orb.style.transform = 'scale(1)';
});

// Surprise Button Effect
const surpriseBtn = document.querySelector('.surprise-btn');
surpriseBtn.addEventListener('click', () => {
    // Create burst of sparkles
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            createTrailDot(x, y);
        }, i * 50);
    }
});

// Initialize all effects on page load
window.addEventListener('DOMContentLoaded', () => {
    createStars();
    createSparkles();
    createMagicDust();
});

// Add some extra magic on click anywhere (for surprise content)
document.addEventListener('click', (e) => {
    if (document.getElementById('surpriseContent').style.display === 'block') {
        // Only create extra sparkles occasionally
        if (Math.random() > 0.7) {
            createTrailDot(e.clientX, e.clientY);
        }
    }
});

// Photo Gallery Functions
let currentPhotoIndex = 0;
const photos = [null, null, null];

function openPhotoModal(index) {
    currentPhotoIndex = index;
    const modal = document.getElementById('photoModal');
    modal.style.display = 'flex';
}

function closePhotoModal() {
    const modal = document.getElementById('photoModal');
    modal.style.display = 'none';
    document.getElementById('photoUrl').value = '';
    document.getElementById('photoFile').value = '';
}

function addPhoto() {
    const url = document.getElementById('photoUrl').value;
    if (url) {
        setPhoto(currentPhotoIndex, url);
        closePhotoModal();
    }
}

function uploadPhoto() {
    const fileInput = document.getElementById('photoFile');
    const file = fileInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            setPhoto(currentPhotoIndex, e.target.result);
            closePhotoModal();
        };
        reader.readAsDataURL(file);
    }
}

function setPhoto(index, src) {
    photos[index] = src;
    const frames = document.querySelectorAll('.photo-frame-large');
    frames[index].innerHTML = `<img src="${src}" alt="Memory ${index + 1}">`;
}

// Letter Functions
function revealLetter() {
    const letterContainer = document.querySelector('.letter-container');
    const personalLetter = document.getElementById('personalLetter');
    letterContainer.style.display = 'none';
    personalLetter.style.display = 'block';
    
    // Add animation to letter
    personalLetter.style.animation = 'slideUp 0.5s ease-out';
}

function closeLetter() {
    const personalLetter = document.getElementById('personalLetter');
    const letterContainer = document.querySelector('.letter-container');
    personalLetter.style.display = 'none';
    letterContainer.style.display = 'inline-block';
}

// Secret Message Functions
function revealSecret() {
    const crystalBall = document.getElementById('crystalBall');
    const secretMessage = document.getElementById('secretMessage');
    
    // Hide crystal ball with animation
    crystalBall.style.transition = 'opacity 0.5s, transform 0.5s';
    crystalBall.style.opacity = '0';
    crystalBall.style.transform = 'scale(0)';
    
    // Show secret message after delay
    setTimeout(() => {
        crystalBall.style.display = 'none';
        secretMessage.style.display = 'block';
        
        // Create celebration confetti
        createConfetti();
    }, 500);
}

// Countdown Timer
function startCountdown() {
    // Set target date to 7 days from now (for demo purposes)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 7);
    
    function updateCountdown() {
        const now = new Date();
        const diff = targetDate - now;
        
        if (diff > 0) {
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);
            
            document.getElementById('days').textContent = String(days).padStart(2, '0');
            document.getElementById('hours').textContent = String(hours).padStart(2, '0');
            document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
            document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        }
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Wish Star Functions
function makeWish() {
    const wishStar = document.getElementById('wishStar');
    const wishResult = document.getElementById('wishResult');
    const wishText = document.getElementById('wishText');
    
    // Hide star
    wishStar.style.transition = 'opacity 0.5s, transform 0.5s';
    wishStar.style.opacity = '0';
    wishStar.style.transform = 'scale(0)';
    
    // Show wish result after delay
    setTimeout(() => {
        wishStar.style.display = 'none';
        wishResult.style.display = 'block';
        
        // Display a random wish
        const wishes = [
            "May all your dreams come true! ✨",
            "Happiness is coming your way! 💖",
            "You are destined for greatness! 🌟",
            "Amazing things await you! 🎉",
            "Your wish has been granted! 💫"
        ];
        wishText.textContent = wishes[Math.floor(Math.random() * wishes.length)];
        
        // Create celebration
        createConfetti();
    }, 500);
}

// Initialize countdown on page load
window.addEventListener('DOMContentLoaded', () => {
    startCountdown();
});
