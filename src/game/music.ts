// The tune under the game, written by rule as it plays: a music box over soft chords
// and a low bass. Each level has its own key, chords and motif, always the same ones,
// and the parts come in one by one as the bulbs light.
import { makeRng } from './textures';

export interface Band {
  /** A plucked note: how loud, and where from left (-1) to right (1). */
  pluck(steps: number, at: number, level: number, pan: number): void;
  chord(steps: readonly number[], at: number, length: number, level: number): void;
  bass(steps: number, at: number, length: number, level: number): void;
  bell(steps: number, at: number, level: number, pan: number): void;
  brush(at: number, level: number): void;
}

/** Chords as steps above the key: the bass note, then the three notes over it. */
type Chord = readonly [number, number, number, number];
const HOME: Chord = [-12, 0, 4, 7];
const SIXTH: Chord = [-15, 0, 4, 9];
const FOURTH: Chord = [-19, 0, 5, 9];
const FIFTH: Chord = [-17, 2, 7, 11];
const SECOND: Chord = [-22, 2, 5, 9];
const THIRD: Chord = [-20, -1, 4, 7];
const ROUNDS: ReadonlyArray<readonly Chord[]> = [
  [HOME, SIXTH, FOURTH, FIFTH],
  [HOME, FOURTH, SECOND, FIFTH],
  [SIXTH, FOURTH, HOME, FIFTH],
  [HOME, THIRD, FOURTH, FOURTH],
  [SECOND, FIFTH, HOME, SIXTH],
];
const KEYS: readonly number[] = [0, -2, 3, -4, 1, 5, -3, 0];
const PENTATONIC: readonly number[] = [-5, -3, 0, 2, 4, 7, 9, 12, 14, 16, 19];
const EIGHTHS = 8;
/** Bars in a full turn of the tune: motif, answer, bridge, motif, then room to think. */
const FORM: ReadonlyArray<'motif' | 'answer' | 'bridge' | 'rest'> = ['motif', 'answer', 'motif', 'bridge', 'motif', 'answer', 'rest', 'rest'];

interface Phrase { readonly at: number; readonly degree: number }

export class Music {
  private readonly band: Band;
  private next = 0;
  private beat = 0;
  private tonic = 0;
  private round: readonly Chord[] = ROUNDS[0];
  private eighth = 0.36;
  private motif: Phrase[] = [];
  private answer: Phrase[] = [];
  private bridge: Phrase[] = [];

  constructor(band: Band) {
    this.band = band;
    this.level(0);
  }

  /** The key now, in steps, so effects can be in tune with it. */
  get home(): number { return this.tonic; }

  /** Take up another level's tune, from its first bar. */
  level(index: number): void {
    const rand = makeRng(977 + index * 131);
    this.tonic = KEYS[index % KEYS.length];
    this.round = ROUNDS[index % ROUNDS.length];
    this.eighth = 0.37 - (index % 4) * 0.018;
    const phrase = (start: number, dense: number): Phrase[] => {
      const out: Phrase[] = [];
      let degree = start;
      for (let at = 0; at < EIGHTHS; at += 1) {
        const chance = at === 0 ? 0.95 : at % 4 === 0 ? 0.8 : at % 2 === 0 ? dense : dense * 0.55;
        if (rand() > chance) continue;
        out.push({ at, degree });
        degree += Math.floor(rand() * 5) - 2;
        if (degree < 2) degree = 3;
        if (degree > 8) degree = 6;
      }
      return out;
    };
    this.motif = phrase(4, 0.6);
    // The answer starts as the motif did and ends another way.
    this.answer = [...this.motif.filter((note) => note.at < 4), ...phrase(5, 0.5).filter((note) => note.at >= 4)];
    this.bridge = phrase(7, 0.45);
    this.beat = 0;
  }

  /** Write whatever falls due before a moment a little ahead of now. */
  update(now: number, ahead: number, lit: number, live: number): void {
    if (this.next < now) this.next = now + 0.05;
    while (this.next < now + ahead) {
      this.write(this.next, lit, live);
      this.next += this.eighth;
      this.beat += 1;
    }
  }

  private write(at: number, lit: number, live: number): void {
    const place = this.beat % EIGHTHS;
    const bar = Math.floor(this.beat / EIGHTHS);
    const chord = this.round[bar % this.round.length];
    const length = this.eighth * EIGHTHS;
    const { band, tonic } = this;
    if (place === 0) {
      band.chord([chord[1] + tonic, chord[2] + tonic, chord[3] + tonic], at, length * 1.12, 0.03 + lit * 0.014);
      band.bass(chord[0] + tonic, at, length * 0.8, 0.1 + lit * 0.03);
    }
    if (place === 5 && lit > 0.2) band.bass(chord[0] + 12 + tonic, at, this.eighth * 2, 0.045);

    const part = FORM[bar % FORM.length];
    const phrase = part === 'motif' ? this.motif : part === 'answer' ? this.answer : part === 'bridge' ? this.bridge : [];
    for (const { at: when, degree } of phrase) {
      if (when !== place) continue;
      let steps = PENTATONIC[degree];
      // On the strong beats the tune leans on the chord.
      if (place % 4 === 0) steps = nearest(steps, chord);
      band.pluck(steps + tonic + 12, at + Math.random() * 0.012, 0.06 + lit * 0.025, Math.sin(this.beat * 1.7) * 0.35);
    }
    // More bulbs, more music: a broken chord, bells on the off beats, a brush.
    if (lit > 0.3 && place % 2 === 1) band.pluck(chord[1 + ((place >> 1) + bar) % 3] + tonic, at, 0.018 + lit * 0.024, -0.4);
    if (lit > 0.6 && (place === 3 || place === 6)) band.bell(chord[1 + (bar + place) % 3] + tonic + 24, at, 0.014 + lit * 0.01, 0.45);
    if (live > 0.12 && place % 2 === 0) band.brush(at, (place % 4 === 2 ? 0.05 : 0.022) * Math.min(1, live * 2.4));
  }
}

function nearest(steps: number, chord: Chord): number {
  let best = steps;
  let gap = 99;
  for (let octave = -12; octave <= 24; octave += 12) {
    for (let i = 1; i < 4; i += 1) {
      const away = Math.abs(chord[i] + octave - steps);
      if (away < gap) { gap = away; best = chord[i] + octave; }
    }
  }
  return best;
}
