// ===================== PRELOADER SEQUENCE =====================
const preloader = document.getElementById('preloader');
const runIntro = () => {
  // open the gold curtain after the wordmark animation has played
  setTimeout(() => preloader.classList.add('open'), 1900);
  // fully remove the preloader
  setTimeout(() => {
    preloader.classList.add('done');
    document.body.style.overflow = '';
  }, 2500);
};
document.body.style.overflow = 'hidden';
window.addEventListener('load', runIntro);
// safety net in case 'load' is slow (e.g. hotlinked images)
setTimeout(runIntro, 2600);

// ===================== NAVBAR =====================
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
  document.getElementById('toTop').classList.toggle('show', window.scrollY > 600);
});

navToggle.addEventListener('click', () => nav.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// ===================== BACK TO TOP =====================
document.getElementById('toTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===================== SCROLL REVEAL =====================
const revealEls = document.querySelectorAll('.reveal-up');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => io.observe(el));

// ===================== ANIMATED COUNTERS =====================
const counters = document.querySelectorAll('.stat-num');
const animateCount = (el) => {
  if (el.dataset.plain) return; // static values like "Est. 2016" label already shown
  const target = parseFloat(el.dataset.count);
  const isDecimal = el.dataset.decimal === 'true';
  const duration = 1400;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = target * eased;
    el.textContent = isDecimal ? value.toFixed(1) : Math.round(value);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = isDecimal ? target.toFixed(1) : target;
  };
  requestAnimationFrame(step);
};
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      counterIO.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(el => counterIO.observe(el));
