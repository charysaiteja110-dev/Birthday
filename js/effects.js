/**
 * Visual Micro-Interactions & Ambient Particles
 * - Twinkling starfields
 * - Floating fireflies & flower petals
 * - Desktop cursor sparkle trail
 * - Click floating hearts
 * - Storybook confetti helper
 */

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function createStarfield(containerId, count = 55) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const star = document.createElement('span');
    star.className = 'twinkle-star';
    const size = (Math.random() * 2.4 + 1.2).toFixed(1);
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 78}%`;
    star.style.setProperty('--dur', `${(Math.random() * 3 + 2).toFixed(1)}s`);
    star.style.setProperty('--delay', `${(Math.random() * 3).toFixed(1)}s`);
    frag.appendChild(star);
  }
  container.appendChild(frag);
}

export function initAmbientParticles() {
  if (prefersReducedMotion()) return;
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = Array.from({ length: 28 }, (_, i) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.5 + 1.4,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.65) * 0.35,
    isPetal: i % 3 === 0,
    phase: Math.random() * Math.PI * 2,
  }));

  function tick() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.phase += 0.02;
      p.x += p.vx + Math.sin(p.phase) * 0.25;
      p.y += p.vy;

      if (p.y < -12) p.y = height + 12;
      if (p.y > height + 12) p.y = -12;
      if (p.x < -12) p.x = width + 12;
      if (p.x > width + 12) p.x = -12;

      ctx.save();
      if (p.isPetal) {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.phase);
        ctx.fillStyle = 'rgba(247, 214, 224, 0.55)';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 2.1, p.r * 1.1, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const alpha = 0.35 + 0.45 * Math.sin(p.phase * 1.5);
        ctx.fillStyle = `rgba(245, 201, 107, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    requestAnimationFrame(tick);
  }
  tick();
}

export function initCursorSparkles() {
  if (prefersReducedMotion() || window.matchMedia('(pointer: coarse)').matches) return;
  const canvas = document.getElementById('sparkle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const sparkles = [];
  let lastSpawn = 0;

  window.addEventListener('mousemove', (e) => {
    const now = performance.now();
    if (now - lastSpawn < 32) return;
    lastSpawn = now;
    sparkles.push({
      x: e.clientX,
      y: e.clientY,
      vx: (Math.random() - 0.5) * 0.9,
      vy: (Math.random() - 0.8) * 0.9,
      life: 1,
      size: Math.random() * 2.5 + 1.5,
    });
  });

  function render() {
    ctx.clearRect(0, 0, width, height);
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.x += s.vx;
      s.y += s.vy;
      s.life -= 0.03;
      if (s.life <= 0) {
        sparkles.splice(i, 1);
        continue;
      }
      ctx.fillStyle = `rgba(245, 201, 107, ${s.life.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(render);
  }
  render();
}

export function initClickHearts() {
  if (prefersReducedMotion()) return;
  const symbols = ['♥', '✦', '❀'];

  document.addEventListener('click', (e) => {
    // Skip when clicking audio controls
    if (e.target.closest('.audio-controls')) return;
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${e.clientX}px`;
    heart.style.top = `${e.clientY}px`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1150);
  });
}

export function burstStoryConfetti(options = {}) {
  if (typeof window.confetti !== 'function' || prefersReducedMotion()) return;
  window.confetti({
    particleCount: options.particleCount ?? 75,
    spread: options.spread ?? 75,
    origin: options.origin ?? { y: 0.65 },
    colors: ['#f7d6e0', '#f5c96b', '#fad4c0', '#d8c8e8', '#c98a9e'],
    disableForReducedMotion: true,
  });
}

