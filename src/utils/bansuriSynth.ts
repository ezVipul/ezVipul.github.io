/**
 * Lightweight Web Audio API synthesizer generating a serene Indian bamboo flute (bansuri)
 * voice with breath noise, meend pitch glides, gentle vibrato, subtle tanpura drone,
 * and open-air temple reverb/delay. Zero external audio downloads required.
 */

export interface FluteNote {
  freq: number; // Hz (0 = breath rest)
  dur: number; // seconds
  glide?: number; // glide time from previous note in seconds
  vib?: number; // vibrato depth multiplier (0..1)
}

export interface FluteTrackScore {
  droneRoot: number;
  droneFifth: number;
  notes: FluteNote[];
}

// Concert D bansuri tuning (sweet, soulful Lord Krishna register)
const N = {
  R: 0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  Cs4: 277.18,
  D4: 293.66,
  E4: 329.63,
  Fs4: 369.99,
  G4: 392.0,
  Gs4: 415.3,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  Cs5: 554.37,
  D5: 587.33,
  E5: 659.25,
  Fs5: 739.99,
};

export const FLUTE_SCORES: FluteTrackScore[] = [
  // 0: Vrindavan Bansuri — Raag Bhupali (Sa Re Ga Pa Dha)
  {
    droneRoot: 146.83, // D3
    droneFifth: 220.0, // A3
    notes: [
      { freq: N.D4, dur: 1.5, glide: 0.08, vib: 0.8 },
      { freq: N.E4, dur: 0.9, glide: 0.1 },
      { freq: N.Fs4, dur: 1.35, glide: 0.11, vib: 0.9 },
      { freq: N.A4, dur: 1.65, glide: 0.12, vib: 1.0 },
      { freq: N.Fs4, dur: 0.75, glide: 0.09 },
      { freq: N.E4, dur: 0.8, glide: 0.09 },
      { freq: N.D4, dur: 1.4, glide: 0.12, vib: 0.8 },
      { freq: N.R, dur: 0.7 },

      { freq: N.E4, dur: 0.85, glide: 0.08 },
      { freq: N.Fs4, dur: 0.75, glide: 0.08 },
      { freq: N.A4, dur: 1.0, glide: 0.1 },
      { freq: N.B4, dur: 1.45, glide: 0.11, vib: 1.0 },
      { freq: N.D5, dur: 1.9, glide: 0.14, vib: 1.0 },
      { freq: N.E5, dur: 1.25, glide: 0.11, vib: 0.9 },
      { freq: N.D5, dur: 0.95, glide: 0.09 },
      { freq: N.B4, dur: 1.1, glide: 0.11, vib: 0.7 },
      { freq: N.A4, dur: 1.5, glide: 0.12, vib: 0.9 },
      { freq: N.R, dur: 0.8 },

      { freq: N.D5, dur: 1.1, glide: 0.09 },
      { freq: N.B4, dur: 0.75, glide: 0.09 },
      { freq: N.A4, dur: 0.9, glide: 0.1 },
      { freq: N.Fs4, dur: 1.2, glide: 0.12, vib: 0.8 },
      { freq: N.E4, dur: 0.85, glide: 0.1 },
      { freq: N.D4, dur: 1.15, glide: 0.12 },
      { freq: N.B3, dur: 0.95, glide: 0.11 },
      { freq: N.A3, dur: 1.25, glide: 0.12, vib: 0.8 },
      { freq: N.D4, dur: 2.1, glide: 0.16, vib: 1.0 },
      { freq: N.R, dur: 1.1 },
    ],
  },

  // 1: Yamuna Night Flute — Raag Yaman (Ni Re Ga Ma# Pa Dha Ni Sa')
  {
    droneRoot: 146.83,
    droneFifth: 220.0,
    notes: [
      { freq: N.Cs4, dur: 1.25, glide: 0.08, vib: 0.7 },
      { freq: N.E4, dur: 1.5, glide: 0.13, vib: 0.9 },
      { freq: N.Fs4, dur: 1.2, glide: 0.11 },
      { freq: N.Gs4, dur: 1.35, glide: 0.14, vib: 0.9 },
      { freq: N.A4, dur: 1.85, glide: 0.13, vib: 1.0 },
      { freq: N.R, dur: 0.85 },

      { freq: N.Gs4, dur: 1.0, glide: 0.1 },
      { freq: N.A4, dur: 0.95, glide: 0.09 },
      { freq: N.B4, dur: 1.45, glide: 0.12, vib: 0.9 },
      { freq: N.Cs5, dur: 1.3, glide: 0.12 },
      { freq: N.D5, dur: 2.1, glide: 0.14, vib: 1.0 },
      { freq: N.Cs5, dur: 0.85, glide: 0.1 },
      { freq: N.B4, dur: 1.15, glide: 0.11, vib: 0.7 },
      { freq: N.A4, dur: 1.6, glide: 0.13, vib: 0.9 },
      { freq: N.R, dur: 0.85 },

      { freq: N.Fs4, dur: 1.1, glide: 0.1 },
      { freq: N.Gs4, dur: 0.9, glide: 0.1 },
      { freq: N.Fs4, dur: 0.95, glide: 0.1 },
      { freq: N.E4, dur: 1.35, glide: 0.13, vib: 0.8 },
      { freq: N.Cs4, dur: 1.1, glide: 0.12 },
      { freq: N.D4, dur: 2.2, glide: 0.15, vib: 1.0 },
      { freq: N.R, dur: 1.1 },
    ],
  },

  // 2: Dawn Flute Loop — gentle morning flute motif
  {
    droneRoot: 146.83,
    droneFifth: 220.0,
    notes: [
      { freq: N.D4, dur: 0.95, glide: 0.07 },
      { freq: N.E4, dur: 0.65, glide: 0.08 },
      { freq: N.G4, dur: 1.15, glide: 0.1, vib: 0.8 },
      { freq: N.A4, dur: 1.4, glide: 0.11, vib: 0.9 },
      { freq: N.B4, dur: 0.9, glide: 0.09 },
      { freq: N.A4, dur: 1.15, glide: 0.1 },
      { freq: N.G4, dur: 0.95, glide: 0.1 },
      { freq: N.E4, dur: 1.25, glide: 0.12, vib: 0.7 },
      { freq: N.R, dur: 0.6 },

      { freq: N.A4, dur: 0.9, glide: 0.08 },
      { freq: N.C5, dur: 1.05, glide: 0.11, vib: 0.8 },
      { freq: N.D5, dur: 1.45, glide: 0.12, vib: 1.0 },
      { freq: N.E5, dur: 1.05, glide: 0.1 },
      { freq: N.D5, dur: 0.8, glide: 0.08 },
      { freq: N.C5, dur: 0.9, glide: 0.1 },
      { freq: N.B4, dur: 0.95, glide: 0.09 },
      { freq: N.A4, dur: 1.25, glide: 0.11, vib: 0.8 },
      { freq: N.G4, dur: 0.85, glide: 0.09 },
      { freq: N.E4, dur: 0.95, glide: 0.1 },
      { freq: N.D4, dur: 1.9, glide: 0.14, vib: 1.0 },
      { freq: N.R, dur: 0.95 },
    ],
  },
];

type AudioCtxConstructor = typeof AudioContext;

function createReverbImpulse(ctx: AudioContext, seconds = 2.4, decay = 2.7): AudioBuffer {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const impulse = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch += 1) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i += 1) {
      const env = Math.pow(1 - i / length, decay);
      data[i] = (Math.random() * 2 - 1) * env * 0.65;
    }
  }
  return impulse;
}

function createNoiseBuffer(ctx: AudioContext, seconds = 2): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

export class BansuriSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private fluteGain: GainNode | null = null;
  private breathGain: GainNode | null = null;
  private breathFilter: BiquadFilterNode | null = null;
  private droneGain: GainNode | null = null;
  private osc1: OscillatorNode | null = null;
  private osc2: OscillatorNode | null = null;
  private osc3: OscillatorNode | null = null;
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private vibGain1: GainNode | null = null;
  private vibGain2: GainNode | null = null;
  private vibGain3: GainNode | null = null;
  private timer: number | null = null;
  private activeTrack = 0;
  private noteIndex = 0;
  private running = false;
  private lastFreq = N.D4;

  private ensureContext(): AudioContext | null {
    if (this.ctx) return this.ctx;
    if (typeof window === 'undefined') return null;

    const AudioCtx: AudioCtxConstructor | undefined =
      window.AudioContext || (window as unknown as { webkitAudioContext?: AudioCtxConstructor }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    // Master output with gentle limiter
    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -16;
    compressor.ratio.value = 3;
    masterGain.connect(compressor);
    compressor.connect(ctx.destination);
    this.masterGain = masterGain;

    // Warm reverb & subtle courtyard echo bus
    const reverb = ctx.createConvolver();
    reverb.buffer = createReverbImpulse(ctx);
    const reverbWet = ctx.createGain();
    reverbWet.gain.value = 0.34;
    reverb.connect(reverbWet);
    reverbWet.connect(masterGain);

    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.38;
    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.value = 1350;
    const delayFeedback = ctx.createGain();
    delayFeedback.gain.value = 0.32;
    const delayWet = ctx.createGain();
    delayWet.gain.value = 0.24;
    delay.connect(delayFilter);
    delayFilter.connect(delayFeedback);
    delayFeedback.connect(delay);
    delayFilter.connect(delayWet);
    delayWet.connect(masterGain);

    // Flute warmth bus
    const fluteFilter = ctx.createBiquadFilter();
    fluteFilter.type = 'lowpass';
    fluteFilter.frequency.value = 1750;
    fluteFilter.Q.value = 0.8;

    const fluteGain = ctx.createGain();
    fluteGain.gain.value = 0.0001;

    fluteGain.connect(fluteFilter);
    fluteFilter.connect(masterGain);
    fluteFilter.connect(reverb);
    fluteFilter.connect(delay);
    this.fluteGain = fluteGain;

    // Oscillators (fundamental + hollow 2nd & faint 3rd bamboo harmonics)
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    const g1 = ctx.createGain();
    g1.gain.value = 0.56;

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    const g2 = ctx.createGain();
    g2.gain.value = 0.13;

    const osc3 = ctx.createOscillator();
    osc3.type = 'triangle';
    const g3 = ctx.createGain();
    g3.gain.value = 0.032;

    osc1.frequency.value = this.lastFreq;
    osc2.frequency.value = this.lastFreq * 2;
    osc3.frequency.value = this.lastFreq * 3;

    osc1.connect(g1);
    osc2.connect(g2);
    osc3.connect(g3);
    g1.connect(fluteGain);
    g2.connect(fluteGain);
    g3.connect(fluteGain);

    // Vibrato LFO
    const vibOsc = ctx.createOscillator();
    vibOsc.type = 'sine';
    vibOsc.frequency.value = 5.1;

    const vibGain1 = ctx.createGain();
    const vibGain2 = ctx.createGain();
    const vibGain3 = ctx.createGain();
    vibGain1.gain.value = 0;
    vibGain2.gain.value = 0;
    vibGain3.gain.value = 0;

    vibOsc.connect(vibGain1);
    vibOsc.connect(vibGain2);
    vibOsc.connect(vibGain3);
    vibGain1.connect(osc1.frequency);
    vibGain2.connect(osc2.frequency);
    vibGain3.connect(osc3.frequency);

    // Bamboo breath noise
    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = createNoiseBuffer(ctx);
    noiseSource.loop = true;

    const breathFilter = ctx.createBiquadFilter();
    breathFilter.type = 'bandpass';
    breathFilter.frequency.value = this.lastFreq * 1.45;
    breathFilter.Q.value = 4.6;

    const breathGain = ctx.createGain();
    breathGain.gain.value = 0.0001;

    noiseSource.connect(breathFilter);
    breathFilter.connect(breathGain);
    breathGain.connect(fluteFilter);

    // Soft tanpura drone (Sa + Pa undertone)
    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = 460;

    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.0001;

    const droneOsc1 = ctx.createOscillator();
    droneOsc1.type = 'triangle';
    droneOsc1.frequency.value = 146.83;
    const d1Gain = ctx.createGain();
    d1Gain.gain.value = 0.55;

    const droneOsc2 = ctx.createOscillator();
    droneOsc2.type = 'sine';
    droneOsc2.frequency.value = 220.0;
    const d2Gain = ctx.createGain();
    d2Gain.gain.value = 0.35;

    droneOsc1.connect(d1Gain);
    droneOsc2.connect(d2Gain);
    d1Gain.connect(droneFilter);
    d2Gain.connect(droneFilter);
    droneFilter.connect(droneGain);
    droneGain.connect(masterGain);
    droneGain.connect(reverb);

    osc1.start();
    osc2.start();
    osc3.start();
    vibOsc.start();
    noiseSource.start();
    droneOsc1.start();
    droneOsc2.start();

    this.osc1 = osc1;
    this.osc2 = osc2;
    this.osc3 = osc3;
    this.vibGain1 = vibGain1;
    this.vibGain2 = vibGain2;
    this.vibGain3 = vibGain3;
    this.breathFilter = breathFilter;
    this.breathGain = breathGain;
    this.droneOsc1 = droneOsc1;
    this.droneOsc2 = droneOsc2;
    this.droneGain = droneGain;

    return ctx;
  }

  public start(trackIndex: number) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !this.droneGain) return;

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const score = FLUTE_SCORES[trackIndex % FLUTE_SCORES.length];
    if (this.droneOsc1 && this.droneOsc2) {
      const now = ctx.currentTime;
      this.droneOsc1.frequency.setTargetAtTime(score.droneRoot, now, 0.25);
      this.droneOsc2.frequency.setTargetAtTime(score.droneFifth, now, 0.25);
    }

    if (this.running && this.activeTrack === trackIndex) return;

    this.clearTimer();
    if (this.activeTrack !== trackIndex) {
      this.noteIndex = 0;
    }
    this.activeTrack = trackIndex;
    this.running = true;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.42, now, 0.16);
    this.droneGain.gain.cancelScheduledValues(now);
    this.droneGain.gain.setTargetAtTime(0.055, now, 0.6);

    this.scheduleNext();
  }

  public switchTrack(trackIndex: number) {
    if (!this.running) {
      this.activeTrack = trackIndex;
      this.noteIndex = 0;
      return;
    }
    this.activeTrack = trackIndex;
    this.noteIndex = 0;
    const score = FLUTE_SCORES[trackIndex % FLUTE_SCORES.length];
    if (this.ctx && this.droneOsc1 && this.droneOsc2) {
      const now = this.ctx.currentTime;
      this.droneOsc1.frequency.setTargetAtTime(score.droneRoot, now, 0.2);
      this.droneOsc2.frequency.setTargetAtTime(score.droneFifth, now, 0.2);
    }
    this.clearTimer();
    this.scheduleNext();
  }

  private scheduleNext() {
    if (!this.running || !this.ctx || !this.fluteGain || !this.breathGain || !this.breathFilter) {
      return;
    }
    const score = FLUTE_SCORES[this.activeTrack % FLUTE_SCORES.length];
    const note = score.notes[this.noteIndex % score.notes.length];
    this.noteIndex = (this.noteIndex + 1) % score.notes.length;

    const now = this.ctx.currentTime;
    const { osc1, osc2, osc3, vibGain1, vibGain2, vibGain3 } = this;

    if (note.freq <= 0) {
      // Gentle breath rest
      this.fluteGain.gain.cancelScheduledValues(now);
      this.fluteGain.gain.setTargetAtTime(0.0001, now, 0.12);
      this.breathGain.gain.cancelScheduledValues(now);
      this.breathGain.gain.setTargetAtTime(0.0001, now, 0.08);
      if (vibGain1 && vibGain2 && vibGain3) {
        vibGain1.gain.setTargetAtTime(0, now, 0.06);
        vibGain2.gain.setTargetAtTime(0, now, 0.06);
        vibGain3.gain.setTargetAtTime(0, now, 0.06);
      }
    } else {
      const glide = note.glide ?? 0.09;
      const targetFreq = note.freq;
      if (osc1 && osc2 && osc3) {
        osc1.frequency.cancelScheduledValues(now);
        osc2.frequency.cancelScheduledValues(now);
        osc3.frequency.cancelScheduledValues(now);
        osc1.frequency.setValueAtTime(this.lastFreq, now);
        osc2.frequency.setValueAtTime(this.lastFreq * 2, now);
        osc3.frequency.setValueAtTime(this.lastFreq * 3, now);
        osc1.frequency.exponentialRampToValueAtTime(targetFreq, now + glide);
        osc2.frequency.exponentialRampToValueAtTime(targetFreq * 2, now + glide);
        osc3.frequency.exponentialRampToValueAtTime(targetFreq * 3, now + glide);
      }
      this.lastFreq = targetFreq;

      this.breathFilter.frequency.setTargetAtTime(targetFreq * 1.45, now, 0.06);

      // Soft airy attack puff fading into warm sustained bamboo tone
      this.fluteGain.gain.cancelScheduledValues(now);
      this.fluteGain.gain.setTargetAtTime(0.42, now, 0.085);
      this.fluteGain.gain.setTargetAtTime(0.32, now + Math.max(0.18, note.dur * 0.65), 0.18);

      this.breathGain.gain.cancelScheduledValues(now);
      this.breathGain.gain.setTargetAtTime(0.048, now, 0.045);
      this.breathGain.gain.setTargetAtTime(0.022, now + 0.14, 0.09);

      // Expressive delayed vibrato bloom on longer notes
      if (vibGain1 && vibGain2 && vibGain3) {
        const vibAmount = (note.vib ?? 0) * (targetFreq * 0.0085);
        vibGain1.gain.cancelScheduledValues(now);
        vibGain2.gain.cancelScheduledValues(now);
        vibGain3.gain.cancelScheduledValues(now);
        vibGain1.gain.setTargetAtTime(0, now, 0.05);
        vibGain2.gain.setTargetAtTime(0, now, 0.05);
        vibGain3.gain.setTargetAtTime(0, now, 0.05);
        if (vibAmount > 0 && note.dur >= 0.9) {
          vibGain1.gain.setTargetAtTime(vibAmount, now + 0.24, 0.2);
          vibGain2.gain.setTargetAtTime(vibAmount * 2, now + 0.24, 0.2);
          vibGain3.gain.setTargetAtTime(vibAmount * 3, now + 0.24, 0.2);
        }
      }
    }

    this.timer = window.setTimeout(() => this.scheduleNext(), Math.max(120, note.dur * 1000));
  }

  private clearTimer() {
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
  }

  public stop() {
    this.running = false;
    this.clearTimer();
    if (!this.ctx || !this.masterGain || !this.fluteGain || !this.breathGain || !this.droneGain) {
      return;
    }
    const now = this.ctx.currentTime;
    this.fluteGain.gain.cancelScheduledValues(now);
    this.breathGain.gain.cancelScheduledValues(now);
    this.droneGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.cancelScheduledValues(now);
    this.fluteGain.gain.setTargetAtTime(0.0001, now, 0.08);
    this.breathGain.gain.setTargetAtTime(0.0001, now, 0.06);
    this.droneGain.gain.setTargetAtTime(0.0001, now, 0.14);
    this.masterGain.gain.setTargetAtTime(0.0001, now, 0.14);
  }

  public destroy() {
    this.stop();
    const ctx = this.ctx;
    this.ctx = null;
    this.osc1 = null;
    this.osc2 = null;
    this.osc3 = null;
    this.droneOsc1 = null;
    this.droneOsc2 = null;
    if (ctx) {
      window.setTimeout(() => {
        void ctx.close().catch(() => {});
      }, 260);
    }
  }
}
