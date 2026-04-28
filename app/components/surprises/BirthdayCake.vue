<template>
  
    <div class="birthday-cake-surprise">
        <!-- Background decoration image with parallax effect -->
        <div class="celebration-background"></div>
        
        <!-- Decorative image frame -->
        <div class="decoration-frame top-left"></div>
        <div class="decoration-frame top-right"></div>
        <div class="decoration-frame bottom-left"></div>
        <div class="decoration-frame bottom-right"></div>
        
        <!-- Birthday greeting banner -->
        <div class="birthday-banner">
            <img src="/images/birthday-decoration.jpg" alt="Birthday decorations" class="banner-img" />
            <div class="banner-text">Happy Birthday Utakarsh!</div>
        </div>
        
        <div class="cake-container">
            <!-- Enhanced cake with image elements -->
            <div class="cake">
                <!-- Background image for the cake -->
                <div class="cake-background"></div>
                
                <div class="cake-top">
                    <!-- Cake topper image -->
                    <div class="cake-topper"></div>
                </div>
                <div class="cake-middle">
                    <div class="cake-name">Utakarsh</div>
                </div>
                <div class="cake-bottom"></div>

                <div v-for="n in 5" :key="`candle-${n}`" :class="`candle candle-${n}`">
                    <div class="flame" :class="{ 'blown-out': candlesBlown }"></div>
                </div>

                <div class="decoration decoration-1"></div>
                <div class="decoration decoration-2"></div>
                <div class="decoration decoration-3"></div>
                
                <!-- Additional decorative elements -->
                <div class="sprinkles sprinkles-1"></div>
                <div class="sprinkles sprinkles-2"></div>
                <div class="sprinkles sprinkles-3"></div>

                <div class="cake-plate"></div>
            </div>
            
            <!-- Confetti overlay that appears when candles are blown -->
            <div class="confetti-overlay" :class="{ 'active': candlesBlown }"></div>
        </div>

        <div class="text-center mt-8">
            <h2 class="fancy-title text-4xl mb-4 text-white text-glow">Make a Wish Utakarsh!</h2>
            <p class="text-white text-xl mb-6">It's your special day!</p>
            <button v-if="!candlesBlown" class="btn btn-primary glass btn-lg mt-4 btn-animated" @click="blowCandles">
                <span class="flex items-center gap-2">
                    <span>💨</span> Blow the Candles
                </span>
            </button>
            <div v-else class="mt-8 animate-fadeInUp">
                <p class="text-white text-2xl mb-6">Your wish has been made!</p>
                <button class="btn btn-success glass btn-lg mt-4 btn-animated" @click="finishCelebration">
                    Continue Celebration!
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>

const candlesBlown = ref(false);
const props = defineProps({
    onFinishCelebration: Function
});

function blowCandles() {
    // Visual effect - gentle "blow" animation on the cake
    const cake = document.querySelector('.cake');
    if (cake) {
        cake.style.animation = 'none';
        cake.offsetHeight; // Trigger reflow
        cake.style.animation = 'cake-blow 1s ease-out forwards';
    }
    
    // Enhance decoration frames with animation
    const frames = document.querySelectorAll('.decoration-frame');
    frames.forEach(frame => {
        frame.style.filter = 'saturate(2) brightness(1.5)';
        frame.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.6)';
        
        // Return to normal after animation
        setTimeout(() => {
            frame.style.filter = 'saturate(1.5) brightness(1.2)';
            frame.style.boxShadow = '0 0 15px rgba(255, 255, 255, 0.3)';
        }, 2000);
    });
    
    // Play blowing sound
    try {
        const blowSound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-blow-party-horn-1032.mp3');
        blowSound.volume = 0.5;
        blowSound.play();
    } catch (e) {
        console.log('Audio play failed', e);
    }

    // Mark candles as blown
    setTimeout(() => {
        candlesBlown.value = true;
        
        // Play a celebratory sound
        try {
            const celebrationSound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-achievement-bell-600.mp3');
            celebrationSound.volume = 0.4;
            celebrationSound.play();
        } catch (e) {
            console.log('Audio play failed', e);
        }
        
        // Trigger confetti
        setTimeout(() => {
            triggerBirthdayConfetti();
        }, 300);
    }, 500);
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

function finishCelebration() {
    if (props.onFinishCelebration) {
        props.onFinishCelebration();
    }
}
</script>

<style scoped>

.birthday-cake-surprise {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 20px;
    animation: zoomIn 0.8s forwards;
    position: relative;
    overflow: hidden;
}

/* Background decoration image with enhanced effects */
.celebration-background {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: url('/images/birthday-decoration.jpg') center center;
    background-size: cover;
    opacity: 0.25;
    z-index: -1;
    filter: blur(3px) brightness(1.1);
    transform: scale(1.1);
    animation: background-pulse 10s infinite alternate;
}

@keyframes background-pulse {
    0% {
        filter: blur(3px) brightness(1.1);
        transform: scale(1.1);
    }
    100% {
        filter: blur(4px) brightness(1.2);
        transform: scale(1.15);
    }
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

/* Decorative frames using the birthday-decoration.jpg image */
.decoration-frame {
    position: absolute;
    width: 100px;
    height: 100px;
    background: url('/images/birthday-decoration.jpg') center center;
    background-size: 400%;
    z-index: -1;
    border-radius: 10px;
    opacity: 0.7;
    filter: saturate(1.5) brightness(1.2);
    box-shadow: 0 0 15px rgba(255, 255, 255, 0.3);
}

.top-left {
    top: 20px;
    left: 20px;
    background-position: top left;
    transform: rotate(-5deg);
    animation: float-frame 6s ease-in-out infinite;
}

.top-right {
    top: 20px;
    right: 20px;
    background-position: top right;
    transform: rotate(5deg);
    animation: float-frame 6s ease-in-out infinite 1.5s;
}

.bottom-left {
    bottom: 20px;
    left: 20px;
    background-position: bottom left;
    transform: rotate(5deg);
    animation: float-frame 6s ease-in-out infinite 3s;
}

.bottom-right {
    bottom: 20px;
    right: 20px;
    background-position: bottom right;
    transform: rotate(-5deg);
    animation: float-frame 6s ease-in-out infinite 4.5s;
}

@keyframes float-frame {
    0%, 100% {
        transform: translateY(0) rotate(-5deg);
    }
    50% {
        transform: translateY(-10px) rotate(5deg);
    }
}

/* Birthday banner using the image */
.birthday-banner {
    position: relative;
    width: 280px;
    height: 60px;
    margin-bottom: 20px;
    overflow: hidden;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    transform: rotate(-2deg);
}

.banner-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: brightness(0.7) blur(1px);
}

.banner-text {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.8rem;
    font-weight: bold;
    text-shadow: 0 2px 5px rgba(0, 0, 0, 0.5);
    background: rgba(0, 0, 0, 0.2);
    font-family: 'Dancing Script', cursive;
}

.cake-container {
    position: relative;
    width: 320px;
    height: 320px;
    margin-bottom: 20px;
    perspective: 1000px;
    transform-style: preserve-3d;
}

.confetti-overlay {
    position: absolute;
    top: -50px;
    left: -50px;
    right: -50px;
    bottom: -50px;
    background: url('/images/confetti-overlay.png') center center;
    background-size: cover;
    opacity: 0;
    transform: scale(1.5);
    transition: all 1s ease;
    pointer-events: none;
    z-index: 10;
    mix-blend-mode: screen;
}

.confetti-overlay.active {
    opacity: 0.7;
    transform: scale(1);
    animation: confetti-fade 3s forwards;
}

@keyframes confetti-fade {
    0% {
        opacity: 0;
    }
    20% {
        opacity: 0.9;
    }
    80% {
        opacity: 0.7;
    }
    100% {
        opacity: 0;
    }
}

.cake {
    position: relative;
    width: 280px;
    height: 230px;
    margin: 0 auto;
    transform-style: preserve-3d;
    animation: cake-float 6s ease-in-out infinite;
}

.cake-background {
    position: absolute;
    width: 100%;
    height: 100%;
    background: url('/images/cake-background.jpg') bottom center;
    background-size: cover;
    opacity: 0.15;
    border-radius: 15px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

@keyframes cake-float {
    0%, 100% {
        transform: translateY(0) rotate(0deg);
    }
    50% {
        transform: translateY(-10px) rotate(1deg);
    }
}

.cake-bottom {
    position: absolute;
    bottom: 0;
    width: 280px;
    height: 80px;
    background: linear-gradient(to right, #bf7634, #d88c40, #bf7634);
    border-radius: 15px 15px 5px 5px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    overflow: hidden;
}

.cake-bottom:after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 20px;
    background: repeating-linear-gradient(
        -45deg,
        rgba(255, 255, 255, 0.1),
        rgba(255, 255, 255, 0.1) 10px,
        transparent 10px,
        transparent 20px
    );
}

.cake-middle {
    position: absolute;
    bottom: 80px;
    width: 240px;
    left: 20px;
    height: 70px;
    background: linear-gradient(to right, #d88c40, #e09955, #d88c40);
    border-radius: 15px 15px 0 0;
    box-shadow: 0 -5px 15px -5px rgba(0, 0, 0, 0.2);
    overflow: hidden;
    z-index: 2;
}

.cake-middle:after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 25px;
    background: repeating-linear-gradient(
        45deg,
        rgba(255, 255, 255, 0.1),
        rgba(255, 255, 255, 0.1) 15px,
        transparent 15px,
        transparent 30px
    );
}

.cake-top {
    position: absolute;
    bottom: 150px;
    width: 200px;
    left: 40px;
    height: 60px;
    background: linear-gradient(to right, #e09955, #f0a868, #e09955);
    border-radius: 15px 15px 0 0;
    box-shadow: 0 -5px 15px -5px rgba(0, 0, 0, 0.2);
    overflow: hidden;
    z-index: 3;
}

.cake-top:after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 20px;
    background: 
        repeating-linear-gradient(
            -45deg,
            rgba(255, 255, 255, 0.15),
            rgba(255, 255, 255, 0.15) 8px,
            transparent 8px,
            transparent 16px
        ),
        url('/images/birthday-decoration.jpg') center top;
    background-size: auto, 800%;
    background-blend-mode: overlay;
    opacity: 0.3;
    border-radius: 15px 15px 0 0;
}

.cake-topper {
    position: absolute;
    top: -40px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 80px;
    background: url('/images/cake-topper.png') center center;
    background-size: contain;
    background-repeat: no-repeat;
    z-index: 10;
    filter: drop-shadow(0 5px 5px rgba(0, 0, 0, 0.2));
    animation: topper-sway 3s ease-in-out infinite;
}

@keyframes topper-sway {
    0%, 100% {
        transform: translateX(-50%) rotate(0deg);
    }
    50% {
        transform: translateX(-50%) rotate(5deg);
    }
}

.cake-plate {
    position: absolute;
    bottom: -15px;
    width: 320px;
    height: 25px;
    left: -20px;
    background: linear-gradient(to bottom, #e0e0e0, #f5f5f5);
    border-radius: 50%;
    box-shadow: 0 15px 20px -5px rgba(0, 0, 0, 0.2);
    z-index: 1;
}

.cake-plate:after {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 90%;
    height: 8px;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 50%;
}

/* Enhanced candles with realistic wax drips */
.candle {
    position: absolute;
    width: 10px;
    height: 40px;
    background: linear-gradient(to right, #f0f0f0, #ffffff, #f0f0f0);
    border-radius: 2px;
    z-index: 10;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    transform-style: preserve-3d;
}

.candle:before {
    content: '';
    position: absolute;
    bottom: -5px;
    left: -3px;
    width: 16px;
    height: 6px;
    background: rgba(255, 255, 255, 0.8);
    border-radius: 50%;
    box-shadow: 0 2px 3px -1px rgba(0, 0, 0, 0.1);
}

.candle-1 {
    bottom: 210px;
    left: 60px;
    height: 35px;
    transform: rotate(-2deg);
}

.candle-2 {
    bottom: 210px;
    left: 100px;
    height: 40px;
    transform: rotate(2deg);
}

.candle-3 {
    bottom: 215px;
    left: 140px;
    height: 45px;
}

.candle-4 {
    bottom: 210px;
    left: 180px;
    height: 40px;
    transform: rotate(-1deg);
}

.candle-5 {
    bottom: 210px;
    left: 220px;
    height: 35px;
    transform: rotate(3deg);
}

/* Enhanced flame with realistic fire effect */
.flame {
    position: absolute;
    top: -20px;
    left: 1px;
    width: 8px;
    height: 20px;
    background: url('/images/candle-flame.png') center center;
    background-size: cover;
    transform-origin: bottom center;
    animation: flicker 1s infinite alternate;
    filter: brightness(1.2);
    box-shadow: 0 0 20px 8px rgba(255, 204, 0, 0.6);
    transition: all 0.5s ease;
    z-index: 20;
}

.flame:before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 20px;
    height: 20px;
    transform: translate(-50%, -50%);
    background: radial-gradient(rgba(255, 255, 120, 0.8), transparent 70%);
    border-radius: 50%;
    filter: blur(5px);
    animation: glow 1.5s infinite alternate;
}

.flame.blown-out {
    height: 0;
    opacity: 0;
    box-shadow: none;
    transition: all 0.5s ease-out;
}

.flame.blown-out:before {
    opacity: 0;
}

/* Cake decorations */
.decoration {
    position: absolute;
    border-radius: 50%;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    z-index: 5;
    animation: decoration-pulse 2s infinite alternate;
}

.decoration-1 {
    width: 15px;
    height: 15px;
    bottom: 55px;
    left: 70px;
    background: linear-gradient(to bottom right, #ff5e5e, #ff8a8a);
    animation-delay: 0.2s;
}

.decoration-2 {
    width: 12px;
    height: 12px;
    bottom: 110px;
    left: 150px;
    background: linear-gradient(to bottom right, #5ebaff, #8fd0ff);
    animation-delay: 0.5s;
}

.decoration-3 {
    width: 18px;
    height: 18px;
    bottom: 40px;
    right: 60px;
    background: linear-gradient(to bottom right, #ffcc00, #ffe066);
    animation-delay: 0.8s;
}

/* Sprinkles on the cake */
.sprinkles {
    position: absolute;
    z-index: 6;
}

.sprinkles-1 {
    top: 65px;
    left: 30px;
    width: 140px;
    height: 30px;
    background-image: 
        radial-gradient(circle at 10% 30%, #ff5e5e 0%, #ff5e5e 2px, transparent 2px),
        radial-gradient(circle at 20% 60%, #5ebaff 0%, #5ebaff 2px, transparent 2px),
        radial-gradient(circle at 30% 20%, #ffcc00 0%, #ffcc00 2px, transparent 2px),
        radial-gradient(circle at 40% 70%, #ff5e5e 0%, #ff5e5e 2px, transparent 2px),
        radial-gradient(circle at 60% 40%, #5ebaff 0%, #5ebaff 2px, transparent 2px),
        radial-gradient(circle at 70% 60%, #ffcc00 0%, #ffcc00 2px, transparent 2px),
        radial-gradient(circle at 80% 20%, #ff5e5e 0%, #ff5e5e 2px, transparent 2px),
        radial-gradient(circle at 90% 50%, #5ebaff 0%, #5ebaff 2px, transparent 2px);
}

.sprinkles-2 {
    top: 135px;
    right: 30px;
    width: 120px;
    height: 30px;
    background-image: 
        radial-gradient(circle at 10% 40%, #ffcc00 0%, #ffcc00 2px, transparent 2px),
        radial-gradient(circle at 25% 20%, #ff5e5e 0%, #ff5e5e 2px, transparent 2px),
        radial-gradient(circle at 35% 50%, #5ebaff 0%, #5ebaff 2px, transparent 2px),
        radial-gradient(circle at 45% 30%, #ffcc00 0%, #ffcc00 2px, transparent 2px),
        radial-gradient(circle at 55% 60%, #ff5e5e 0%, #ff5e5e 2px, transparent 2px),
        radial-gradient(circle at 70% 40%, #5ebaff 0%, #5ebaff 2px, transparent 2px),
        radial-gradient(circle at 85% 70%, #ffcc00 0%, #ffcc00 2px, transparent 2px);
}

.sprinkles-3 {
    top: 25px;
    right: 40px;
    width: 100px;
    height: 30px;
    background-image: 
        radial-gradient(circle at 15% 30%, #5ebaff 0%, #5ebaff 2px, transparent 2px),
        radial-gradient(circle at 30% 50%, #ffcc00 0%, #ffcc00 2px, transparent 2px),
        radial-gradient(circle at 45% 20%, #ff5e5e 0%, #ff5e5e 2px, transparent 2px),
        radial-gradient(circle at 60% 70%, #5ebaff 0%, #5ebaff 2px, transparent 2px),
        radial-gradient(circle at 75% 40%, #ffcc00 0%, #ffcc00 2px, transparent 2px),
        radial-gradient(circle at 90% 60%, #ff5e5e 0%, #ff5e5e 2px, transparent 2px);
}

@keyframes decoration-pulse {
    0%, 100% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.1);
        box-shadow: 0 3px 7px rgba(0, 0, 0, 0.15);
    }
}

@keyframes flicker {
    0%, 100% {
        transform: scaleY(1) scaleX(1) rotate(0deg);
        filter: brightness(1);
    }
    25% {
        transform: scaleY(1.1) scaleX(0.9) rotate(1deg);
        filter: brightness(1.1);
    }
    50% {
        transform: scaleY(1.2) scaleX(0.8) rotate(-1deg);
        filter: brightness(1.2);
    }
    75% {
        transform: scaleY(1.1) scaleX(0.9) rotate(1deg);
        filter: brightness(1.1);
    }
}

@keyframes glow {
    0%, 100% {
        opacity: 0.8;
        transform: scale(1);
    }
    50% {
        opacity: 1;
        transform: scale(1.2);
    }
}

.text-glow {
    text-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
    animation: text-glow 2s infinite alternate;
}

@keyframes text-glow {
    0%, 100% {
        text-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
    }
    50% {
        text-shadow: 0 0 20px rgba(255, 255, 255, 1), 0 0 30px rgba(255, 255, 255, 0.5);
    }
}

/* Button animations */
.btn-animated {
    position: relative;
    overflow: hidden;
    transition: all 0.4s ease;
    z-index: 1;
}

.btn-animated:before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
        90deg,
        transparent,
        rgba(255, 255, 255, 0.2),
        transparent
    );
    transition: all 0.4s ease;
    z-index: -1;
}

.btn-animated:hover:before {
    left: 100%;
    transition: all 0.8s ease;
}

.btn-animated:hover {
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
    transform: translateY(-2px);
}

/* Fade-in animation for elements that appear after blowing candles */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-fadeInUp {
    animation: fadeInUp 1s ease forwards;
}

/* Animation for blowing candles */
@keyframes cake-blow {
    0% {
        transform: scale(1) translateY(0);
    }
    25% {
        transform: scale(1.02) translateY(-5px);
    }
    50% {
        transform: scale(0.98) translateY(2px);
    }
    75% {
        transform: scale(1.01) translateY(-2px);
    }
    100% {
        transform: scale(1) translateY(0);
    }
}
</style>