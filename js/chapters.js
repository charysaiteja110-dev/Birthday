/**
 * Chapter Content Hydration & Interactive Moments
 */

import { burstStoryConfetti } from './effects.js';

const DOODLE_ICONS = {
  star: '✦',
  heart: '♥',
  sparkle: '✨',
  butterfly: '✿',
};

export function hydrateStoryContent(config) {
  // Chapter 1
  setText('ch1-subtitle', config.chapter1.subtitle);
  setText('ch1-btn-text', config.chapter1.buttonText);

  // Chapter 2
  setText('ch2-eyebrow', config.chapter2.eyebrow);
  setText('ch2-prefix', config.chapter2.headingPrefix);
  setText('ch2-name', `${config.sisterNameHero}!`);
  setText('ch2-subtext', config.chapter2.subtext);
  setText('ch2-note', config.chapter2.cardNote);

  // Chapter 3
  setText('ch3-eyebrow', config.chapter3.eyebrow);
  setText('ch3-heading', config.chapter3.heading);
  setText('ch3-intro', config.chapter3.intro);
  renderPolaroids(config.chapter3.memories);
  renderFilmStrip(config.chapter3.filmStrip);
  renderTimeline(config.chapter3.timeline);

  // Chapter 4
  setText('ch4-eyebrow', config.chapter4.eyebrow);
  setText('ch4-heading', config.chapter4.heading);
  setText('ch4-prompt', config.chapter4.envelopePrompt);
  setText('letter-greeting', config.chapter4.letterGreeting);
  setText('letter-closing', config.chapter4.letterClosing);
  setText('letter-signoff', config.chapter4.letterSignoff);

  // Chapter 5
  setText('ch5-eyebrow', config.chapter5.eyebrow);
  setText('ch5-heading', config.chapter5.heading);
  setText('ch5-subtext', config.chapter5.subtext);
  setText('make-wish-btn', config.chapter5.wishButton);
  setText('relight-btn', config.chapter5.replayButton);
  setText('wish-reveal-title', config.chapter5.revealedTitle);
  setText('wish-reveal-msg', config.chapter5.revealedMessage);

  // Chapter 6
  setText('ch6-eyebrow', config.chapter6.eyebrow);
  setText('ch6-heading', config.chapter6.heading);
  setText('ch6-subtext', config.chapter6.subtext);
  renderStickyNotes(config.chapter6.reasons);

  // Chapter 7
  setText('ch7-eyebrow', config.chapter7.eyebrow);
  setText('ch7-quote', config.chapter7.leadQuote);
  setText('ch7-nickname', config.sisterNickname);
  setText('ch7-closing', config.chapter7.closingLine);
  setText('gift-prompt', config.chapter7.giftPrompt);
  setText('secret-gift-title', config.chapter7.secretGiftTitle);
  setText('secret-gift-message', config.chapter7.secretGiftMessage);
  setText('secret-gift-sig', config.brotherSignature);
  setText('replay-story-btn', config.chapter7.replayButton);
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el && value !== undefined) el.textContent = value;
}

function renderPolaroids(memories) {
  const board = document.getElementById('scrapbook-polaroids');
  if (!board) return;
  board.innerHTML = '';

  memories.forEach((mem) => {
    const card = document.createElement('figure');
    card.className = 'polaroid-card reveal-up';
    card.style.setProperty('--tilt', mem.tilt || '-2deg');

    card.innerHTML = `
      <div class="washi-tape tape-${mem.tapeColor || 'blush'}" aria-hidden="true"></div>
      <div class="polaroid-photo-wrap">
        <img src="${mem.image}" alt="${mem.caption}" loading="lazy" />
      </div>
      <figcaption class="polaroid-meta">
        <span class="polaroid-date">${mem.date || ''}</span>
        <p class="polaroid-caption">${mem.caption}</p>
      </figcaption>
      <span class="polaroid-doodle" aria-hidden="true">${DOODLE_ICONS[mem.doodle] || '✦'}</span>
    `;
    board.appendChild(card);
  });
}

function renderFilmStrip(frames) {
  const strip = document.getElementById('film-strip');
  if (!strip) return;
  strip.innerHTML = '';

  frames.forEach((frame) => {
    const item = document.createElement('div');
    item.className = 'film-frame';
    item.innerHTML = `
      <img src="${frame.image}" alt="${frame.caption}" loading="lazy" />
      <p>${frame.caption}</p>
    `;
    strip.appendChild(item);
  });
}

function renderTimeline(items) {
  const timeline = document.getElementById('memory-timeline');
  if (!timeline) return;
  timeline.innerHTML = '';

  items.forEach((item) => {
    const el = document.createElement('div');
    el.className = 'timeline-item reveal-up';
    el.innerHTML = `
      <span class="timeline-era">${item.era}</span>
      <h3 class="timeline-title">${item.title}</h3>
      <p class="timeline-note">${item.note}</p>
    `;
    timeline.appendChild(el);
  });
}

function renderStickyNotes(reasons) {
  const board = document.getElementById('sticky-notes-board');
  if (!board) return;
  board.innerHTML = '';

  reasons.forEach((reason) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `sticky-note note-${reason.color || 'blush'} reveal-up`;
    btn.style.setProperty('--tilt', reason.tilt || '-2deg');
    btn.setAttribute('aria-expanded', 'false');

    btn.innerHTML = `
      <p class="note-front-text">${reason.title}</p>
      <span class="note-tap-hint">Tap to read more ✨</span>
      <p class="note-secret-text">${reason.secret}</p>
    `;

    btn.addEventListener('click', () => {
      const revealed = btn.classList.toggle('is-revealed');
      btn.setAttribute('aria-expanded', String(revealed));
    });

    board.appendChild(btn);
  });
}

/* ==========================================================================
   INTERACTIVE LETTER (ENVELOPE + TYPEWRITER + REPLAY)
   ========================================================================== */
export function initLetterInteraction(config, audio) {
  const envelopeBtn = document.getElementById('envelope-btn');
  const letterPaper = document.getElementById('letter-paper');
  const letterBody = document.getElementById('letter-body');
  const replayBtn = document.getElementById('replay-letter-btn');
  if (!envelopeBtn || !letterPaper || !letterBody) return;

  let typingController = { cancelled: false };

  async function typeLetter() {
    typingController.cancelled = true;
    const current = { cancelled: false };
    typingController = current;

    letterBody.innerHTML = '';
    const paragraphs = config.chapter4.letterBody || [];

    for (const para of paragraphs) {
      if (current.cancelled) return;
      const p = document.createElement('p');
      letterBody.appendChild(p);

      for (let i = 0; i < para.length; i++) {
        if (current.cancelled) return;
        p.textContent += para[i];
        await new Promise((r) => setTimeout(r, 18));
      }
      await new Promise((r) => setTimeout(r, 220));
    }
  }

  envelopeBtn.addEventListener('click', () => {
    if (envelopeBtn.classList.contains('is-open')) return;
    envelopeBtn.classList.add('is-open');
    envelopeBtn.setAttribute('aria-expanded', 'true');
    audio.playSparkleChime();

    setTimeout(() => {
      letterPaper.hidden = false;
      typeLetter();
    }, 520);
  });

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      audio.playPopChime();
      typeLetter();
    });
  }
}

/* ==========================================================================
   INTERACTIVE CAKE (MAKE A WISH + EXTINGUISH + RELIGHT)
   ========================================================================== */
export function initCakeInteraction(audio) {
  const wishBtn = document.getElementById('make-wish-btn');
  const relightBtn = document.getElementById('relight-btn');
  const flames = document.getElementById('candle-flames');
  const smoke = document.getElementById('candle-smoke');
  const revealBox = document.getElementById('wish-reveal');
  if (!wishBtn || !flames || !revealBox) return;

  wishBtn.addEventListener('click', () => {
    flames.classList.add('extinguished');
    if (smoke) {
      smoke.classList.remove('is-rising');
      void smoke.offsetWidth;
      smoke.classList.add('is-rising');
    }
    audio.playSoftBlow();
    setTimeout(() => {
      audio.playSparkleChime();
      burstStoryConfetti({ particleCount: 95, spread: 85, origin: { y: 0.6 } });
      revealBox.hidden = false;
      wishBtn.hidden = true;
    }, 450);
  });

  if (relightBtn) {
    relightBtn.addEventListener('click', () => {
      flames.classList.remove('extinguished');
      if (smoke) smoke.classList.remove('is-rising');
      revealBox.hidden = true;
      wishBtn.hidden = false;
      audio.playPopChime();
    });
  }
}

/* ==========================================================================
   INTERACTIVE GIFT BOX + REPLAY STORY
   ========================================================================== */
export function initFinalPageInteraction(audio) {
  const giftBtn = document.getElementById('gift-box-btn');
  const secretCard = document.getElementById('secret-gift-card');
  const replayStoryBtn = document.getElementById('replay-story-btn');

  if (giftBtn && secretCard) {
    giftBtn.addEventListener('click', () => {
      if (giftBtn.classList.contains('is-open')) return;
      giftBtn.classList.add('is-open');
      giftBtn.setAttribute('aria-expanded', 'true');
      audio.playSparkleChime();
      burstStoryConfetti({ particleCount: 85, spread: 80, origin: { y: 0.65 } });
      setTimeout(() => {
        secretCard.hidden = false;
      }, 360);
    });
  }

  if (replayStoryBtn) {
    replayStoryBtn.addEventListener('click', () => {
      audio.playPopChime();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

