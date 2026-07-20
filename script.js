/*
  The German Circle
  Premium landing page interactions
*/

const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav__toggle');
const navMenu = document.querySelector('.nav__menu');
const backToTop = document.querySelector('.back-to-top');
const revealItems = document.querySelectorAll('.reveal');
const counters = document.querySelectorAll('.stats__value');
const cursorGlow = document.querySelector('.cursor-glow');
const heroVisual = document.querySelector('.hero__visual');
const typingTarget = document.getElementById('typing-effect');

const typingWords = ['Study Abroad', 'Work Abroad', 'Grow Confidently', 'Unlock Opportunities'];
let typingIndex = 0;
let charIndex = 0;
let isDeleting = false;

function handleHeaderScroll() {
  if (window.scrollY > 20) {
    header.classList.add('is-scrolled');
  } else {
    header.classList.remove('is-scrolled');
  }

  if (window.scrollY > 600) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}

function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14,
      rootMargin: '0px 0px -80px 0px'
    }
  );

  revealItems.forEach((item) => observer.observe(item));
}

function animateCounters() {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const element = entry.target;
        const target = Number(element.dataset.target);
        const suffix = element.dataset.suffix || '';
        const duration = 1400;
        const startTime = performance.now();

        const tick = (currentTime) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const value = Math.floor(progress * target);
          element.textContent = `${value}${suffix}`;

          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            element.textContent = `${target}${suffix}`;
          }
        };

        requestAnimationFrame(tick);
        counterObserver.unobserve(element);
      });
    },
    { threshold: 0.7 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));
}

function typeLoop() {
  const currentWord = typingWords[typingIndex];
  if (!typingTarget) return;

  typingTarget.textContent = currentWord.slice(0, charIndex);

  if (!isDeleting && charIndex < currentWord.length) {
    charIndex += 1;
  } else if (isDeleting && charIndex > 0) {
    charIndex -= 1;
  } else if (!isDeleting) {
    isDeleting = true;
    setTimeout(typeLoop, 900);
    return;
  } else {
    isDeleting = false;
    typingIndex = (typingIndex + 1) % typingWords.length;
  }

  const speed = isDeleting ? 60 : 110;
  setTimeout(typeLoop, speed);
}

function initAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqItems.forEach((other) => {
          if (other !== item) other.open = false;
        });
      }
    });
  });
}

function initTestimonials() {
  const cards = Array.from(document.querySelectorAll('.testimonial-card'));
  const dotsContainer = document.querySelector('.slider-dots');
  const buttons = document.querySelectorAll('.slider-btn');
  let currentIndex = 0;

  if (!cards.length) return;

  function render(index) {
    cards.forEach((card, cardIndex) => {
      card.classList.toggle('active', cardIndex === index);
    });
    const dots = dotsContainer.querySelectorAll('.slider-dot');
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle('active', dotIndex === index);
    });
  }

  cards.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = 'slider-dot';
    dot.setAttribute('aria-label', `Show testimonial ${index + 1}`);
    dot.addEventListener('click', () => {
      currentIndex = index;
      render(currentIndex);
    });
    dotsContainer.appendChild(dot);
  });

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const direction = button.dataset.direction;
      currentIndex = direction === 'next' ? (currentIndex + 1) % cards.length : (currentIndex - 1 + cards.length) % cards.length;
      render(currentIndex);
    });
  });

  render(0);
  setInterval(() => {
    currentIndex = (currentIndex + 1) % cards.length;
    render(currentIndex);
  }, 6000);
}

function initParallax() {
  if (window.matchMedia('(max-width: 768px)').matches) return;

  window.addEventListener('mousemove', (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;

    if (heroVisual) {
      heroVisual.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
  });

  window.addEventListener('mouseleave', () => {
    if (heroVisual) heroVisual.style.transform = '';
  });
}

function initCursorGlow() {
  if (window.matchMedia('(max-width: 768px)').matches) return;

  window.addEventListener('mousemove', (event) => {
    cursorGlow.style.opacity = '1';
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });

  window.addEventListener('mouseleave', () => {
    cursorGlow.style.opacity = '0';
  });
}

function initMagneticButtons() {
  if (window.matchMedia('(max-width: 768px)').matches) return;

  document.querySelectorAll('.btn--magnetic').forEach((button) => {
    button.addEventListener('mousemove', (event) => {
      const rect = button.getBoundingClientRect();
      const offsetX = event.clientX - rect.left;
      const offsetY = event.clientY - rect.top;
      const xPercent = (offsetX / rect.width - 0.5) * 8;
      const yPercent = (offsetY / rect.height - 0.5) * 8;
      button.style.transform = `translate(${xPercent}px, ${yPercent}px)`;
    });

    button.addEventListener('mouseleave', () => {
      button.style.transform = '';
    });
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      navMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initNavToggle() {
  if (!navToggle || !navMenu) return;

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

function initBackToTop() {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

window.addEventListener('scroll', handleHeaderScroll, { passive: true });
window.addEventListener('load', () => {
  handleHeaderScroll();
  initReveal();
  animateCounters();
  initAccordion();
  initTestimonials();
  initParallax();
  initCursorGlow();
  initMagneticButtons();
  initSmoothScroll();
  initNavToggle();
  initBackToTop();
  typeLoop();
});
