// =========================================================================
// VisualDSA Immersive - SoundEngine.js
// Inspired by World-Class Creative Digital Agency Interactive Audio
// Cinematic Ambient Atmosphere, Tactile Haptic Thuds, Air Whooshes & Glass Harmonics
// 100% Procedural Web Audio API - Zero External Audio Files - Instant Performance
// =========================================================================

export class SoundEngine {
  constructor() {
    this.enabled = true;
    this.isMusicPlaying = false;
    this.audioCtx = null;
    this.ambientNodes = null;
    this.lastComparisonTime = 0;
    this.noiseBuffer = null;
  }

  ensureContext() {
    if (!this.audioCtx) {
      const AudioCtx = typeof window !== 'undefined' ? (window.AudioContext || window.webkitAudioContext) : null;
      if (AudioCtx) {
        try {
          this.audioCtx = new AudioCtx();
          this._initNoiseBuffer();
        } catch (e) {}
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      try {
        this.audioCtx.resume();
      } catch (e) {}
    }
  }

  _initNoiseBuffer() {
    if (!this.audioCtx) return;
    try {
      // 2 seconds of stereo pink/white noise buffer for procedural whooshes & air textures
      const bufferSize = this.audioCtx.sampleRate * 2;
      const buffer = this.audioCtx.createBuffer(2, bufferSize, this.audioCtx.sampleRate);
      for (let channel = 0; channel < 2; channel++) {
        const data = buffer.getChannelData(channel);
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          // Pink noise filter approximation for warm organic texture
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          data[i] = (b0 + b1 + b2 + white * 0.5362) * 0.15;
        }
      }
      this.noiseBuffer = buffer;
    } catch (e) {}
  }

  // -------------------------------------------------------------------------
  // 1. TACTILE HAPTIC CLICK (Deep Sub Thud + Crisp Micro-Impulse)
  // Premium tactile mechanical switch feel (like luxury camera shutter / Apple UI)
  // -------------------------------------------------------------------------
  playClick() {
    if (!this.enabled) return;
    try {
      this.ensureContext();
      if (!this.audioCtx) return;
      const ctx = this.audioCtx;
      const now = ctx.currentTime;

      // 1. Deep Sub Thud (Sine wave dropping 160Hz -> 45Hz)
      const subOsc = ctx.createOscillator();
      const subGain = ctx.createGain();
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(160, now);
      subOsc.frequency.exponentialRampToValueAtTime(45, now + 0.035);

      subGain.gain.setValueAtTime(0.0001, now);
      subGain.gain.linearRampToValueAtTime(0.04, now + 0.003);
      subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);

      subOsc.connect(subGain);
      subGain.connect(ctx.destination);
      subOsc.start(now);
      subOsc.stop(now + 0.035);

      // 2. Crisp Micro Impulse (High-pass filtered organic noise tap)
      if (this.noiseBuffer) {
        const noise = ctx.createBufferSource();
        const noiseFilter = ctx.createBiquadFilter();
        const noiseGain = ctx.createGain();

        noise.buffer = this.noiseBuffer;
        noiseFilter.type = 'highpass';
        noiseFilter.frequency.setValueAtTime(2400, now);

        noiseGain.gain.setValueAtTime(0.015, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);

        noise.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(ctx.destination);
        noise.start(now);
        noise.stop(now + 0.018);
      }
    } catch (e) {}
  }

  // -------------------------------------------------------------------------
  // 2. INTERACTIVE HOVER (Air Swell Whoosh + Subtle Pitch Drift)
  // Signature digital agency responsive feedback
  // -------------------------------------------------------------------------
  playCategoryHover(categoryIndex = 0) {
    if (!this.enabled) return;
    try {
      this.ensureContext();
      if (!this.audioCtx) return;
      const ctx = this.audioCtx;
      const now = ctx.currentTime;

      // Soft air whoosh
      if (this.noiseBuffer) {
        const noise = ctx.createBufferSource();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        noise.buffer = this.noiseBuffer;
        filter.type = 'bandpass';
        filter.Q.setValueAtTime(2.5, now);
        filter.frequency.setValueAtTime(700 + categoryIndex * 40, now);
        filter.frequency.exponentialRampToValueAtTime(1400 + categoryIndex * 60, now + 0.12);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.018, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start(now);
        noise.stop(now + 0.12);
      }

      // Delicate glass harmonic undertone
      const baseTones = [440, 493.88, 554.37, 659.25, 739.99, 830.61, 987.77];
      const freq = baseTones[categoryIndex % baseTones.length];
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      const oscFilter = ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      oscFilter.type = 'lowpass';
      oscFilter.frequency.setValueAtTime(800, now);

      oscGain.gain.setValueAtTime(0.0001, now);
      oscGain.gain.linearRampToValueAtTime(0.008, now + 0.02);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

      osc.connect(oscFilter);
      oscFilter.connect(oscGain);
      oscGain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    } catch (e) {}
  }

  // -------------------------------------------------------------------------
  // 3. COMPARISON AUDIO (Acoustic Glass Water Droplet)
  // Pentatonic frequency mapping with warm body and zero harsh high frequencies
  // -------------------------------------------------------------------------
  playComparisonTone(val = 50, maxVal = 100) {
    if (!this.enabled) return;
    const nowMs = Date.now();
    if (nowMs - this.lastComparisonTime < 65) return;
    this.lastComparisonTime = nowMs;

    try {
      this.ensureContext();
      if (!this.audioCtx) return;
      const ctx = this.audioCtx;
      const now = ctx.currentTime;

      // Pentatonic scale (Db4 to Ab5) - warm and musical
      const pentatonic = [277.18, 311.13, 369.99, 415.30, 466.16, 554.37, 622.25, 739.99];
      const norm = Math.max(0, Math.min(1, val / Math.max(1, maxVal)));
      const noteIdx = Math.floor(norm * (pentatonic.length - 1));
      const freq = pentatonic[noteIdx];

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(750, now);
      filter.frequency.exponentialRampToValueAtTime(320, now + 0.14);

      osc.type = 'triangle'; // Warmer than pure sine, softer than square
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.012, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    } catch (e) {}
  }

  // -------------------------------------------------------------------------
  // 4. SWAP AUDIO (Resonant Woodblock + Air Bloom)
  // Deep tactile confirmation of value exchange
  // -------------------------------------------------------------------------
  playSwapTone(val = 50, maxVal = 100) {
    if (!this.enabled) return;
    try {
      this.ensureContext();
      if (!this.audioCtx) return;
      const ctx = this.audioCtx;
      const now = ctx.currentTime;

      const norm = Math.max(0, Math.min(1, val / Math.max(1, maxVal)));
      const freq = 220 + norm * 260; // 220Hz (A3) to 480Hz (B4)

      // Dual harmonic resonance (Root + Perfect Fifth)
      [freq, freq * 1.5].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now);

        filter.type = 'bandpass';
        filter.Q.setValueAtTime(3.0, now);
        filter.frequency.setValueAtTime(f * 1.2, now);

        const vol = idx === 0 ? 0.022 : 0.014;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(vol, now + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.18);
      });
    } catch (e) {}
  }

  // -------------------------------------------------------------------------
  // 5. SUCCESS FINALE (Lush Cinematic Chord Bloom)
  // Rich spatial Ebmaj9 chord expansion with warm acoustic reverb feel
  // -------------------------------------------------------------------------
  playSuccessChime() {
    if (!this.enabled) return;
    try {
      this.ensureContext();
      if (!this.audioCtx) return;
      const ctx = this.audioCtx;
      const now = ctx.currentTime;

      // Ebmaj9 voicing: Eb4, G4, Bb4, D5, F5, Bb5
      const notes = [311.13, 392.00, 466.16, 587.33, 698.46, 932.33];

      notes.forEach((freq, idx) => {
        const noteStart = now + idx * 0.09;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, noteStart);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1200, noteStart);
        filter.frequency.exponentialRampToValueAtTime(400, noteStart + 1.2);

        gain.gain.setValueAtTime(0.0001, noteStart);
        gain.gain.linearRampToValueAtTime(0.022, noteStart + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 1.2);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(noteStart);
        osc.stop(noteStart + 1.2);
      });
    } catch (e) {}
  }

  // -------------------------------------------------------------------------
  // 6. CINEMATIC AMBIENT SOUNDSCAPE (Continuous Spatial Sound)
  // Deep analog drone with breathing filter sweep & room tape air
  // -------------------------------------------------------------------------
  toggleMusic() {
    if (this.isMusicPlaying) {
      this.stopMusic();
      return false;
    } else {
      this.startMusic();
      return true;
    }
  }

  startMusic() {
    if (!this.enabled || this.isMusicPlaying) return;
    this.ensureContext();
    if (!this.audioCtx) return;
    const ctx = this.audioCtx;
    this.isMusicPlaying = true;

    try {
      const masterAmbient = ctx.createGain();
      masterAmbient.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterAmbient.gain.linearRampToValueAtTime(0.016, ctx.currentTime + 2.0); // 2-second silky fade in
      masterAmbient.connect(ctx.destination);

      // 1. Deep Sub Bass Drone (55Hz / 82.5Hz - A1 / E2 warm fifth)
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(55, ctx.currentTime); // 55Hz sub

      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(110, ctx.currentTime); // 110Hz warm octave

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(180, ctx.currentTime);

      // Slow breathing LFO modulating the filter cut-off (0.08 Hz = 12-second cycle)
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.08, ctx.currentTime);
      lfoGain.gain.setValueAtTime(60, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(masterAmbient);

      osc1.start();
      osc2.start();
      lfo.start();

      // 2. Spatial Tape Room Air (Filtered Pink Noise Loop)
      let noiseSource = null;
      if (this.noiseBuffer) {
        noiseSource = ctx.createBufferSource();
        noiseSource.buffer = this.noiseBuffer;
        noiseSource.loop = true;

        const noiseFilter = ctx.createBiquadFilter();
        noiseFilter.type = 'bandpass';
        noiseFilter.frequency.setValueAtTime(650, ctx.currentTime);
        noiseFilter.Q.setValueAtTime(1.2, ctx.currentTime);

        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.004, ctx.currentTime); // Ultra-quiet spatial texture

        noiseSource.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(masterAmbient);
        noiseSource.start();
      }

      this.ambientNodes = {
        masterAmbient,
        osc1,
        osc2,
        lfo,
        noiseSource
      };
    } catch (e) {}
  }

  stopMusic() {
    this.isMusicPlaying = false;
    if (this.ambientNodes && this.audioCtx) {
      try {
        const { masterAmbient, osc1, osc2, lfo, noiseSource } = this.ambientNodes;
        const now = this.audioCtx.currentTime;
        masterAmbient.gain.linearRampToValueAtTime(0.0001, now + 0.8);
        setTimeout(() => {
          try {
            osc1.stop();
            osc2.stop();
            lfo.stop();
            if (noiseSource) noiseSource.stop();
          } catch (e) {}
        }, 850);
      } catch (e) {}
      this.ambientNodes = null;
    }
  }

  static get instance() {
    if (!SoundEngine._inst) {
      SoundEngine._inst = new SoundEngine();
    }
    return SoundEngine._inst;
  }
}
