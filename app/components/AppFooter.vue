<template>
    <footer class="footer p-10 bg-neutral text-neutral-content relative overflow-hidden">
        <!-- Background pattern -->
        <div class="absolute inset-0 opacity-5 pointer-events-none">
            <div class="w-full h-full bg-repeat"
                style="background-image: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSIjZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0yNSA1MGMyLjIxIDAgNC0xLjc5IDQtNHMtMS43OS00LTQtNC00IDEuNzktNCA0IDEuNzkgNCA0IDR6bTAgLTQyYzIuMjEgMCA0LTEuNzkgNC00cy0xLjc5LTQtNC00LTQgMS43OS00IDQgMS43OSA0IDQgNHptMjEgMjFjMi4yMSAwIDQtMS43OSA0LTRzLTEuNzktNC00LTQtNCAxLjc5LTQgNCAxLjc5IDQgNCA0em0tNDIgMGMyLjIxIDAgNC0xLjc5IDQtNHMtMS43OS00LTQtNC00IDEuNzktNCA0IDEuNzkgNCA0IDR6bTI1LTI1YzIuMjEgMCA0LTEuNzkgNC00cy0xLjc5LTQtNC00LTQgMS43OS00IDQgMS43OSA0IDQgNHptLTI1IDI1YzIuMjEgMCA0LTEuNzkgNC00cy0xLjc5LTQtNC00LTQgMS43OS00IDQgMS43OSA0IDQgNHptMjUgMjVjMi4yMSAwIDQtMS43OSA0LTRzLTEuNzktNC00LTQtNCAxLjc5LTQgNCAxLjc5IDQgNCA0em0tMjUtMjVjMi4yMSAwIDQtMS43OSA0LTRzLTEuNzktNC00LTQtNCAxLjc5LTQgNCAxLjc5IDQgNCA0em0wIDI1YzIuMjEgMCA0LTEuNzkgNC00cy0xLjc5LTQtNC00LTQgMS43OS00IDQgMS43OSA0IDQgNHoiLz48L2c+PC9zdmc+');">
            </div>
        </div>

        <div class="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
            <!-- Theme Selection -->
            <div class="flex flex-col">
                <span class="footer-title opacity-90 mb-5 fancy-title text-2xl">Choose Theme</span>
                <div class="flex flex-wrap gap-3 mb-4">
                    <button @click="changeTheme('natureTheme')"
                        class="theme-btn glass-card px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2"
                        :class="{ 'border-2 border-primary': currentTheme === 'natureTheme' }">
                        <span class="nature-theme-icon theme-icon"></span>
                        <span>Nature</span>
                    </button>
                    <button @click="changeTheme('romanticTheme')"
                        class="theme-btn glass-card px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2"
                        :class="{ 'border-2 border-primary': currentTheme === 'romanticTheme' }">
                        <span class="romantic-theme-icon theme-icon"></span>
                        <span>Romantic</span>
                    </button>
                    <button @click="changeTheme('memoryTheme')"
                        class="theme-btn glass-card px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2"
                        :class="{ 'border-2 border-primary': currentTheme === 'memoryTheme' }">
                        <span class="memory-theme-icon theme-icon"></span>
                        <span>Memory</span>
                    </button>
                    <button @click="changeTheme('celebrationTheme')"
                        class="theme-btn glass-card px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2"
                        :class="{ 'border-2 border-primary': currentTheme === 'celebrationTheme' }">
                        <span class="celebration-theme-icon theme-icon"></span>
                        <span>Celebration</span>
                    </button>
                </div>
            </div>

            <!-- Navigation -->
            <div class="flex flex-col">
                <span class="footer-title opacity-90 mb-5 fancy-title text-2xl">Quick Links</span>
                <div class="flex flex-col gap-2">
                    <a href="#home" class="footer-link">Home</a>
                    <a href="#about" class="footer-link">About utakarsh ji</a>
                    <a href="#wishes" class="footer-link">Birthday Wishes</a>
                    <a href="#gallery" class="footer-link">Gallery</a>
                    <a href="#gift" class="footer-link">Special Gift</a>
                </div>
            </div>

            <!-- Birthday Countdown -->
            <div class="flex flex-col">
                <span class="footer-title opacity-90 mb-5 fancy-title text-2xl">Today is the Day!</span>
                <div class="flex flex-col gap-2 items-center">
                    <div class="bg-base-300 bg-opacity-30 p-4 rounded-lg glass-card-dark">
                        <div class="text-center">
                            <span class="text-4xl font-bold fancy-title text-glow">Happy Birthday!</span>
                            <div class="mt-3">
                                <button class="btn btn-primary btn-animated" @click="triggerLetterSurprise">
                                    Special Surprise
                                </button>
                            </div>
                        </div>
                    </div>
                    <div class="mt-4 text-center">
                        <div class="flex items-center justify-center gap-2 mt-2">
                            <span>Made with</span>
                            <span class="heartbeat text-xl">❤️</span>
                            <span>for utakarsh ji</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="absolute bottom-2 w-full text-center text-xs opacity-50">
            <p>© 2025 • A special gift for utakarsh ji's Birthday</p>
        </div>
    </footer>
</template>

<script setup>

// Get the currentTheme from the parent component
const currentTheme = inject('currentTheme');

function changeTheme(theme) {
    currentTheme.value = theme;

    const rootElement = document.querySelector('div[data-theme]');
    if (rootElement) {
        // Add transition class
        rootElement.classList.add('theme-transition');
        rootElement.setAttribute('data-theme', theme);

        // Remove transition class after animation completes
        setTimeout(() => {
            rootElement.classList.remove('theme-transition');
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

    if (theme === 'natureTheme') {
        document.body.classList.add('theme-nature');
    } else if (theme === 'romanticTheme') {
        document.body.classList.add('theme-romantic');
    } else if (theme === 'memoryTheme') {
        document.body.classList.add('theme-memory');
    } else if (theme === 'celebrationTheme') {
        document.body.classList.add('theme-celebration');
    }
}

// Trigger the letter surprise
function triggerLetterSurprise() {
    // Create a custom event to show the letter
    const event = new CustomEvent('showLetterSurprise');
    window.dispatchEvent(event);

    // Play sound effect
    try {
        const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-magical-thing-appears-2353.mp3');
        audio.volume = 0.4;
        audio.play();
    } catch (e) {
        console.log('Audio play failed', e);
    }
}
</script>

<style scoped>
.theme-btn {
    transition: all 0.3s ease;
}

.theme-btn:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

@keyframes heartbeat {
    0% {
        transform: scale(1);
    }

    25% {
        transform: scale(1.1);
    }

    40% {
        transform: scale(1);
    }

    60% {
        transform: scale(1.1);
    }

    100% {
        transform: scale(1);
    }
}

.heartbeat {
    animation: heartbeat 1.5s infinite;
    display: inline-block;
}

.footer-link {
    transition: all 0.3s ease;
    position: relative;
}

.footer-link:after {
    content: '';
    position: absolute;
    width: 0;
    height: 2px;
    bottom: -2px;
    left: 0;
    background-color: currentColor;
    transition: width 0.3s ease;
}

.footer-link:hover:after {
    width: 100%;
}
</style>