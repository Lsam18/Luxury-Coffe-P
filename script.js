const revealElements = document.querySelectorAll('[data-reveal]');
const parallaxElements = document.querySelectorAll('[data-parallax]');
const scrollProgress = document.querySelector('.scroll-progress');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, index * 100);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
);

revealElements.forEach((el) => observer.observe(el));

const handleParallax = () => {
  const scrollTop = window.pageYOffset;

  parallaxElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.bottom < -100 || rect.top > window.innerHeight + 100) return;

    const speed = 0.08;
    const offset = rect.top + scrollTop;
    const rawDistance = (scrollTop - offset) * speed;
    const distance = Math.max(Math.min(rawDistance, 20), -20);
    el.style.transform = `translateY(${distance}px)`;
  });
};

const handleScrollProgress = () => {
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = window.pageYOffset;
  const progress = (scrolled / scrollHeight) * 100;
  scrollProgress.style.width = `${progress}%`;
};

handleParallax();
handleScrollProgress();

window.addEventListener('scroll', () => {
  requestAnimationFrame(() => {
    handleParallax();
    handleScrollProgress();
  });
}, { passive: true });

const reserveForm = document.querySelector('.reserve-form');

reserveForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const btn = event.target.querySelector('button');
  const originalText = btn.textContent;
  btn.textContent = 'Request sent ✓';
  btn.style.background = 'var(--accent)';
  
  setTimeout(() => {
    reserveForm.reset();
    btn.textContent = originalText;
    btn.style.background = '';
  }, 3000);
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
