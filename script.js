// =========================================================
// the Venkatesh — Portfolio interactions
// =========================================================

document.getElementById('year').textContent = new Date().getFullYear();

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

const typedEl = document.getElementById('typedLine');
const lines = [
  'initializing profile...',
  'access granted: venkatesh kumar',
  'role: cloud security and m365 automation consultant'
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

function handleImageFallback(imgId, fallbackId){
  const img = document.getElementById(imgId);
  const fallback = document.getElementById(fallbackId);
  if (!img || !fallback) return;
  img.addEventListener('error', () => {
    img.style.display = 'none';
    fallback.style.display = 'flex';
  });
}
handleImageFallback('portraitImg', 'portraitFallback');

// ===== Rotating half-globe =====
(function () {
  const canvas = document.getElementById('globe');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const land = [
    [-168,-52,15,72],[-82,-34,-56,12],[-18,50,-35,37],[-10,60,36,72],
    [60,150,5,70],[68,90,6,30],[112,154,-40,-10],[95,125,-9,22]
  ];
  const isLand = (lon, lat) => land.some(b => lon>=b[0] && lon<=b[1] && lat>=b[2] && lat<=b[3]);

  const dots = [];
  for (let lat = -80; lat <= 80; lat += 4) {
    const step = 4 / Math.max(Math.cos(lat * Math.PI / 180), 0.15);
    for (let lon = -180; lon < 180; lon += step) {
      dots.push({ lon: lon * Math.PI / 180, lat: lat * Math.PI / 180, land: isLand(lon, lat) });
    }
  }

  let rot = 0;
  let velocity = 0.004;
  const autoSpeed = 0.004;
  let dragging = false, lastX = 0;
  let w = 0, h = 0, r = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    r = Math.min(w / 2, h) * 0.98;
  }
  window.addEventListener('resize', resize);
  resize();

  canvas.addEventListener('pointerdown', e => {
    dragging = true; lastX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    velocity = dx * 0.006;
    rot += velocity;
  });
  const release = () => { dragging = false; };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);

  function frame() {
    if (!dragging) {
      velocity += (autoSpeed - velocity) * 0.03;
      if (!reduce) rot += velocity;
    }
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h;

    const g = ctx.createRadialGradient(cx, cy, r * 0.85, cx, cy, r * 1.05);
    g.addColorStop(0, 'rgba(255,31,61,0)');
    g.addColorStop(1, 'rgba(255,31,61,0.25)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, r * 1.05, Math.PI, 0); ctx.fill();

    ctx.strokeStyle = 'rgba(255,31,61,0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, 0); ctx.stroke();

    for (const d of dots) {
      const lon = d.lon + rot;
      const x = Math.cos(d.lat) * Math.sin(lon);
      const y = Math.sin(d.lat);
      const z = Math.cos(d.lat) * Math.cos(lon);
      if (z < 0 || y < 0) continue;
      const px = cx + x * r;
      const py = cy - y * r;
      const size = d.land ? 1.9 : 1.1;
      ctx.fillStyle = d.land
        ? `rgba(255,31,61,${0.35 + z * 0.65})`
        : `rgba(242,242,238,${0.08 + z * 0.22})`;
      ctx.fillRect(px - size / 2, py - size / 2, size, size);
    }
    requestAnimationFrame(frame);
  }
  frame();
})();
