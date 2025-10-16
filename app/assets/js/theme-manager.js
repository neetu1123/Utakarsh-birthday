/**
 * Theme Manager for Birthday Website
 * Handles theme transitions, special effects, and synchronized animations
 */

export default {
  // Current active theme
  currentTheme: 'natureTheme',

  // Theme configuration
  themes: {
    natureTheme: {
      primary: '#2ecc71',
      secondary: '#27ae60',
      accent: '#f1c40f',
      bodyClass: 'theme-nature',
      soundEffect: 'https://assets.mixkit.co/sfx/preview/mixkit-quick-jump-arcade-game-239.mp3',
      colors: ['#2ecc71', '#27ae60', '#1abc9c', '#16a085', '#f1c40f']
    },
    romanticTheme: {
      primary: '#e84393',
      secondary: '#fd79a8',
      accent: '#ff6b81',
      bodyClass: 'theme-romantic',
      soundEffect: 'https://assets.mixkit.co/sfx/preview/mixkit-fairy-magic-sparkle-871.mp3',
      colors: ['#e84393', '#fd79a8', '#ff9ff3', '#f368e0', '#ff6b81']
    },
    memoryTheme: {
      primary: '#3498db',
      secondary: '#2980b9',
      accent: '#74b9ff',
      bodyClass: 'theme-memory',
      soundEffect: 'https://assets.mixkit.co/sfx/preview/mixkit-magical-coin-win-1936.mp3',
      colors: ['#3498db', '#2980b9', '#74b9ff', '#0984e3', '#dff9fb']
    },
    celebrationTheme: {
      primary: '#f39c12',
      secondary: '#f1c40f',
      accent: '#ffbe76',
      bodyClass: 'theme-celebration',
      soundEffect: 'https://assets.mixkit.co/sfx/preview/mixkit-game-success-alert-2039.mp3',
      colors: ['#f39c12', '#f1c40f', '#ffbe76', '#f0932b', '#fffa65']
    }
  },

  /**
   * Initialize theme manager
   */
  init() {
    // Load saved theme from localStorage
    const savedTheme = localStorage.getItem('preferredTheme');
    if (savedTheme && this.themes[savedTheme]) {
      this.setTheme(savedTheme, false);
    }

    // Set up scroll effects
    this.setupScrollEffects();
    
    // Set up floating decorations
    this.setupFloatingDecorations();
    
    // Add cursor effects
    this.setupCursorEffects();

    // Listen for theme change events
    document.addEventListener('theme-changed', (e) => {
      this.setTheme(e.detail.theme);
    });

    console.log('Theme manager initialized');
  },

  /**
   * Set active theme with transition effects
   * @param {string} themeName - Name of the theme to set
   * @param {boolean} animate - Whether to animate the transition
   */
  setTheme(themeName, animate = true) {
    if (!this.themes[themeName]) return;
    
    const theme = this.themes[themeName];
    const prevTheme = this.currentTheme;
    this.currentTheme = themeName;

    // Update root element data-theme
    const rootElement = document.querySelector('div[data-theme]');
    if (rootElement) {
      if (animate) {
        rootElement.classList.add('theme-transition');
      }
      rootElement.setAttribute('data-theme', themeName);
      
      // Remove transition class after animation
      if (animate) {
        setTimeout(() => {
          rootElement.classList.remove('theme-transition');
        }, 1000);
      }
    }

    // Update body class
    document.body.classList.remove(
      'theme-nature',
      'theme-romantic',
      'theme-memory',
      'theme-celebration'
    );
    document.body.classList.add(theme.bodyClass);

    // Update CSS variables
    document.documentElement.style.setProperty('--primary-rgb', this.hexToRgb(theme.primary));
    document.documentElement.style.setProperty('--secondary-rgb', this.hexToRgb(theme.secondary));
    document.documentElement.style.setProperty('--accent-rgb', this.hexToRgb(theme.accent));

    // Play theme sound if animating
    if (animate && theme.soundEffect) {
      this.playSound(theme.soundEffect, 0.2);
    }

    // Show theme change effects
    if (animate && prevTheme !== themeName) {
      this.showThemeChangeEffect();
    }

    // Save to localStorage
    localStorage.setItem('preferredTheme', themeName);
  },

  /**
   * Play a sound effect
   * @param {string} url - URL of the sound to play
   * @param {number} volume - Volume level (0.0 to 1.0)
   */
  playSound(url, volume = 0.5) {
    try {
      const audio = new Audio(url);
      audio.volume = volume;
      audio.play();
    } catch (e) {
      console.log('Sound effect failed to play:', e);
    }
  },

  /**
   * Show visual effect when theme changes
   */
  showThemeChangeEffect() {
    // Add a flash effect
    const flashOverlay = document.createElement('div');
    flashOverlay.style.position = 'fixed';
    flashOverlay.style.inset = '0';
    flashOverlay.style.backgroundColor = `rgba(255, 255, 255, 0.1)`;
    flashOverlay.style.zIndex = '9999';
    flashOverlay.style.pointerEvents = 'none';
    flashOverlay.style.transition = 'opacity 0.5s ease';
    
    document.body.appendChild(flashOverlay);
    
    // Fade out and remove
    setTimeout(() => {
      flashOverlay.style.opacity = '0';
      setTimeout(() => {
        document.body.removeChild(flashOverlay);
      }, 500);
    }, 100);
  },

  /**
   * Set up scroll-based animations and effects
   */
  setupScrollEffects() {
    const handleScroll = () => {
      // Reveal elements when they come into view
      const revealElements = document.querySelectorAll('.scroll-reveal:not(.active)');
      revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 100) {
          element.classList.add('active');
        }
      });
      
      // Apply header styling on scroll
      const header = document.querySelector('header');
      if (header) {
        if (window.scrollY > 50) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Run once on load
    setTimeout(handleScroll, 100);
  },
  
  /**
   * Set up decorative floating elements
   */
  setupFloatingDecorations() {
    // We could dynamically create decorative elements if needed
  },
  
  /**
   * Set up cursor effects
   */
  setupCursorEffects() {
    // Add sparkle effect to cursor
    const createSparkle = (e) => {
      if (Math.random() > 0.95) { // Only create sparkles occasionally
        const sparkle = document.createElement('div');
        sparkle.className = 'cursor-sparkle';
        sparkle.style.left = `${e.clientX}px`;
        sparkle.style.top = `${e.clientY}px`;
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
          document.body.removeChild(sparkle);
        }, 1000);
      }
    };
    
    document.addEventListener('mousemove', createSparkle);
  },
  
  /**
   * Convert hex color to RGB format
   * @param {string} hex - Hex color code
   * @returns {string} RGB values as comma-separated string
   */
  hexToRgb(hex) {
    // Remove # if present
    hex = hex.replace(/^#/, '');
    
    // Parse hex values
    const bigint = parseInt(hex, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    
    return `${r}, ${g}, ${b}`;
  }
};