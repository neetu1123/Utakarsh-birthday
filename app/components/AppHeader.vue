<template>
    <header
        class="fixed top-0 left-0 right-0 z-50 bg-base-100 bg-opacity-90 backdrop-blur-md shadow-lg transition-all duration-500">
        <!-- Decorative elements -->
        <div
            class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-60">
        </div>

        <nav class="navbar container mx-auto py-2">
            <!-- Logo area with enhanced animation -->
            <div class="navbar-start">
                <a href="#home"
                    class="text-xl font-bold flex items-center gap-2 hover:scale-105 transition-all duration-300 relative group">
                    <span class="text-2xl relative animate-bounce-slow">
                        🎂
                        <span
                            class="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity animate-ping"></span>
                    </span>
                    <span class="fancy-title text-primary font-cursive">utakarsh ji's Birthday</span>

                    <!-- Decorative particle effects on hover -->
                    <span
                        class="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-500"></span>
                </a>

                <!-- Mobile menu with enhanced styling -->
                <div class="dropdown dropdown-hover md:hidden ml-2">
                    <div tabindex="0" role="button"
                        class="btn btn-ghost btn-circle hover:bg-base-200 hover:rotate-12 transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </div>
                    <ul tabindex="0" class="dropdown-content menu z-[1] p-3 shadow-lg bg-base-100 rounded-box w-56 
                        border border-base-300 backdrop-blur-md gap-1">
                        <li><a href="#home"
                                class="hover:text-primary hover:bg-base-200/50 transition-all duration-300 rounded-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h2a1 1 0 001-1v-7m-6 0a1 1 0 00-1 1v4a1 1 0 01-1 1H6a1 1 0 01-1-1v-4a1 1 0 00-1-1H3" />
                                </svg>
                                Home
                            </a></li>
                        <li><a href="#about"
                                class="hover:text-primary hover:bg-base-200/50 transition-all duration-300 rounded-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                About utakarsh ji
                            </a></li>
                        <li><a href="#wishes"
                                class="hover:text-primary hover:bg-base-200/50 transition-all duration-300 rounded-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                                Birthday Wishes
                            </a></li>
                        <li><a href="#gallery"
                                class="hover:text-primary hover:bg-base-200/50 transition-all duration-300 rounded-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                Gallery
                            </a></li>
                        <li><a href="#gift"
                                class="hover:text-primary hover:bg-base-200/50 transition-all duration-300 rounded-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                                </svg>
                                Special Gift
                            </a></li>
                    </ul>
                </div>
            </div>

            <!-- Desktop navigation with interactive effects -->
            <div class="navbar-center hidden md:flex">
                <ul class="menu menu-horizontal px-1 text-base space-x-1">
                    <li>
                        <a href="#home" class="hover:text-primary hover:bg-base-200/50 transition-all duration-300 rounded-lg 
                            relative overflow-hidden group">
                            <span class="relative z-10">Home</span>
                            <span class="absolute bottom-0 left-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 
                                transition-transform origin-left duration-300"></span>
                        </a>
                    </li>
                    <li>
                        <a href="#about" class="hover:text-primary hover:bg-base-200/50 transition-all duration-300 rounded-lg
                            relative overflow-hidden group">
                            <span class="relative z-10">About utakarsh ji</span>
                            <span class="absolute bottom-0 left-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 
                                transition-transform origin-left duration-300"></span>
                        </a>
                    </li>
                    <li>
                        <a href="#wishes" class="hover:text-primary hover:bg-base-200/50 transition-all duration-300 rounded-lg
                            relative overflow-hidden group">
                            <span class="relative z-10">Birthday Wishes</span>
                            <span class="absolute bottom-0 left-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 
                                transition-transform origin-left duration-300"></span>
                        </a>
                    </li>
                    <li>
                        <a href="#gallery" class="hover:text-primary hover:bg-base-200/50 transition-all duration-300 rounded-lg
                            relative overflow-hidden group">
                            <span class="relative z-10">Gallery</span>
                            <span class="absolute bottom-0 left-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 
                                transition-transform origin-left duration-300"></span>
                        </a>
                    </li>
                    <li>
                        <a href="#gift" class="hover:text-primary hover:bg-base-200/50 transition-all duration-300 rounded-lg
                            relative overflow-hidden group">
                            <span class="relative z-10">Special Gift</span>
                            <span class="absolute bottom-0 left-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 
                                transition-transform origin-left duration-300"></span>
                        </a>
                    </li>
                </ul>
            </div>

            <!-- Theme buttons and celebration controls with enhanced styling -->
            <div class="navbar-end">
                <div class="flex items-center gap-3">
                    <div
                        class="theme-selector p-1 bg-base-200/50 rounded-full flex items-center gap-2 border border-base-300 shadow-inner">
                        <button @click="changeTheme('natureTheme')" class="theme-icon nature-theme-icon"
                            :class="{ 'active': currentTheme === 'natureTheme' }" title="Nature Theme">
                            <span v-if="currentTheme === 'natureTheme'" class="theme-selected-indicator"></span>
                        </button>
                        <button @click="changeTheme('romanticTheme')" class="theme-icon romantic-theme-icon"
                            :class="{ 'active': currentTheme === 'romanticTheme' }" title="Romantic Theme">
                            <span v-if="currentTheme === 'romanticTheme'" class="theme-selected-indicator"></span>
                        </button>
                        <button @click="changeTheme('memoryTheme')" class="theme-icon memory-theme-icon"
                            :class="{ 'active': currentTheme === 'memoryTheme' }" title="Memory Theme">
                            <span v-if="currentTheme === 'memoryTheme'" class="theme-selected-indicator"></span>
                        </button>
                        <button @click="changeTheme('celebrationTheme')" class="theme-icon celebration-theme-icon"
                            :class="{ 'active': currentTheme === 'celebrationTheme' }" title="Celebration Theme">
                            <span v-if="currentTheme === 'celebrationTheme'" class="theme-selected-indicator"></span>
                        </button>
                    </div>

                    <button id="confettiBtn" class="btn btn-primary btn-sm confetti-btn shadow-lg hover:shadow-xl"
                        @click="triggerConfetti">
                        <span class="flex items-center gap-1 relative">
                            <span class="animate-bounce-slow">🎉</span>
                            <span>Celebrate</span>
                            <!-- Particles for the button -->
                            <span
                                class="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full animate-ping opacity-75"></span>
                        </span>
                    </button>
                </div>
            </div>
        </nav>

        <!-- Bottom border animation -->
        <div
            class="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-60">
        </div>
    </header>
</template>

<script setup>
import { ref, inject, onMounted, watch } from 'vue';

// Get the currentTheme from the parent component
const currentTheme = inject('currentTheme');
const isThemeTransitioning = ref(false);
const confettiReady = ref(false);

// Map of theme names to their properties for easier management
const themeProperties = {
    'natureTheme': {
        bodyClass: 'theme-nature',
        colors: ['#2ecc71', '#27ae60', '#1abc9c', '#16a085', '#f1c40f'],
        soundUrl: 'https://assets.mixkit.co/sfx/preview/mixkit-quick-jump-arcade-game-239.mp3'
    },
    'romanticTheme': {
        bodyClass: 'theme-romantic',
        colors: ['#e84393', '#fd79a8', '#ff9ff3', '#f368e0', '#ff6b81'],
        soundUrl: 'https://assets.mixkit.co/sfx/preview/mixkit-fairy-magic-sparkle-871.mp3'
    },
    'memoryTheme': {
        bodyClass: 'theme-memory',
        colors: ['#3498db', '#2980b9', '#74b9ff', '#0984e3', '#dff9fb'],
        soundUrl: 'https://assets.mixkit.co/sfx/preview/mixkit-magical-coin-win-1936.mp3'
    },
    'celebrationTheme': {
        bodyClass: 'theme-celebration',
        colors: ['#f39c12', '#f1c40f', '#ffbe76', '#f0932b', '#fffa65'],
        soundUrl: 'https://assets.mixkit.co/sfx/preview/mixkit-game-success-alert-2039.mp3'
    }
};

function changeTheme(theme) {
    // Don't allow rapid theme changes during transition
    if (isThemeTransitioning.value) return;

    // Don't change if it's the same theme
    if (currentTheme.value === theme) return;

    isThemeTransitioning.value = true;
    currentTheme.value = theme;

    const rootElement = document.querySelector('div[data-theme]');
    if (rootElement) {
        // Add transition class
        rootElement.classList.add('theme-transition');
        rootElement.setAttribute('data-theme', theme);

        // Show a small theme change animation
        showThemeChangeEffect(theme);

        // Remove transition class after animation completes
        setTimeout(() => {
            rootElement.classList.remove('theme-transition');
            isThemeTransitioning.value = false;
        }, 1000);

        // Save theme preference to localStorage
        localStorage.setItem('preferredTheme', theme);
    }

    // Apply theme-specific body classes
    document.body.classList.remove(
        'theme-nature',
        'theme-romantic',
        'theme-memory',
        'theme-celebration'
    );

    // Add the new body class
    if (themeProperties[theme]) {
        document.body.classList.add(themeProperties[theme].bodyClass);
    }

    // Play theme change sound
    playThemeSound(theme);
}

// Play a subtle sound when changing themes
function playThemeSound(theme) {
    if (!themeProperties[theme]) return;

    try {
        const audio = new Audio(themeProperties[theme].soundUrl);
        audio.volume = 0.2; // Keep it subtle
        audio.play();
    } catch (e) {
        console.log('Theme change sound failed', e);
    }
}

// Visual feedback when changing themes
function showThemeChangeEffect(theme) {
    if (!window.confetti) return;

    // Small burst of theme-colored confetti from the button
    const themeButtons = document.querySelectorAll('.theme-icon');
    const activeButton = document.querySelector(`.${themeProperties[theme]?.bodyClass}-icon`);

    if (activeButton) {
        const rect = activeButton.getBoundingClientRect();
        const x = (rect.left + rect.width / 2) / window.innerWidth;
        const y = (rect.top + rect.height / 2) / window.innerHeight;

        window.confetti({
            particleCount: 30,
            startVelocity: 20,
            spread: 360,
            origin: { x, y },
            colors: themeProperties[theme]?.colors || ['#ffffff'],
            zIndex: 9999,
            disableForReducedMotion: true
        });
    }
}

// Enhanced confetti effect with theme-specific variations
function triggerConfetti() {
    if (!window.confetti) return;

    // Get the button for animation effect
    const button = document.querySelector('.confetti-btn');
    if (button) {
        button.classList.add('animate-bounce');
        setTimeout(() => button.classList.remove('animate-bounce'), 1000);
    }

    const count = 300;
    const defaults = {
        origin: { y: 0.7 },
        disableForReducedMotion: true
    };

    function fire(particleRatio, opts) {
        const options = {
            ...defaults,
            ...opts,
            particleCount: Math.floor(count * particleRatio),
        };

        // Add theme-specific colors
        if (themeProperties[currentTheme.value]) {
            options.colors = themeProperties[currentTheme.value].colors;
        }

        window.confetti(options);
    }

    // Create an even more dramatic confetti effect
    // First burst - center
    fire(0.25, {
        spread: 26,
        startVelocity: 55,
        shapes: ['circle', 'square'],
        scalar: 1.2,
        ticks: 200
    });

    // Second burst - wide spread
    fire(0.2, {
        spread: 60,
        shapes: ['circle', 'square'],
        ticks: 180
    });

    // Third burst - stars with high gravity
    fire(0.35, {
        spread: 100,
        decay: 0.91,
        scalar: 0.8,
        shapes: ['star'],
        gravity: 1.2,
        ticks: 150
    });

    // Fourth burst - slower moving particles
    fire(0.1, {
        spread: 120,
        startVelocity: 25,
        decay: 0.92,
        scalar: 1.2,
        shapes: ['circle', 'square'],
        ticks: 120
    });

    // Fifth burst - from sides
    setTimeout(() => {
        window.confetti({
            particleCount: 80,
            angle: 60,
            spread: 30,
            origin: { x: 0, y: 0.8 },
            colors: themeProperties[currentTheme.value]?.colors
        });

        window.confetti({
            particleCount: 80,
            angle: 120,
            spread: 30,
            origin: { x: 1, y: 0.8 },
            colors: themeProperties[currentTheme.value]?.colors
        });
    }, 250);

    // Final burst after a delay for sustained effect
    setTimeout(() => {
        fire(0.2, {
            spread: 75,
            startVelocity: 35,
            shapes: ['circle', 'square', 'star'],
            origin: { y: 0.6 }
        });
    }, 500);

    // Play celebration sound with a rich sound effect
    try {
        const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-cheering-crowd-loud-whistle-610.mp3');
        audio.volume = 0.4;
        audio.play();
    } catch (e) {
        console.log('Audio play failed', e);
    }
}

// Function to handle scroll event for header styling
function handleScroll() {
    const header = document.querySelector('header');
    const navbar = document.querySelector('.navbar');

    if (!header || !navbar) return;

    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        header.style.backdropFilter = 'blur(12px)';
    } else {
        navbar.classList.remove('scrolled');
        header.style.backdropFilter = 'blur(8px)';
    }
}

// Load confetti script and set up on mount
onMounted(() => {
    // Load confetti script if not already loaded
    if (!window.confetti) {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.5.1/dist/confetti.browser.min.js';
        script.onload = () => {
            confettiReady.value = true;
            console.log('Confetti script loaded');

            // Show a small welcome confetti when page loads
            setTimeout(() => {
                if (window.confetti) {
                    window.confetti({
                        particleCount: 30,
                        spread: 70,
                        origin: { y: 0.3, x: 0.5 },
                        disableForReducedMotion: true,
                        shapes: ['circle', 'square'],
                        colors: themeProperties[currentTheme.value]?.colors || ['#ffffff']
                    });
                }
            }, 1500);
        };
        document.body.appendChild(script);
    } else {
        confettiReady.value = true;
    }

    // Check for saved theme
    const savedTheme = localStorage.getItem('preferredTheme');
    if (savedTheme && savedTheme !== currentTheme.value) {
        // Apply saved theme without animation on initial load
        currentTheme.value = savedTheme;
        document.body.classList.remove(
            'theme-nature',
            'theme-romantic',
            'theme-memory',
            'theme-celebration'
        );
        if (themeProperties[savedTheme]) {
            document.body.classList.add(themeProperties[savedTheme].bodyClass);
        }
    }

    // Add scroll listener for enhanced header styling
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once to set initial state

    // Add hover effects for menu items
    const menuItems = document.querySelectorAll('.menu li a');
    menuItems.forEach((item, index) => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-2px)';
        });

        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0)';
        });
    });
});

// Clean up event listeners on unmount
onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
/* Theme button styling with enhanced effects */
.theme-icon {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    cursor: pointer;
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    position: relative;
    border: 2px solid transparent;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    transform: scale(0.9);
}

.theme-icon:hover {
    transform: scale(1.1);
    box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
}

.theme-icon.active {
    transform: scale(1.1);
    box-shadow: 0 0 12px rgba(255, 255, 255, 0.6);
    border: 2px solid white;
    animation: theme-pulse 2s infinite;
}

@keyframes theme-pulse {

    0%,
    100% {
        box-shadow: 0 0 12px rgba(255, 255, 255, 0.6);
    }

    50% {
        box-shadow: 0 0 20px rgba(255, 255, 255, 0.9);
    }
}

/* Theme-specific button styles with gradients and animations */
.nature-theme-icon {
    background: linear-gradient(135deg, #2ecc71, #27ae60);
}

.nature-theme-icon:hover,
.nature-theme-icon.active {
    background: linear-gradient(135deg, #2ecc71, #27ae60, #1abc9c, #27ae60);
    background-size: 300% 300%;
    animation: gradient-shift 3s ease infinite;
}

.romantic-theme-icon {
    background: linear-gradient(135deg, #e84393, #fd79a8);
}

.romantic-theme-icon:hover,
.romantic-theme-icon.active {
    background: linear-gradient(135deg, #e84393, #fd79a8, #ff9ff3, #e84393);
    background-size: 300% 300%;
    animation: gradient-shift 3s ease infinite;
}

.memory-theme-icon {
    background: linear-gradient(135deg, #3498db, #2980b9);
}

.memory-theme-icon:hover,
.memory-theme-icon.active {
    background: linear-gradient(135deg, #3498db, #2980b9, #74b9ff, #3498db);
    background-size: 300% 300%;
    animation: gradient-shift 3s ease infinite;
}

.celebration-theme-icon {
    background: linear-gradient(135deg, #f39c12, #f1c40f);
}

.celebration-theme-icon:hover,
.celebration-theme-icon.active {
    background: linear-gradient(135deg, #f39c12, #f1c40f, #ffbe76, #f39c12);
    background-size: 300% 300%;
    animation: gradient-shift 3s ease infinite;
}

@keyframes gradient-shift {
    0% {
        background-position: 0% 50%;
    }

    50% {
        background-position: 100% 50%;
    }

    100% {
        background-position: 0% 50%;
    }
}

/* Theme selection animation */
.theme-icon:after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    background: rgba(255, 255, 255, 0.7);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    opacity: 0;
    transition: width 0.5s ease, height 0.5s ease, opacity 0.5s ease;
}

.theme-icon:active:after {
    width: 120%;
    height: 120%;
    opacity: 0.3;
    transition: 0s;
}

/* Confetti button animation with enhanced effects */
.confetti-btn {
    position: relative;
    overflow: hidden;
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    background: linear-gradient(135deg, var(--primary), color-mix(in srgb, var(--primary) 70%, white));
    background-size: 200% 100%;
    background-position: 100% 0;
}

.confetti-btn:hover {
    background-position: 0 0;
    transform: translateY(-2px);
    box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
}

.confetti-btn:before {
    content: '';
    position: absolute;
    top: -10px;
    left: 0;
    width: 100%;
    height: 10px;
    background-image:
        radial-gradient(circle, #ff0000 10%, transparent 10%),
        radial-gradient(circle, #ffff00 10%, transparent 10%),
        radial-gradient(circle, #00ff00 10%, transparent 10%),
        radial-gradient(circle, #0000ff 10%, transparent 10%);
    background-size: 10px 10px;
    background-position: 0 0, 5px 0, 0 5px, 5px 5px;
    animation: confetti-drop 3s linear infinite;
    opacity: 0;
}

.confetti-btn:hover:before {
    opacity: 1;
}

@keyframes confetti-drop {
    0% {
        transform: translateY(-10px);
    }

    100% {
        transform: translateY(60px);
        opacity: 0;
    }
}

/* Fancy title animation */
.fancy-title {
    background: linear-gradient(135deg,
            var(--primary) 0%,
            color-mix(in srgb, var(--primary) 70%, white) 50%,
            var(--primary) 100%);
    background-size: 200% auto;
    background-clip: text;
    -webkit-background-clip: text;
    color: transparent;
    -webkit-text-fill-color: transparent;
    animation: text-shine 3s linear infinite;
}

@keyframes text-shine {
    to {
        background-position: 200% center;
    }
}

/* Decorative animations for navbar */
.navbar {
    position: relative;
    overflow: hidden;
}

.navbar::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg,
            transparent,
            var(--primary),
            transparent);
    animation: navbar-glow 8s ease-in-out infinite;
    opacity: 0.6;
    z-index: 1;
}

@keyframes navbar-glow {

    0%,
    100% {
        transform: translateX(-100%);
    }

    50% {
        transform: translateX(100%);
    }
}

/* Animated background for header */
header::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 100%;
    background:
        radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.03) 0%, transparent 50%),
        radial-gradient(circle at 80% 30%, rgba(255, 255, 255, 0.03) 0%, transparent 50%);
    z-index: -1;
    animation: header-bg-shift 15s ease-in-out infinite alternate;
}

@keyframes header-bg-shift {
    0% {
        background-position: 0% 0%;
    }

    100% {
        background-position: 100% 100%;
    }
}

/* Theme selector styling */
.theme-selector {
    transition: all 0.4s ease;
}

.theme-selector:hover {
    box-shadow: 0 0 15px rgba(255, 255, 255, 0.1);
}

/* Theme selected indicator - small dot in the center of active theme */
.theme-selected-indicator {
    position: absolute;
    width: 6px;
    height: 6px;
    background-color: white;
    border-radius: 50%;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    box-shadow: 0 0 5px rgba(255, 255, 255, 0.8);
    animation: pulse 1.5s infinite;
}

@keyframes pulse {

    0%,
    100% {
        transform: translate(-50%, -50%) scale(1);
        opacity: 1;
    }

    50% {
        transform: translate(-50%, -50%) scale(1.5);
        opacity: 0.6;
    }
}

/* Navigation link hover effects */
.menu-horizontal li a:hover {
    transform: translateY(-2px);
}

/* Responsive adjustments */
@media (max-width: 768px) {
    .theme-icon {
        width: 20px;
        height: 20px;
    }

    .theme-selector {
        gap: 1px;
    }
}

/* Animated button for better interaction */
.btn-primary {
    position: relative;
    overflow: hidden;
}

.btn-primary::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    transition: width 0.6s ease, height 0.6s ease;
}

.btn-primary:hover::after {
    width: 300%;
    height: 300%;
}

/* Add extra shine to the navbar on scroll */
.navbar.scrolled {
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    background-color: rgba(var(--b1) / 0.95);
}

/* Font styles for header */
.font-cursive {
    font-family: 'Comic Sans MS', cursive, sans-serif;
}
</style>