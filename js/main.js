/**
 * Main Storybook Entry Point
 * Coordinates loading screen, GSAP ScrollTrigger storytelling,
 * progress stars, audio controls, and chapter interactions.
 */

import { STORY_CONFIG } from './story-config.js';
import { StorybookAudio } from './audio.js';
import {
  createStarfield,
  initAmbientParticles,
  initCursorSparkles,
  initClickHearts,
  burstStoryConfetti,
} from './effects.js';
import {
  hydrateStoryContent,
  initLetterInteraction,
  initCakeInteraction,
  initFinalPageInteraction,
} from './chapters.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Hydrate all customizable text, memories, letter, and notes
  hydrateStoryContent(STORY_CONFIG);

  // 2. Build starfields & ambient visual effects
  createStarfield('ch1-stars', 65);
  createStarfield('ch7-stars', 45);
  initAmbientParticles();
  initCursorSparkles();
  initClickHearts();

  // 3. Initialize Audio & Interactive Chapters
  const audio = new StorybookAudio(STORY_CONFIG.music);
  initAudioControls(audio);
  initLetterInteraction(STORY_CONFIG, audio);
  initCakeInteraction(audio);
  initFinalPageInteraction(audio);

  // 4. "Open Your Surprise" Hero Button
  const openBtn = document.getElementById('open-surprise-btn');
  const chapter2 = document.getElementById('chapter-2');
  if (openBtn && chapter2) {
    openBtn.addEventListener('click', () => {
      audio.startMusic();
      updateMusicUI(true);
      audio.playSparkleChime();
      burstStoryConfetti({ particleCount: 70, spread: 70, origin: { y: 0.65 } });
      chapter2.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // 5. Scroll Progress Stars & GSAP ScrollTrigger
  initScrollProgress();
  initGsapAnimations();

  // 6. Dismiss Storybook Loader smoothly
  const loader = document.getElementById('storybook-loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('is-hidden');
    }, 650);
  }
});

function updateMusicUI(isPlaying) {
  const musicBtn = document.getElementById('music-toggle');
  const musicLabel = document.getElementById('music-label');
  if (!musicBtn || !musicLabel) return;
  musicBtn.setAttribute('aria-pressed', String(isPlaying));
  musicLabel.textContent = isPlaying ? 'Music On' : 'Music Off';
}

function initAudioControls(audio) {
  const musicBtn = document.getElementById('music-toggle');
  const sfxBtn = document.getElementById('sfx-toggle');

  if (musicBtn) {
    musicBtn.addEventListener('click', () => {
      const playing = audio.toggleMusic();
      updateMusicUI(playing);
    });
  }

  if (sfxBtn) {
    sfxBtn.addEventListener('click', () => {
      const enabled = audio.toggleSfx();
      sfxBtn.setAttribute('aria-pressed', String(enabled));
    });
  }
}

function initScrollProgress() {
  const progressBar = document.querySelector('.story-progress');
  const fill = document.getElementById('progress-fill');
  const stars = Array.from(document.querySelectorAll('.story-star'));
  const chapters = Array.from(document.querySelectorAll('.chapter'));

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (fill) fill.style.height = `${pct}%`;
    if (progressBar) {
      progressBar.classList.toggle('is-visible', scrollTop > window.innerHeight * 0.35);
    }

    let currentChapter = '1';
    for (const ch of chapters) {
      const rect = ch.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.45) {
        currentChapter = ch.dataset.chapter || '1';
      }
    }

    stars.forEach((star) => {
      star.classList.toggle('active', star.dataset.chapter === currentChapter);
    });
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

function initGsapAnimations() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || typeof window.gsap === 'undefined') return;

  const gsap = window.gsap;
  if (typeof window.ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(window.ScrollTrigger);
  }

  // Chapter 1 gentle entrance
  gsap.from('.ch1-entrance', {
    y: 26,
    opacity: 0,
    duration: 1.1,
    stagger: 0.22,
    ease: 'power3.out',
    delay: 0.55,
  });

  if (typeof window.ScrollTrigger === 'undefined') return;

  // Chapter 2 Birthday Card Unfold
  const card = document.getElementById('birthday-card');
  if (card) {
    gsap.from(card, {
      scale: 0.92,
      y: 45,
      opacity: 0,
      duration: 1.0,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 80%',
        once: true,
      },
    });
  }

  // Progressive reveal-up elements across chapters
  gsap.utils.toArray('.reveal-up').forEach((el) => {
    gsap.from(el, {
      y: 34,
      opacity: 0,
      duration: 0.85,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true,
      },
    });
  });

  // Subtle Parallax layers
  gsap.utils.toArray('.parallax-layer').forEach((layer) => {
    const speed = parseFloat(layer.dataset.speed || '0.15');
    gsap.to(layer, {
      y: () => speed * 160,
      ease: 'none',
      scrollTrigger: {
        trigger: layer.closest('.chapter') || layer,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  });
}

