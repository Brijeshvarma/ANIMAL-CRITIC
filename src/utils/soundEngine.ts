import { SoundProfile, Species } from '../types/wildlife';

export type AmbienceMode = 'forest' | 'ocean' | 'arctic' | 'savanna' | 'birds';

class WildSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambienceNodes: AudioNode[] = [];
  private ambienceTimer: number | null = null;
  private isEnabled = false;
  private currentMode: AmbienceMode = 'forest';
  private lastHoverTime = 0;
  private lastHoverId = '';

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.42;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext, seconds = 2.5): AudioBuffer {
    const bufferSize = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
      b6 = white * 0.115926;
    }
    return buffer;
  }

  public getEnabled(): boolean {
    return this.isEnabled;
  }

  public getMode(): AmbienceMode {
    return this.currentMode;
  }

  public toggle(): boolean {
    if (this.isEnabled) {
      this.stopAll();
      return false;
    } else {
      this.startAmbience(this.currentMode);
      return true;
    }
  }

  public setMode(mode: AmbienceMode): void {
    this.currentMode = mode;
    if (this.isEnabled) {
      this.startAmbience(mode);
    }
  }

  public startAmbience(mode: AmbienceMode): void {
    this.currentMode = mode;
    this.clearAmbienceNodes();
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    this.isEnabled = true;

    const buffer = this.createNoiseBuffer(ctx, 4);
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    if (mode === 'ocean') {
      // Multi-layered surf swell + deep pelagic tide
      filter.type = 'lowpass';
      filter.frequency.value = 340;
      gain.gain.value = 0.34;

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.12;
      lfoGain.gain.value = 220;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      // Secondary foam wash
      const foam = ctx.createBufferSource();
      foam.buffer = buffer;
      foam.loop = true;
      const foamFilter = ctx.createBiquadFilter();
      foamFilter.type = 'bandpass';
      foamFilter.frequency.value = 1150;
      foamFilter.Q.value = 0.7;
      const foamGain = ctx.createGain();
      foamGain.gain.value = 0.08;
      foam.connect(foamFilter);
      foamFilter.connect(foamGain);
      foamGain.connect(this.masterGain);
      foam.start();

      this.ambienceNodes.push(lfo, lfoGain, foam, foamFilter, foamGain);
    } else if (mode === 'arctic') {
      filter.type = 'bandpass';
      filter.frequency.value = 560;
      filter.Q.value = 1.8;
      gain.gain.value = 0.2;

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.16;
      lfoGain.gain.value = 240;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();
      this.ambienceNodes.push(lfo, lfoGain);
    } else if (mode === 'savanna') {
      filter.type = 'lowpass';
      filter.frequency.value = 480;
      gain.gain.value = 0.16;
    } else {
      // Forest & Dawn Chorus: gentle canopy wind + babbling creek bed
      filter.type = 'bandpass';
      filter.frequency.value = 640;
      filter.Q.value = 0.75;
      gain.gain.value = 0.18;

      const creek = ctx.createBufferSource();
      creek.buffer = buffer;
      creek.loop = true;
      const creekFilter = ctx.createBiquadFilter();
      creekFilter.type = 'highpass';
      creekFilter.frequency.value = 1600;
      const creekGain = ctx.createGain();
      creekGain.gain.value = 0.04;
      creek.connect(creekFilter);
      creekFilter.connect(creekGain);
      creekGain.connect(this.masterGain);
      creek.start();
      this.ambienceNodes.push(creek, creekFilter, creekGain);
    }

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start();
    this.ambienceNodes.push(noise, filter, gain);

    this.ambienceTimer = window.setInterval(() => {
      if (!this.isEnabled || !this.ctx || !this.masterGain) return;
      if (mode === 'forest' || mode === 'birds') {
        if (Math.random() < 0.78) this.triggerBirdChirp(this.ctx, this.masterGain);
      } else if (mode === 'savanna') {
        if (Math.random() < 0.7) this.triggerCricketPulse(this.ctx, this.masterGain);
      } else if (mode === 'ocean') {
        if (Math.random() < 0.5) this.triggerDistantWhaleEcho(this.ctx, this.masterGain);
      } else if (mode === 'arctic') {
        if (Math.random() < 0.45) this.triggerIceShimmer(this.ctx, this.masterGain);
      }
    }, 2400);
  }

  public stopAll(): void {
    this.isEnabled = false;
    this.clearAmbienceNodes();
  }

  private clearAmbienceNodes(): void {
    if (this.ambienceTimer !== null) {
      window.clearInterval(this.ambienceTimer);
      this.ambienceTimer = null;
    }
    this.ambienceNodes.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already stopped audio nodes
      }
    });
    this.ambienceNodes = [];
  }

  private triggerBirdChirp(ctx: AudioContext, dest: AudioNode): void {
    const now = ctx.currentTime;
    const notes = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < notes; i++) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      const start = now + i * 0.13;
      const baseFreq = 2100 + Math.random() * 1400;
      osc.frequency.setValueAtTime(baseFreq, start);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.34, start + 0.05);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.9, start + 0.11);

      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(0.045, start + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.12);

      osc.connect(g);
      g.connect(dest);
      osc.start(start);
      osc.stop(start + 0.13);
    }
  }

  private triggerCricketPulse(ctx: AudioContext, dest: AudioNode): void {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = 4100 + Math.random() * 300;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.022, now + 0.05);
    g.gain.linearRampToValueAtTime(0.002, now + 0.12);
    g.gain.linearRampToValueAtTime(0.02, now + 0.18);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    osc.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  private triggerDistantWhaleEcho(ctx: AudioContext, dest: AudioNode): void {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(175, now);
    osc.frequency.exponentialRampToValueAtTime(112, now + 1.3);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.04, now + 0.32);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
    osc.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + 1.5);
  }

  private triggerIceShimmer(ctx: AudioContext, dest: AudioNode): void {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(980, now);
    osc.frequency.exponentialRampToValueAtTime(1420, now + 0.4);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.025, now + 0.1);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    osc.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + 0.6);
  }

  /**
   * Plays a softer, throttled species vocalization on card hover ONLY when Sound is ON.
   */
  public playHoverVocalization(species: Species): void {
    if (!this.isEnabled) return;
    const nowMs = Date.now();
    if (this.lastHoverId === species.id && nowMs - this.lastHoverTime < 1400) return;
    if (nowMs - this.lastHoverTime < 650) return;
    this.lastHoverTime = nowMs;
    this.lastHoverId = species.id;
    this.playSpeciesCall(species.soundProfile, 1, species.id, 0.55);
  }

  /**
   * Synthesizes realistic, multi-harmonic bio-acoustic species calls tailored to individual species.
   */
  public playSpeciesCall(
    profile: SoundProfile,
    pitchSeed = 1,
    speciesId?: string,
    volumeScale = 1
  ): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const out = ctx.createGain();
    out.gain.value = volumeScale;
    out.connect(this.masterGain);

    // 1. Specific bio-acoustic overrides for iconic individual species
    if (speciesId === 'african-lion') {
      // Multi-pulse rolling savanna lion roar ("ROAAAR-uh-uh-uh")
      [0, 0.48, 0.86].forEach((offset, i) => {
        const start = now + offset;
        const dur = i === 0 ? 0.52 : 0.34;
        const osc = ctx.createOscillator();
        const mod = ctx.createOscillator();
        const modGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        const g = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(98 - i * 10, start);
        osc.frequency.exponentialRampToValueAtTime(58 - i * 6, start + dur);

        mod.frequency.value = 26;
        modGain.gain.value = 14;
        mod.connect(modGain);
        modGain.connect(osc.frequency);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(480, start);
        filter.frequency.exponentialRampToValueAtTime(170, start + dur);

        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(0.32 - i * 0.06, start + 0.06);
        g.gain.exponentialRampToValueAtTime(0.0001, start + dur);

        osc.connect(filter);
        filter.connect(g);
        g.connect(out);
        osc.start(start);
        mod.start(start);
        osc.stop(start + dur + 0.04);
        mod.stop(start + dur + 0.04);
      });
      return;
    }

    if (speciesId === 'bengal-tiger' || speciesId === 'sumatran-tiger') {
      // Deep throat-flutter Bengal tiger roar + air breath noise
      const osc = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(84, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 1.05);
      sub.type = 'triangle';
      sub.frequency.setValueAtTime(42, now);
      sub.frequency.exponentialRampToValueAtTime(28, now + 1.05);

      lfo.frequency.value = 22;
      lfoGain.gain.value = 12;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(520, now);
      filter.frequency.exponentialRampToValueAtTime(150, now + 1.05);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.36, now + 0.1);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 1.12);

      osc.connect(filter);
      sub.connect(filter);
      filter.connect(g);
      g.connect(out);

      const breath = ctx.createBufferSource();
      breath.buffer = this.createNoiseBuffer(ctx, 1.1);
      const bFilter = ctx.createBiquadFilter();
      bFilter.type = 'bandpass';
      bFilter.frequency.value = 550;
      const bGain = ctx.createGain();
      bGain.gain.setValueAtTime(0.0001, now);
      bGain.gain.linearRampToValueAtTime(0.22, now + 0.14);
      bGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.05);
      breath.connect(bFilter);
      bFilter.connect(bGain);
      bGain.connect(out);

      osc.start(now);
      sub.start(now);
      lfo.start(now);
      breath.start(now);
      osc.stop(now + 1.15);
      sub.stop(now + 1.15);
      lfo.stop(now + 1.15);
      return;
    }

    if (speciesId === 'jaguar') {
      // Authentic raspy jaguar "sawing" coughs (uh-uh-uh-uh)
      [0, 0.22, 0.44, 0.66].forEach((offset) => {
        const start = now + offset;
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(135, start);
        osc.frequency.exponentialRampToValueAtTime(75, start + 0.16);
        filter.type = 'lowpass';
        filter.frequency.value = 420;
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(0.28, start + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 0.18);
        osc.connect(filter);
        filter.connect(g);
        g.connect(out);
        osc.start(start);
        osc.stop(start + 0.19);
      });
      return;
    }

    if (speciesId === 'cheetah') {
      // High bird-like cheetah chirp followed by soft purr
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(2250, now);
      osc.frequency.exponentialRampToValueAtTime(1450, now + 0.16);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.24, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
      osc.connect(g);
      g.connect(out);
      osc.start(now);
      osc.stop(now + 0.22);
      return;
    }

    if (speciesId === 'mountain-gorilla') {
      // Chest-beat hollow thumps + deep throat rumble
      [0, 0.12, 0.24, 0.36].forEach((offset) => {
        const start = now + offset;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(145, start);
        osc.frequency.exponentialRampToValueAtTime(52, start + 0.09);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(0.3, start + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 0.1);
        osc.connect(g);
        g.connect(out);
        osc.start(start);
        osc.stop(start + 0.11);
      });
      return;
    }

    if (speciesId === 'kakapo') {
      // Iconic low nocturnal booming lek thrum
      [0, 0.42].forEach((offset) => {
        const start = now + offset;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(118, start);
        osc.frequency.exponentialRampToValueAtTime(84, start + 0.32);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(0.34, start + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 0.35);
        osc.connect(g);
        g.connect(out);
        osc.start(start);
        osc.stop(start + 0.37);
      });
      return;
    }

    if (speciesId === 'brown-kiwi') {
      // Piercing rising nocturnal "ki-wi" whistle
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1380, now);
      osc.frequency.exponentialRampToValueAtTime(2850, now + 0.34);
      osc.frequency.exponentialRampToValueAtTime(2350, now + 0.46);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.22, now + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
      osc.connect(g);
      g.connect(out);
      osc.start(now);
      osc.stop(now + 0.52);
      return;
    }

    if (speciesId === 'emperor-penguin') {
      // Two-frequency Antarctic syrinx colony trumpet
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const g = ctx.createGain();
      osc1.type = 'sawtooth';
      osc2.type = 'sawtooth';
      osc1.frequency.setValueAtTime(420, now);
      osc2.frequency.setValueAtTime(472, now);
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 950;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.2, now + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.58);
      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(g);
      g.connect(out);
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.6);
      osc2.stop(now + 0.6);
      return;
    }

    if (speciesId === 'koala') {
      // Deep rattling eucalyptus inhalation/exhalation bellow
      const osc = ctx.createOscillator();
      const mod = ctx.createOscillator();
      const modGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(72, now);
      osc.frequency.linearRampToValueAtTime(92, now + 0.4);
      osc.frequency.linearRampToValueAtTime(64, now + 0.9);
      mod.frequency.value = 18;
      modGain.gain.value = 16;
      mod.connect(modGain);
      modGain.connect(osc.frequency);
      filter.type = 'lowpass';
      filter.frequency.value = 340;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.28, now + 0.12);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);
      osc.connect(filter);
      filter.connect(g);
      g.connect(out);
      osc.start(now);
      mod.start(now);
      osc.stop(now + 0.98);
      mod.stop(now + 0.98);
      return;
    }

    if (speciesId === 'golden-mantella') {
      // Rapid jewel-frog pulsed trill
      [0, 0.08, 0.16, 0.24, 0.32].forEach((offset) => {
        const start = now + offset;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(2150, start);
        osc.frequency.exponentialRampToValueAtTime(2480, start + 0.045);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(0.2, start + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 0.06);
        osc.connect(g);
        g.connect(out);
        osc.start(start);
        osc.stop(start + 0.065);
      });
      return;
    }

    if (speciesId === 'vaquita' || speciesId === 'narwhal') {
      // Crisp high-frequency echolocation click train + whistle
      for (let i = 0; i < 8; i++) {
        const start = now + i * 0.045;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(2800 + i * 160, start);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(0.18, start + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 0.03);
        osc.connect(g);
        g.connect(out);
        osc.start(start);
        osc.stop(start + 0.035);
      }
      return;
    }

    // 2. General bio-acoustic profile synthesizer
    switch (profile) {
      case 'whale': {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const vib = ctx.createOscillator();
        const vibGain = ctx.createGain();
        const g = ctx.createGain();

        osc1.type = 'sine';
        osc2.type = 'triangle';
        const f = 148 * pitchSeed;
        osc1.frequency.setValueAtTime(f * 1.45, now);
        osc1.frequency.exponentialRampToValueAtTime(f * 0.72, now + 1.55);
        osc2.frequency.setValueAtTime(f * 2.15, now);
        osc2.frequency.exponentialRampToValueAtTime(f * 1.08, now + 1.55);

        vib.frequency.value = 3.5;
        vibGain.gain.value = 4;
        vib.connect(vibGain);
        vibGain.connect(osc1.frequency);

        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.3, now + 0.22);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.7);

        osc1.connect(g);
        osc2.connect(g);
        g.connect(out);
        osc1.start(now);
        osc2.start(now);
        vib.start(now);
        osc1.stop(now + 1.75);
        osc2.stop(now + 1.75);
        vib.stop(now + 1.75);
        break;
      }
      case 'bigcat': {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(118 * pitchSeed, now);
        osc.frequency.exponentialRampToValueAtTime(64 * pitchSeed, now + 0.85);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(440, now);
        filter.frequency.exponentialRampToValueAtTime(175, now + 0.85);

        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.32, now + 0.1);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.98);

        osc.connect(filter);
        filter.connect(g);
        g.connect(out);
        osc.start(now);
        osc.stop(now + 1.02);
        break;
      }
      case 'elephant': {
        // Dual-formant brass trumpet + sub-bass infrasound rumble
        const osc = ctx.createOscillator();
        const sub = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const g = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(255 * pitchSeed, now);
        osc.frequency.exponentialRampToValueAtTime(510 * pitchSeed, now + 0.22);
        osc.frequency.exponentialRampToValueAtTime(280 * pitchSeed, now + 0.85);

        sub.type = 'sine';
        sub.frequency.setValueAtTime(34, now);

        filter.type = 'bandpass';
        filter.frequency.value = 840;
        filter.Q.value = 1.6;

        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.32, now + 0.08);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.94);

        osc.connect(filter);
        filter.connect(g);
        sub.connect(g);
        g.connect(out);
        osc.start(now);
        sub.start(now);
        osc.stop(now + 0.98);
        sub.stop(now + 0.98);
        break;
      }
      case 'canid': {
        const osc = ctx.createOscillator();
        const vib = ctx.createOscillator();
        const vibGain = ctx.createGain();
        const g = ctx.createGain();
        osc.type = 'triangle';
        const f = 330 * pitchSeed;
        osc.frequency.setValueAtTime(f * 0.78, now);
        osc.frequency.exponentialRampToValueAtTime(f * 1.48, now + 0.34);
        osc.frequency.exponentialRampToValueAtTime(f * 1.05, now + 1.2);
        vib.frequency.value = 4.8;
        vibGain.gain.value = 8;
        vib.connect(vibGain);
        vibGain.connect(osc.frequency);

        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.25, now + 0.18);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.28);
        osc.connect(g);
        g.connect(out);
        osc.start(now);
        vib.start(now);
        osc.stop(now + 1.32);
        vib.stop(now + 1.32);
        break;
      }
      case 'bird': {
        const freqs = [1420, 1860, 1580, 2240].map((v) => v * pitchSeed);
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          const start = now + idx * 0.13;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, start);
          osc.frequency.exponentialRampToValueAtTime(f * 1.22, start + 0.08);
          g.gain.setValueAtTime(0.0001, start);
          g.gain.linearRampToValueAtTime(0.2, start + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, start + 0.12);
          osc.connect(g);
          g.connect(out);
          osc.start(start);
          osc.stop(start + 0.13);
        });
        break;
      }
      case 'primate': {
        [0, 0.2, 0.42].forEach((offset, idx) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          const start = now + offset;
          osc.type = 'sine';
          const base = (260 + idx * 40) * pitchSeed;
          osc.frequency.setValueAtTime(base, start);
          osc.frequency.exponentialRampToValueAtTime(base * 1.36, start + 0.11);
          g.gain.setValueAtTime(0.0001, start);
          g.gain.linearRampToValueAtTime(0.25, start + 0.03);
          g.gain.exponentialRampToValueAtTime(0.0001, start + 0.18);
          osc.connect(g);
          g.connect(out);
          osc.start(start);
          osc.stop(start + 0.19);
        });
        break;
      }
      case 'aquatic': {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(920 * pitchSeed, now);
        osc.frequency.exponentialRampToValueAtTime(1960 * pitchSeed, now + 0.22);
        osc.frequency.exponentialRampToValueAtTime(1260 * pitchSeed, now + 0.48);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.22, now + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.54);
        osc.connect(g);
        g.connect(out);
        osc.start(now);
        osc.stop(now + 0.56);
        break;
      }
      default: {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(185 * pitchSeed, now);
        osc.frequency.exponentialRampToValueAtTime(132 * pitchSeed, now + 0.52);
        filter.type = 'lowpass';
        filter.frequency.value = 480;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.25, now + 0.08);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
        osc.connect(filter);
        filter.connect(g);
        g.connect(out);
        osc.start(now);
        osc.stop(now + 0.64);
      }
    }
  }

  public playDiscoveryChime(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const start = now + i * 0.07;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(0.15, start + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.72);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(start);
      osc.stop(start + 0.76);
    });
  }
}

export const soundEngine = new WildSoundEngine();
