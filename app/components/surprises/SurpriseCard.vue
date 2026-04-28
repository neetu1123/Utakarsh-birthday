<template>
    <div class="surprise-card-container">
        <div class="surprise-card" :class="{ 'open': isOpen }" @click="openCard">
            <div class="card-front">
                <div class="card-design">
                    <div class="envelope-top"></div>
                    <div class="envelope-left"></div>
                    <div class="envelope-right"></div>
                    <div class="envelope-bottom">
                        <div class="heart heart-1"></div>
                        <div class="heart heart-2"></div>
                        <div class="heart heart-3"></div>
                    </div>
                    <div class="card-message" v-if="!isOpen">
                        <span class="fancy-title text-2xl">Click to Open</span>
                        <span class="text-sm mt-2">A Birthday Surprise for utakarsh ji</span>
                    </div>
                </div>
            </div>
            <div class="card-inside">
                <div class="card-content">
                    <h2 class="fancy-title text-3xl mb-4">Happy Birthday utakarsh ji!</h2>
                    <p class="mb-3">On this special day, I wanted to take a moment to celebrate you!</p>
                    <p class="mb-3">Your intelligence, kindness, and the way you always make others happy is truly
                        remarkable.</p>
                    <p class="mb-3">Thank you for being such an amazing love. You make this world better just by being
                        in it.</p>
                    <p class="mb-5">Wishing you a wonderful year ahead filled with joy, success, and everything you
                        desire!</p>
                    <div class="text-right">
                        <p>With love,</p>
                        <p class="fancy-title text-xl">Your Best love</p>
                    </div>

                    <div class="falling-elements">
                        <div v-for="n in 20" :key="`element-${n}`" :class="`element element-${n}`"></div>
                    </div>

                    <div class="mt-6 text-center" v-if="isOpen">
                        <button class="btn btn-primary glass" @click.stop="triggerSurpriseAnimation">
                            <span class="flex items-center gap-2">
                                <span>🎁</span> Your Special Gift
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>

const isOpen = ref(false);
const props = defineProps({
    onSurpriseReveal: Function
});

function openCard() {
    if (!isOpen.value) {
        isOpen.value = true;

        // Play card open sound
        try {
            const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-paper-slide-1530.mp3');
            audio.volume = 0.4;
            audio.play();
        } catch (e) {
            console.log('Audio play failed', e);
        }
    }
}

function triggerSurpriseAnimation() {
    // Call the parent component's function to show the surprise
    if (props.onSurpriseReveal) {
        props.onSurpriseReveal();
    }

    // Play magical sound
    try {
        const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-magical-suspension-2216.mp3');
        audio.volume = 0.4;
        audio.play();
    } catch (e) {
        console.log('Audio play failed', e);
    }
}
</script>

<style scoped>
.surprise-card-container {
    width: 100%;
    max-width: 500px;
    margin: 0 auto;
    perspective: 1200px;
}

.surprise-card {
    position: relative;
    width: 100%;
    height: 380px;
    transform-style: preserve-3d;
    transition: transform 1s ease-in-out;
    cursor: pointer;
}

.surprise-card.open {
    transform: rotateY(180deg);
    cursor: default;
}

.card-front,
.card-inside {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    border-radius: 15px;
    overflow: hidden;
}

.card-front {
    background: linear-gradient(45deg, #ff9a9e, #fad0c4);
    display: flex;
    align-items: center;
    justify-content: center;
    transform-style: preserve-3d;
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
}

.card-inside {

    transform: rotateY(180deg);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
    padding: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* Card Design Elements */
.card-design {
    width: 100%;
    height: 100%;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
}

.envelope-top {
    position: absolute;
    top: 20%;
    width: 80%;
    height: 0;
    border-left: 40px solid transparent;
    border-right: 40px solid transparent;
    border-bottom: 40px solid #ff7b7b;
    transform-origin: top;
    animation: flapWave 3s ease-in-out infinite;
}

.envelope-left,
.envelope-right {
    position: absolute;
    bottom: 20%;
    width: 40%;
    height: 40%;
    background: #ff7b7b;
}

.envelope-left {
    left: 10%;
    clip-path: polygon(0 0, 100% 0, 50% 100%, 0 100%);
    animation: pulseLeft 3s ease-in-out infinite;
}

.envelope-right {
    right: 10%;
    clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 100%);
    animation: pulseRight 3s ease-in-out infinite;
}

.envelope-bottom {
    position: absolute;
    bottom: 20%;
    width: 80%;
    height: 40%;
    background: #ff9a9e;
    border-radius: 0 0 10px 10px;
}

.heart {
    position: absolute;
    width: 20px;
    height: 20px;
    background: #ff5e5e;
    transform: rotate(45deg);
}

.heart:before,
.heart:after {
    content: '';
    position: absolute;
    width: 20px;
    height: 20px;
    background: #ff5e5e;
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

.heart-1 {
    top: 20px;
    left: 30%;
    animation: float 4s ease-in-out infinite;
}

.heart-2 {
    top: 40px;
    right: 30%;
    animation: float 4.5s ease-in-out infinite;
}

.heart-3 {
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%) rotate(45deg);
    animation: float 3.5s ease-in-out infinite;
}

.card-message {
    position: relative;
    z-index: 10;
    text-align: center;
    color: white;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    animation: pulse 2s ease-in-out infinite;
}

.card-content {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: auto;
    padding: 10px;
    line-height: 1.6;
}

/* Falling Elements */
.falling-elements {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: -1;
}

.element {
    position: absolute;
    width: 10px;
    height: 10px;
    opacity: 0;
    animation: fall 3s linear infinite;
}

/* Individual elements with different properties */
.element-1 {
    left: 10%;
    animation-delay: 0.2s;
    background: #ff7b7b;
    border-radius: 50%;
}

.element-2 {
    left: 20%;
    animation-delay: 1.5s;
    background: #ffd3b6;
    clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
}

.element-3 {
    left: 30%;
    animation-delay: 0.7s;
    background: #a1eafb;
    clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
}

.element-4 {
    left: 40%;
    animation-delay: 2.1s;
    background: #ffef9f;
    clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
}

.element-5 {
    left: 50%;
    animation-delay: 1.3s;
    background: #ff7b7b;
    border-radius: 50%;
}

.element-6 {
    left: 60%;
    animation-delay: 0.5s;
    background: #ffd3b6;
    clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
}

.element-7 {
    left: 70%;
    animation-delay: 1.8s;
    background: #a1eafb;
    clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
}

.element-8 {
    left: 80%;
    animation-delay: 1.0s;
    background: #ffef9f;
    clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
}

.element-9 {
    left: 90%;
    animation-delay: 2.2s;
    background: #ff7b7b;
    border-radius: 50%;
}

.element-10 {
    left: 15%;
    animation-delay: 1.7s;
    background: #ffd3b6;
    clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
}

.element-11 {
    left: 25%;
    animation-delay: 0.9s;
    background: #a1eafb;
    clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
}

.element-12 {
    left: 35%;
    animation-delay: 2.5s;
    background: #ffef9f;
    clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
}

.element-13 {
    left: 45%;
    animation-delay: 0.3s;
    background: #ff7b7b;
    border-radius: 50%;
}

.element-14 {
    left: 55%;
    animation-delay: 1.4s;
    background: #ffd3b6;
    clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
}

.element-15 {
    left: 65%;
    animation-delay: 0.8s;
    background: #a1eafb;
    clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
}

.element-16 {
    left: 75%;
    animation-delay: 2.3s;
    background: #ffef9f;
    clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
}

.element-17 {
    left: 85%;
    animation-delay: 1.1s;
    background: #ff7b7b;
    border-radius: 50%;
}

.element-18 {
    left: 95%;
    animation-delay: 0.6s;
    background: #ffd3b6;
    clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
}

.element-19 {
    left: 5%;
    animation-delay: 1.9s;
    background: #a1eafb;
    clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
}

.element-20 {
    left: 48%;
    animation-delay: 2.7s;
    background: #ffef9f;
    clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
}

@keyframes fall {
    0% {
        opacity: 0;
        transform: translateY(-20px) rotate(0deg);
    }

    10% {
        opacity: 1;
    }

    90% {
        opacity: 1;
    }

    100% {
        opacity: 0;
        transform: translateY(400px) rotate(360deg);
    }
}

@keyframes flapWave {

    0%,
    100% {
        transform: rotateX(0deg);
    }

    50% {
        transform: rotateX(20deg);
    }
}

@keyframes pulseLeft {

    0%,
    100% {
        transform: skewY(0deg);
    }

    50% {
        transform: skewY(5deg);
    }
}

@keyframes pulseRight {

    0%,
    100% {
        transform: skewY(0deg);
    }

    50% {
        transform: skewY(-5deg);
    }
}

@keyframes float {

    0%,
    100% {
        transform: translateY(0) rotate(45deg);
    }

    50% {
        transform: translateY(-10px) rotate(45deg);
    }
}

@keyframes pulse {

    0%,
    100% {
        transform: scale(1);
    }

    50% {
        transform: scale(1.05);
    }
}
</style>