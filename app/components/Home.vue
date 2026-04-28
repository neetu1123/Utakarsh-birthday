<template>
    <div class="birthday-page">
        <!-- Hero Section -->
        <section id="home" class="min-h-screen flex items-center justify-center relative py-20 px-4">
            <div class="container mx-auto text-center">
                <h1 class="text-6xl md:text-7xl font-bold mb-6 font-cursive animate-fade-in">
                    <span class="text-primary">Happy Birthday</span>
                    <span class="block mt-2">utakarsh ji!</span>
                </h1>
                <p class="text-xl md:text-2xl mb-8 max-w-2xl mx-auto animate-slide-up">
                    Celebrating the amazing person you are and all the joy you bring to our lives!
                </p>

                <!-- Birthday Countdown -->
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-xl mx-auto mb-10">
                    <div class="countdown-box bg-base-200 rounded-xl p-4 shadow-lg border border-base-300 animate-fade-in"
                        style="animation-delay: 0.2s">
                        <div class="text-3xl md:text-4xl font-bold" ref="daysEl">00</div>
                        <div class="text-xs md:text-sm mt-1 opacity-70">DAYS</div>
                    </div>
                    <div class="countdown-box bg-base-200 rounded-xl p-4 shadow-lg border border-base-300 animate-fade-in"
                        style="animation-delay: 0.4s">
                        <div class="text-3xl md:text-4xl font-bold" ref="hoursEl">00</div>
                        <div class="text-xs md:text-sm mt-1 opacity-70">HOURS</div>
                    </div>
                    <div class="countdown-box bg-base-200 rounded-xl p-4 shadow-lg border border-base-300 animate-fade-in"
                        style="animation-delay: 0.6s">
                        <div class="text-3xl md:text-4xl font-bold" ref="minutesEl">00</div>
                        <div class="text-xs md:text-sm mt-1 opacity-70">MINUTES</div>
                    </div>
                    <div class="countdown-box bg-base-200 rounded-xl p-4 shadow-lg border border-base-300 animate-fade-in"
                        style="animation-delay: 0.8s">
                        <div class="text-3xl md:text-4xl font-bold" ref="secondsEl">00</div>
                        <div class="text-xs md:text-sm mt-1 opacity-70">SECONDS</div>
                    </div>
                </div>

                <div class="flex flex-wrap gap-4 justify-center">
                    <a href="#about" class="btn btn-primary animate-bounce-slow">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        About utakarsh ji
                    </a>
                    <a href="#wishes" class="btn btn-outline animate-bounce-slow" style="animation-delay: 0.2s">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        Birthday Wishes
                    </a>
                </div>
            </div>

            <!-- Background Elements -->
            <div class="absolute inset-0 overflow-hidden opacity-10 pointer-events-none z-0">
                <div class="absolute top-1/4 left-1/4 animate-float">
                    <svg xmlns="http://www.w3.org/2000/svg" width="150" height="150" viewBox="0 0 24 24"
                        fill="currentColor" stroke="none">
                        <path
                            d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z">
                        </path>
                    </svg>
                </div>
                <div class="absolute bottom-1/4 right-1/4 animate-pulse-slow">
                    <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 24 24"
                        fill="currentColor" stroke="none">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                </div>
            </div>
        </section>
    </div>

    <section>
        <BirthdayCake />
        <SurpriseCard />
    </section>
</template>

<script setup>
import BirthdayCake from './surprises/BirthdayCake.vue';
import SurpriseCard from './surprises/SurpriseCard.vue';


// Inject theme from parent
const currentTheme = inject('currentTheme', ref('natureTheme'));

// Countdown refs
const daysEl = ref(null);
const hoursEl = ref(null);
const minutesEl = ref(null);
const secondsEl = ref(null);

// Countdown functionality
const birthdayDate = new Date('October 16, 2025');
let countdownInterval;

function updateCountdown() {
    const currentDate = new Date();
    const diff = birthdayDate - currentDate;

    if (diff <= 0) {
        if (countdownInterval) clearInterval(countdownInterval);

        if (daysEl.value) daysEl.value.textContent = '00';
        if (hoursEl.value) hoursEl.value.textContent = '00';
        if (minutesEl.value) minutesEl.value.textContent = '00';
        if (secondsEl.value) secondsEl.value.textContent = '00';
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    if (daysEl.value) daysEl.value.textContent = days.toString().padStart(2, '0');
    if (hoursEl.value) hoursEl.value.textContent = hours.toString().padStart(2, '0');
    if (minutesEl.value) minutesEl.value.textContent = minutes.toString().padStart(2, '0');
    if (secondsEl.value) secondsEl.value.textContent = seconds.toString().padStart(2, '0');
}

onMounted(() => {
    // Initialize countdown
    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
});

// Clean up on component unmount
onUnmounted(() => {
    if (countdownInterval) clearInterval(countdownInterval);
});
</script>

<style scoped>
/* Animations for the home component */
@keyframes float {

    0%,
    100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-20px);
    }
}

@keyframes bounce-slow {

    0%,
    100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-10px);
    }
}

@keyframes pulse-slow {

    0%,
    100% {
        transform: scale(1);
    }

    50% {
        transform: scale(1.05);
    }
}

@keyframes fade-in {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes slide-up {
    from {
        opacity: 0;
        transform: translateY(40px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Apply animations */
.animate-float {
    animation: float 6s ease-in-out infinite;
}

.animate-bounce-slow {
    animation: bounce-slow 4s ease-in-out infinite;
}

.animate-pulse-slow {
    animation: pulse-slow 3s ease-in-out infinite;
}

.animate-fade-in {
    animation: fade-in 1s ease-out forwards;
}

.animate-slide-up {
    animation: slide-up 1s ease-out forwards;
}

/* Countdown boxes with theme-based glow */
.countdown-box {
    position: relative;
    overflow: hidden;
    transition: all 0.3s ease;
}

.countdown-box::after {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(var(--p), 0.3) 0%, transparent 70%);
    opacity: 0;
    transition: opacity 0.3s ease;
}

.countdown-box:hover::after {
    opacity: 1;
}
</style>