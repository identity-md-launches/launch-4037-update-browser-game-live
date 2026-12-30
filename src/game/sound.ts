// Every sound is made here from oscillators and noise: rain on the window, the hum of
// the live wire, the tune in music.ts, and an effect for each thing that happens. All
// of it goes through one gentle limiter to the kit's output.
import type { Kit } from '../platform/kit/types';
import { Music } from './music';

export type SoundName = 'step' | 'turn' | 'refuse' | 'undo' | 'restart' | 'solve' | 'switch' | 'blocked' | 'spoiled' | 'deal' | 'sweep' | 'fizz' | 'thunder' | 'finish';

export interface Sound {
  /** pan is where on the board it happened, from left (-1) to right (1). */
  play(name: SoundName, pan?: number): void;
  /** A bulb lights: each one that burns rings a note higher. */
  ring(burning: number, pan: number): void;
  /** Pikachu's cheer. */
  cheer(): void;
  /** Take up a level's tune. */
  level(index: number): void;
  /** lit is the share of bulbs that burn, live how much of the board carries the spark, both 0 to 1. */
  update(dt: number, lit: number, live: number): void;
}

const ROOT = 196; // G below middle C
const note = (steps: number): number => ROOT * Math.pow(2, steps / 12);
const SCALE: readonly number[] = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;

  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -14;
  limiter.knee.value = 12;
  limiter.ratio.value = 5;
  limiter.attack.value = 0.004;
  limiter.release.value = 0.18;
  limiter.connect(out);

  /** Noise that loops without a seam: its end is faded into its start. */
  const hissOf = (seconds: number, channels: number): AudioBuffer => {
    const length = Math.floor(ctx.sampleRate * seconds);
    const blend = Math.floor(ctx.sampleRate * 0.1);
    const buffer = ctx.createBuffer(channels, length, ctx.sampleRate);
    for (let channel = 0; channel < channels; channel += 1) {
      const data = buffer.getChannelData(channel);
      for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
      for (let i = 0; i < blend; i += 1) data[length - blend + i] = data[length - blend + i] * (1 - i / blend) + data[i] * (i / blend);
    }
    return buffer;
  };

  // A small wooden room.
  const seconds = 1.7;
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    let dull = 0;
    for (let i = 0; i < data.length; i += 1) {
      const t = i / data.length;
      dull += ((Math.random() * 2 - 1) - dull) * (0.75 - t * 0.55);
      data[i] = dull * Math.pow(1 - t, 3.6);
    }
  }
  const room = ctx.createConvolver();
  room.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.34;
  room.connect(wet).connect(limiter);
  const bus = ctx.createGain();
  bus.gain.value = 0.9;
  bus.connect(limiter);
  bus.connect(room);
  /** The tune has its own fader, so a cheer or a fanfare can lean on it. */
  const stage = ctx.createGain();
  stage.connect(bus);

  const hiss = hissOf(1, 1);

  // The live wire: a mains hum with a little fizz on top.
  const hum = ctx.createGain();
  hum.gain.value = 0;
  hum.connect(limiter);
  const low = ctx.createBiquadFilter();
  low.type = 'lowpass';
  low.frequency.value = 320;
  low.connect(hum);
  for (const [frequency, level] of [[98, 0.5], [98.6, 0.35], [196, 0.2]]) {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = frequency;
    const gain = ctx.createGain();
    gain.gain.value = level;
    osc.connect(gain).connect(low);
    osc.start();
  }

  // Rain: a soft wash that swells and thins, with single drops on the glass over it.
  const wash = ctx.createBufferSource();
  wash.buffer = hissOf(4.3, 2);
  wash.loop = true;
  const washLow = ctx.createBiquadFilter();
  washLow.type = 'lowpass';
  washLow.frequency.value = 1900;
  washLow.Q.value = 0.3;
  const washHigh = ctx.createBiquadFilter();
  washHigh.type = 'highpass';
  washHigh.frequency.value = 340;
  const rain = ctx.createGain();
  rain.gain.value = 0;
  wash.connect(washLow).connect(washHigh).connect(rain).connect(limiter);
  wash.start();

  const placed = (node: AudioNode, pan: number, to: AudioNode): void => {
    if (pan === 0) { node.connect(to); return; }
    const panner = ctx.createStereoPanner();
    panner.pan.value = Math.max(-1, Math.min(1, pan));
    node.connect(panner).connect(to);
  };
  const tone = (frequency: number, at: number, length: number, level: number, type: OscillatorType, slideTo = frequency, pan = 0, to: AudioNode = bus, attack = 0.006): void => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, at);
    if (slideTo !== frequency) osc.frequency.exponentialRampToValueAtTime(slideTo, at + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(level, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(gain);
    placed(gain, pan, to);
    osc.start(at);
    osc.stop(at + length + 0.02);
  };
  const tick = (at: number, length: number, level: number, frequency: number, q: number, pan = 0, to: AudioNode = bus): void => {
    const source = ctx.createBufferSource();
    source.buffer = hiss;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.value = frequency;
    band.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(level, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    source.connect(band).connect(gain);
    placed(gain, pan, to);
    source.start(at, Math.random() * 0.5, length + 0.02);
  };
  /** Noise that rises and falls: a sweep of tiles, a roll of thunder. */
  const swell = (at: number, rise: number, fall: number, level: number, from: number, to: number, type: BiquadFilterType): void => {
    const source = ctx.createBufferSource();
    source.buffer = hiss;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = 0.8;
    filter.frequency.setValueAtTime(from, at);
    filter.frequency.exponentialRampToValueAtTime(to, at + rise + fall);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(level, at + rise);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + rise + fall);
    source.connect(filter).connect(gain).connect(bus);
    source.start(at);
    source.stop(at + rise + fall + 0.05);
  };
  /** A plucked bar: the note and a bright partial that dies first. */
  const pluck = (steps: number, at: number, level: number, pan = 0, to: AudioNode = bus): void => {
    tone(note(steps), at, 1.1, level, 'sine', undefined, pan, to);
    tone(note(steps) * 3.01, at, 0.22, level * 0.3, 'sine', undefined, pan, to);
  };
  /** One small bright syllable: a buzz through two mouth shapes. */
  const syllable = (at: number, length: number, from: number, to: number, mouth: readonly [number, number]): void => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(from, at);
    osc.frequency.linearRampToValueAtTime(to, at + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(0.5, at + 0.02);
    gain.gain.setValueAtTime(0.5, at + length * 0.6);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    for (const frequency of mouth) {
      const band = ctx.createBiquadFilter();
      band.type = 'bandpass';
      band.frequency.value = frequency;
      band.Q.value = 7;
      osc.connect(band).connect(gain);
    }
    placed(gain, -0.3, bus);
    osc.start(at);
    osc.stop(at + length + 0.02);
  };

  const music = new Music({
    pluck: (steps, at, level, pan) => pluck(steps, at, level, pan, stage),
    chord: (steps, at, length, level) => {
      for (const step of steps) {
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.value = note(step);
        osc.detune.value = (Math.random() - 0.5) * 9;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0, at);
        gain.gain.linearRampToValueAtTime(level, at + length * 0.3);
        gain.gain.linearRampToValueAtTime(level * 0.7, at + length * 0.7);
        gain.gain.linearRampToValueAtTime(0, at + length);
        osc.connect(gain).connect(stage);
        osc.start(at);
        osc.stop(at + length + 0.02);
      }
    },
    bass: (steps, at, length, level) => tone(note(steps), at, length, level, 'triangle', undefined, 0, stage, 0.02),
    bell: (steps, at, level, pan) => { tone(note(steps), at, 1.4, level, 'sine', undefined, pan, stage); tone(note(steps) * 2.76, at, 0.5, level * 0.3, 'sine', undefined, pan, stage); },
    brush: (at, level) => tick(at, 0.07, level, 6200, 0.8, 0.2, stage),
  });

  let clock = 0;
  let nextDrop = 0;

  return {
    play(name, pan = 0) {
      const t = ctx.currentTime;
      const side = pan * 0.6;
      switch (name) {
        case 'step':
          tick(t, 0.03, 0.12, 2600, 2, side);
          break;
        case 'turn': {
          // No two clicks quite the same, as with any real tile.
          const loose = 0.92 + Math.random() * 0.16;
          tick(t, 0.04, 0.5, 1500 * loose, 1.4, side);
          tick(t + 0.075, 0.05, 0.65, 620 * loose, 1.2, side);
          tone(150 * loose, t + 0.07, 0.09, 0.22, 'triangle', 90, side);
          break;
        }
        case 'switch':
          tick(t, 0.05, 0.6, 900, 1.6, side);
          tone(110, t, 0.16, 0.3, 'triangle', 62, side);
          for (let i = 0; i < 3; i += 1) tick(t + 0.08 + i * 0.035, 0.04, 0.45, 1300 - i * 260, 1.6, side);
          tone(330, t + 0.09, 0.14, 0.08, 'triangle', 440, side);
          tick(t + 0.03, 0.26, 0.22, 3600, 3, side);
          break;
        case 'blocked':
          tick(t + 0.12, 0.16, 0.35, 2400, 5, side);
          tone(233, t + 0.12, 0.2, 0.09, 'sawtooth', 116, side);
          break;
        case 'spoiled':
          tone(155, t, 0.42, 0.15, 'sawtooth', 146, side);
          tone(164, t, 0.42, 0.15, 'sawtooth', 155, side);
          tick(t, 0.2, 0.3, 700, 2, side);
          swell(t + 0.05, 0.1, 0.9, 0.09, 5200, 2600, 'bandpass');
          break;
        case 'refuse':
          tone(130, t, 0.1, 0.22, 'square', 98, side);
          tick(t, 0.05, 0.3, 380, 1, side);
          break;
        case 'undo':
          tick(t, 0.04, 0.4, 700, 1.4);
          tick(t + 0.07, 0.04, 0.4, 1500, 1.4);
          tone(420, t, 0.13, 0.1, 'triangle', 280);
          break;
        case 'restart':
          for (let i = 0; i < 5; i += 1) tick(t + i * 0.045, 0.05, 0.4, 1700 - i * 240, 1.4);
          tone(520, t, 0.3, 0.12, 'triangle', 170);
          break;
        case 'deal':
          tick(t, 0.05, 0.17 + Math.random() * 0.1, 520 + Math.random() * 500, 1.3, side);
          break;
        case 'sweep':
          swell(t, 0.28, 0.4, 0.16, 500, 2400, 'bandpass');
          break;
        case 'fizz':
          for (let i = 0; i < 3; i += 1) tick(t + i * 0.03 + Math.random() * 0.02, 0.025, 0.05 + Math.random() * 0.05, 3200 + Math.random() * 2600, 2.5, side);
          break;
        case 'thunder':
          swell(t + 1.2, 0.5, 3.6, 0.32, 170, 60, 'lowpass');
          swell(t + 2.1, 0.3, 2.4, 0.2, 130, 50, 'lowpass');
          break;
        case 'finish': {
          const home = music.home;
          [0, 7, 12, 16, 19, 24, 28, 31].forEach((steps, i) => pluck(steps + home, t + 0.1 + i * 0.11, 0.2, i * 0.12 - 0.4));
          [-12, 0, 4, 7, 12].forEach((steps) => tone(note(steps + home), t + 1, 3.4, 0.1, 'triangle', undefined, 0, bus, 0.05));
          break;
        }
        default: {
          const home = music.home;
          stage.gain.setTargetAtTime(0.35, t, 0.05);
          stage.gain.setTargetAtTime(1, t + 1.7, 0.4);
          [0, 4, 7, 12, 16, 19, 24].forEach((steps, i) => pluck(steps + 12 + home, t + i * 0.075, 0.2, i * 0.14 - 0.42));
          [-12, 0, 4, 7, 12].forEach((steps) => tone(note(steps + home), t + 0.55, 1.9, 0.1, 'triangle'));
        }
      }
    },
    ring(burning, pan) {
      const t = ctx.currentTime;
      pluck(SCALE[Math.min(SCALE.length - 1, 2 + burning)] + 12 + music.home, t, 0.28, pan * 0.6);
      tick(t, 0.12, 0.3, 5200, 3, pan * 0.6);
    },
    cheer() {
      const t = ctx.currentTime + 0.12;
      const pi: readonly [number, number] = [420, 2900];
      const ka: readonly [number, number] = [980, 1750];
      const chu: readonly [number, number] = [460, 1350];
      syllable(t, 0.11, 640, 700, pi);
      syllable(t + 0.15, 0.12, 600, 640, ka);
      syllable(t + 0.4, 0.11, 700, 780, pi);
      syllable(t + 0.55, 0.12, 660, 720, ka);
      syllable(t + 0.71, 0.46, 640, 900, chu);
    },
    level(index) { music.level(index); },
    update(dt, lit, live) {
      if (ctx.state !== 'running') return;
      const now = ctx.currentTime;
      clock += dt;
      hum.gain.setTargetAtTime(0.01 + live * 0.02, now, 0.12);
      rain.gain.setTargetAtTime(0.026 + Math.sin(clock * 0.21) * 0.008 + Math.sin(clock * 0.083) * 0.006, now, 0.6);
      if (nextDrop < now) nextDrop = now;
      while (nextDrop < now + 0.1 + dt) {
        const high = 900 + Math.random() * 2200;
        const pan = 0.2 + Math.random() * 0.7;
        tick(nextDrop, 0.03, 0.03 + Math.random() * 0.05, high, 6, pan);
        if (Math.random() < 0.3) tone(high * 0.7, nextDrop, 0.05, 0.012, 'sine', high * 0.45, pan);
        nextDrop += 0.05 + Math.random() * 0.5;
      }
      // Look a little ahead, so a slow frame never drops a note.
      music.update(now, 0.12 + dt, lit, live);
    },
  };
}
