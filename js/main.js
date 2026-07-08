/* js/main.js */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initHeroParallax();
  initParticles();
  initStatsCounters();
  initRippleEffect();
  initTypingEffect();
  initScrollReveal();
  initCursorGlow();
  initPageTransitions();
});

/* Navbar Scroll Effect */
function initNavbar() {
  const header = document.querySelector('header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  // Trigger on load in case page is refreshed while scrolled
  handleScroll();
}

/* Mobile Menu Toggle */
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (!hamburger || !navMenu) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close menu when a link is clicked
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

/* Mouse Parallax Effect on Hero Section */
function initHeroParallax() {
  const hero = document.querySelector('.hero-section');
  const bgImg = document.querySelector('.hero-bg-image');
  const glassCard = document.querySelector('.hero-glass-card');

  if (!hero) return;

  hero.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const width = window.innerWidth;
    const height = window.innerHeight;

    // Calculate normalized movement (-0.5 to 0.5)
    const moveX = (clientX / width) - 0.5;
    const moveY = (clientY / height) - 0.5;

    if (bgImg) {
      // Parallax translation for background image
      bgImg.style.transform = `translate(${moveX * -40}px, ${moveY * -40}px) scale(1.05)`;
    }

    if (glassCard) {
      // Parallax tilt and translation for glass card
      const tiltX = moveY * 15; // Vertical mouse move tilts on X axis
      const tiltY = moveX * -15; // Horizontal mouse move tilts on Y axis
      glassCard.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translate(${moveX * 20}px, ${moveY * 20}px)`;
    }
  });

  // Reset transforms when mouse leaves hero
  hero.addEventListener('mouseleave', () => {
    if (bgImg) {
      bgImg.style.transform = 'translate(0px, 0px) scale(1.05)';
    }
    if (glassCard) {
      glassCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate(0px, 0px)';
    }
  });
}

/* Floating Particles (Floating books/stars look) */
function initParticles() {
  const container = document.querySelector('.hero-visual');
  if (!container) return;

  const particleCount = 15;
  const colors = ['rgba(65, 105, 225, 0.4)', 'rgba(135, 206, 235, 0.4)', 'rgba(155, 89, 182, 0.4)'];

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Random sizes, positions and delays
    const size = Math.random() * 8 + 4;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    particle.style.left = `${Math.random() * 85 + 5}%`;
    particle.style.top = `${Math.random() * 85 + 5}%`;
    particle.style.animationDelay = `${Math.random() * 8}s`;
    particle.style.animationDuration = `${Math.random() * 6 + 6}s`;

    container.appendChild(particle);
  }
}

/* Animated Counters on Scroll */
function initStatsCounters() {
  const statValues = document.querySelectorAll('.stat-value');
  if (statValues.length === 0) return;

  const startCounting = (counterElement) => {
    const target = parseInt(counterElement.getAttribute('data-target'), 10);
    const speed = 200; // lower is slower
    const increment = Math.ceil(target / speed);
    let count = 0;

    const updateCount = () => {
      count += increment;
      if (count < target) {
        counterElement.innerText = count + '+';
        setTimeout(updateCount, 1);
      } else {
        counterElement.innerText = target + '+';
      }
    };
    updateCount();
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startCounting(entry.target);
        observer.unobserve(entry.target); // Trigger once
      }
    });
  }, { threshold: 0.5 });

  statValues.forEach(val => observer.observe(val));
}

/* Premium Button Ripple Effect */
function initRippleEffect() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn, .sidebar button, .logout-btn, button[type="submit"], .cards .card, .auth-btn');
    if (!btn) return;

    // Create ripple element
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');

    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    btn.appendChild(ripple);

    // Remove ripple after animation completes
    ripple.addEventListener('animationend', () => {
      ripple.remove();
    });
  });
}

/* Subtitle/Heading Typing Effect */
function initTypingEffect() {
  const textElement = document.querySelector('.typing-text');
  if (!textElement) return;

  const words = JSON.parse(textElement.getAttribute('data-words') || '[]');
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const type = () => {
    const currentWord = words[wordIndex];
    if (isDeleting) {
      textElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      textElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 75 : 150;

    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 1500; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typeSpeed);
  };

  if (words.length > 0) {
    type();
  }
}

/* Scroll Reveal using IntersectionObserver */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if (revealElements.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add animation class based on data attribute or default to slideUp
        const animation = entry.target.getAttribute('data-animation') || 'animate-slide-up';
        entry.target.classList.add(animation);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => observer.observe(el));
}

/* Premium Cursor Glow Effect */
function initCursorGlow() {
  if (window.matchMedia('(max-width: 768px)').matches) return;

  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.transform = `translate(${e.clientX - 150}px, ${e.clientY - 150}px)`;
  });
}

/* Elegant Page Transitions */
function initPageTransitions() {
  document.body.classList.add('page-loaded');

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href || href === '#' || href.startsWith('javascript:') || href.startsWith('mailto:') || href.startsWith('tel:')) return;

    if (link.hostname !== window.location.hostname) return;

    // Skip logout link so it executes standard handler
    if (link.classList.contains('logout-btn') || link.onclick) return;

    e.preventDefault();
    document.body.classList.remove('page-loaded');
    document.body.classList.add('page-exiting');

    setTimeout(() => {
      window.location.href = href;
    }, 350);
  });
}
