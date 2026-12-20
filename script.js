// =========================================================
// the Venkatesh — Portfolio interactions
// =========================================================

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Terminal typing effect in hero
const typedEl = document.getElementById('typedLine');
const lines = [
  'initializing profile...',
  'access granted: venkatesh kumar',
  'role: security engineer / SOC & EDR specialist'
];
let lineIndex = 0, charIndex = 0;

function typeLoop(){
  if (!typedEl) return;
  const current = lines[lineIndex];
  if (charIndex <= current.length){
    typedEl.textContent = current.slice(0, charIndex);
    charIndex++;
    setTimeout(typeLoop, 45);
  } else {
    setTimeout(() => {
      charIndex = 0;
      lineIndex = (lineIndex + 1) % lines.length;
      typeLoop();
    }, 1600);
  }
}
typeLoop();

// Graceful fallback if banner/portrait images are missing
function handleImageFallback(imgId, fallbackId){
  const img = document.getElementById(imgId);
  const fallback = document.getElementById(fallbackId);
  if (!img || !fallback) return;
  img.addEventListener('error', () => {
    img.style.display = 'none';
    fallback.style.display = 'flex';
  });
}
handleImageFallback('heroImg', 'heroFallback');
handleImageFallback('portraitImg', 'portraitFallback');


// Scroll-linked background parallax. Uses one rAF update per frame and
// respects reduced-motion preferences; no external animation library needed.
(() => {
  const atmosphere = document.querySelector('.scroll-atmosphere');
  if (!atmosphere) return;

  const orbOne = atmosphere.querySelector('.atmosphere-orb-one');
  const orbTwo = atmosphere.querySelector('.atmosphere-orb-two');
  const grid = atmosphere.querySelector('.atmosphere-grid');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let ticking = false;

  function paintScrollAtmosphere() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (!reduceMotion.matches) {
      if (orbOne) orbOne.style.setProperty('--orb-shift', `${scrollY * -0.12}px`);
      if (orbTwo) orbTwo.style.setProperty('--orb-shift', `${scrollY * -0.22}px`);
      if (grid) grid.style.setProperty('--grid-shift', `${scrollY * -0.035}px`);
    } else {
      [orbOne, orbTwo].forEach(orb => orb && orb.style.setProperty('--orb-shift', '0px'));
      if (grid) grid.style.setProperty('--grid-shift', '0px');
    }
    ticking = false;
  }

  function requestPaint() {
    if (!ticking) {
      window.requestAnimationFrame(paintScrollAtmosphere);
      ticking = true;
    }
  }

  window.addEventListener('scroll', requestPaint, { passive: true });
  window.addEventListener('resize', requestPaint, { passive: true });
  if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', requestPaint);
  paintScrollAtmosphere();
})();
