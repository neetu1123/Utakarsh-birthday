<template>
    <div :data-theme="currentTheme" class="min-h-screen bg-base-100 transition-colors duration-500">
        <AppHeader />
        <main class="min-h-screen">
            <slot />
        </main>
        <AppFooter />

        <!-- Surprise Letter Feature -->
        <div v-if="showSurpriseLetter"
            class="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-80">
            <div class="surprise-letter" :class="letterOpen ? 'open' : ''">
                <div class="envelope">
                    <div class="front flap"></div>
                    <div class="front pocket"></div>
                    <div class="letter" @click="openLetter">
                        <div class="words" v-if="letterOpen">
                            <h2 class="fancy-title text-4xl mb-4 text-glow">Happy Birthday utakarsh ji!</h2>
                            <p class="my-2">Today is your special day!</p>
                            <p class="my-2">May all your wishes come true and this year bring you nothing but joy and
                                happiness.</p>
                            <p class="my-4">With love, from your best love</p>
                            <button class="btn btn-primary glass mt-4 btn-animated" @click.stop="surpriseReveal">
                                Open Your Surprise!
                            </button>
                        </div>
                    </div>
                    <div class="hearts">
                        <div v-for="n in 3" :key="`heart-${n}`" class="heart"></div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Birthday Cake Surprise -->
        <div v-if="showCakePopup" class="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-80">
            <div class="birthday-cake-container">
                <div class="birthday-cake">
                    <div class="cake-top"></div>
                    <div class="cake-middle"></div>
                    <div class="cake-bottom"></div>
                    <div class="candle" v-for="n in 5" :key="`candle-${n}`">
                        <div class="flame"></div>
                    </div>
                </div>
                <div class="text-center mt-8">
                    <h2 class="fancy-title text-4xl mb-4 text-white text-glow">Make a Wish!</h2>
                    <button class="btn btn-primary glass mt-4 btn-animated" @click="blowCandles">
                        Blow the Candles
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>

// Import theme manager
import ThemeManager from '../assets/js/theme-manager';

// Theme state management
const currentTheme = ref('natureTheme');
provide('currentTheme', currentTheme); // Make theme available to all components

// Initialize theme manager once component is mounted
onMounted(() => {
    // Check for saved theme in localStorage
    const savedTheme = localStorage.getItem('preferredTheme');
    if (savedTheme) {
        currentTheme.value = savedTheme;
    }

    // Initialize theme manager
    ThemeManager.init();

    // Listen for theme changes from the component
    watch(currentTheme, (newTheme) => {
        // Dispatch event for theme manager to handle
        document.dispatchEvent(new CustomEvent('theme-changed', {
            detail: { theme: newTheme }
        }));
    });
});

// Surprise letter feature
const showSurpriseLetter = ref(false);
const letterOpen = ref(false);
const showCakePopup = ref(false);

function openLetter() {
    letterOpen.value = true;
}

function surpriseReveal() {
    showSurpriseLetter.value = false;
    // Show cake after letter is closed
    setTimeout(() => {
        showCakePopup.value = true;
        setTimeout(() => {
            // Play surprise sound
            const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-cartoon-positive-sound-2255.mp3');
            audio.volume = 0.5;
            audio.play();
        }, 500);
    }, 500);
}

function blowCandles() {
    // Play blowing sound
    const blowSound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-blow-party-horn-1032.mp3');
    blowSound.volume = 0.5;
    blowSound.play();

    // Hide flames with animation
    const flames = document.querySelectorAll('.flame');
    flames.forEach((flame) => {
        flame.classList.add('blown-out');
    });

    // Trigger confetti
    setTimeout(() => {
        triggerBirthdayConfetti();

        // Close the popup after celebration
        setTimeout(() => {
            showCakePopup.value = false;
        }, 3000);
    }, 1000);
}

function triggerBirthdayConfetti() {
    try {
        if (!window.confetti) return;

        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);

            // Create burst confetti from sides
            window.confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
                colors: ['#ff0000', '#ffa500', '#ffff00', '#008000', '#0000ff', '#4b0082', '#ee82ee']
            });

            window.confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
                colors: ['#ff0000', '#ffa500', '#ffff00', '#008000', '#0000ff', '#4b0082', '#ee82ee']
            });
        }, 250);
    } catch (e) {
        console.log('Confetti error:', e);
    }
}

// Show letter with delay after page loads
onMounted(() => {
    // Add confetti script
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.5.1/dist/confetti.browser.min.js';
    document.body.appendChild(script);

    // Show letter after 5 seconds
    setTimeout(() => {
        showSurpriseLetter.value = false;
    }, 5000);
});
</script>

<style>
/* Surprise Letter Animation */
.surprise-letter {
    perspective: 1200px;
    width: 300px;
    height: 300px;
    transition: transform 1s;
    transform-style: preserve-3d;
}

.surprise-letter.open .envelope {
    transform: rotateX(180deg);
}

.surprise-letter.open .letter {
    transform: translateY(-150px);
}

.envelope {
    position: relative;
    width: 300px;
    height: 200px;
    background: #f0a868;
    border-radius: 5px;
    transition: transform 1s;
    transform-style: preserve-3d;
    box-shadow: 0 15px 25px rgba(0, 0, 0, 0.3);
}

.front {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
}

.flap {
    position: absolute;
    width: 0;
    height: 0;
    border-left: 150px solid transparent;
    border-right: 150px solid transparent;
    border-top: 100px solid #e09955;
    transform-origin: top;
    transition: transform 1s;
    z-index: 2;
}

.surprise-letter.open .flap {
    transform: rotateX(180deg);
}

.pocket {
    width: 100%;
    height: 100%;
    background: #e8b27d;
    border-radius: 0 0 5px 5px;
}

.letter {
    position: absolute;
    top: 0;
    width: 270px;
    height: 180px;
    background: white;
    border-radius: 5px;
    transition: transform 1s;
    padding: 20px;
    box-sizing: border-box;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    cursor: pointer;
    overflow: hidden;
    z-index: 1;
}

.words {
    opacity: 0;
    animation: fadeIn 1s forwards;
    animation-delay: 1s;
}

@keyframes fadeIn {
    to {
        opacity: 1;
    }
}

.hearts {
    position: absolute;
    bottom: 10px;
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
}

.heart {
    width: 20px;
    height: 20px;
    background-color: #ff6b6b;
    position: relative;
    transform: rotate(45deg);
    margin: 0 10px;
    animation: heartbeat 1.5s ease infinite;
}

.heart:before,
.heart:after {
    content: '';
    width: 20px;
    height: 20px;
    position: absolute;
    background-color: #ff6b6b;
    border-radius: 50%;
}

.heart:before {
    top: -10px;
    left: 0;
}

.heart:after {
    top: 0;
    left: -10px;
}

@keyframes heartbeat {
    0% {
        transform: rotate(45deg) scale(0.8);
    }

    5% {
        transform: rotate(45deg) scale(0.9);
    }

    10% {
        transform: rotate(45deg) scale(0.8);
    }

    15% {
        transform: rotate(45deg) scale(1);
    }

    50% {
        transform: rotate(45deg) scale(0.8);
    }

    100% {
        transform: rotate(45deg) scale(0.8);
    }
}

/* Birthday Cake Animation */
.birthday-cake-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    animation: zoomIn 0.8s forwards;
}

@keyframes zoomIn {
    from {
        opacity: 0;
        transform: scale(0.5);
    }

    to {
        opacity: 1;
        transform: scale(1);
    }
}

.birthday-cake {
    position: relative;
    width: 250px;
    height: 200px;
    margin: 0 auto;
}

.cake-bottom {
    position: absolute;
    bottom: 0;
    width: 250px;
    height: 70px;
    background: #bf7634;
    border-radius: 10px 10px 5px 5px;
}

.cake-middle {
    position: absolute;
    bottom: 70px;
    width: 220px;
    left: 15px;
    height: 60px;
    background: #d88c40;
    border-radius: 10px 10px 0 0;
}

.cake-top {
    position: absolute;
    bottom: 130px;
    width: 190px;
    left: 30px;
    height: 50px;
    background: #e09955;
    border-radius: 10px 10px 0 0;
}

.candle {
    position: absolute;
    bottom: 180px;
    width: 10px;
    height: 30px;
    background: #f0f0f0;
    border-radius: 2px;
}

.candle:nth-child(1) {
    left: 50px;
}

.candle:nth-child(2) {
    left: 85px;
}

.candle:nth-child(3) {
    left: 120px;
}

.candle:nth-child(4) {
    left: 155px;
}

.candle:nth-child(5) {
    left: 190px;
}

.flame {
    position: absolute;
    top: -15px;
    left: 2px;
    width: 6px;
    height: 15px;
    background: #ffcc00;
    border-radius: 50% 50% 20% 20%;
    transform-origin: bottom center;
    animation: flicker 1s infinite alternate;
    box-shadow: 0 0 15px 5px rgba(255, 204, 0, 0.6);
}

.flame.blown-out {
    height: 0;
    box-shadow: none;
    opacity: 0;
    transition: all 0.3s ease-out;
}

@keyframes flicker {

    0%,
    100% {
        transform: scaleY(1) scaleX(1);
        background: #ffcc00;
    }

    50% {
        transform: scaleY(1.1) scaleX(0.9);
        background: #ff9900;
    }
}
</style>