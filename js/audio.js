/**
 * Soft Storybook Music & Gentle Sound Effects
 * Uses Web Audio API by default (no external files required),
 * or plays `STORY_CONFIG.music.customAudioSrc` if provided.
 */

export class StorybookAudio {
  constructor(config) {
    this.config = config;
    this.ctx = null;
    this.masterGain = null;
    this.isMusicPlaying = false;
    this.sfxEnabled = true;
    this.loopTimer = null;
    this.customAudio = null;
    this.noteIndex = 0;

    // Gentle music-box arpeggio notes (Hz) — dreamy F major / Bb / C / Dm
    this.melody = [
      349.23, 440.0, 523.25, 659.25, 523.25, 440.0,
      392.0, 493.88, 587.33, 698.46, 587.33, 493.88,
      293.66, 349.23, 440.0, 523.25, 440.0, 349.23,
      349.23, 440.0, 523.25, 587.33, 523.25, 440.0,
    ];
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.config.volume ?? 0.45;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  startMusic() {
    if (this.isMusicPlaying) return;

    if (this.config.customAudioSrc) {
      if (!this.customAudio) {
        this.customAudio = new Audio(this.config.customAudioSrc);
        this.customAudio.loop = true;
        this.customAudio.volume = this.config.volume ?? 0.45;
      }
      this.customAudio.play().catch(() => {});
      this.isMusicPlaying = true;
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx) return;

    this.isMusicPlaying = true;
    this.scheduleNextNote();
  }

  stopMusic() {
    this.isMusicPlaying = false;
    if (this.customAudio) {
      this.customAudio.pause();
    }
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
  }

  toggleMusic() {
    if (this.isMusicPlaying) {
      this.stopMusic();
    } else {
      this.startMusic();
    }
    return this.isMusicPlaying;
  }

  toggleSfx() {
    this.sfxEnabled = !this.sfxEnabled;
    return this.sfxEnabled;
  }

  scheduleNextNote() {
    if (!this.isMusicPlaying || !this.ctx) return;
    const freq = this.melody[this.noteIndex % this.melody.length];
    this.playMusicBoxNote(freq, 1.4, 0.09);
    this.noteIndex += 1;
    this.loopTimer = setTimeout(() => this.scheduleNextNote(), 650);
  }

  playMusicBoxNote(freq, duration = 1.2, peak = 0.09) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  playSparkleChime() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      setTimeout(() => this.playMusicBoxNote(freq, 0.7, 0.07), idx * 75);
    });
  }

  playPopChime() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playMusicBoxNote(659.25, 0.45, 0.06);
  }

  playSoftBlow() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const bufferSize = ctx.sampleRate * 0.45;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 600;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start();
  }
}

