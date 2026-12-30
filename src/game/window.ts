// Moonlight through a window the rain runs down. It is a real light with the panes
// as its slide, so it lies across the bench, the board and everything on them.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

const SIZE = 256;
const DROPS = 54;
const POWER = 1150;
/** Seconds between redraws of the slide. */
const REDRAW = 1 / 15;

interface Drop { x: number; y: number; speed: number; size: number; hold: number }

export class RainWindow {
  readonly light: THREE.SpotLight;
  private readonly kit: Kit;
  private readonly texture: THREE.CanvasTexture;
  private readonly pen: CanvasRenderingContext2D;
  private readonly drops: Drop[] = [];
  private since = 0;
  private flash = -1;

  constructor(kit: Kit) {
    this.kit = kit;
    const canvas = kit.canvas2d(SIZE, SIZE);
    this.pen = canvas.getContext('2d') as CanvasRenderingContext2D;
    this.texture = new THREE.CanvasTexture(canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.light = new THREE.SpotLight(0x74b0ff, POWER, 60, 0.42, 0.25, 2);
    this.light.position.set(13, 13, -13);
    this.light.target.position.set(0.6, 0, -0.4);
    this.light.map = this.texture;
    for (let i = 0; i < DROPS; i += 1) this.drops.push({ x: Math.random(), y: Math.random(), speed: 0, size: 2 + Math.random() * 3.4, hold: Math.random() * 3 });
    this.draw();
  }

  /** A pale flutter, twice, as far lightning is. */
  flicker(): void {
    this.flash = 0;
  }

  update(dt: number, calm: boolean): void {
    let boost = 1;
    if (this.flash >= 0) {
      this.flash += dt;
      const t = this.flash;
      boost += (Math.exp(-t * 7) * 1.5 + (t > 0.22 ? Math.exp(-(t - 0.22) * 4) * 1.1 : 0)) * Math.min(1, t * 14);
      if (t > 1.6) this.flash = -1;
    }
    this.light.intensity = POWER * (calm ? 1 : boost);
    if (calm || this.kit.quality === 'low') return;
    this.since += dt;
    if (this.since < REDRAW) return;
    for (const drop of this.drops) {
      drop.hold -= this.since;
      if (drop.hold > 0) continue;
      // A drop hangs, then runs, and stops again part of the way down.
      drop.speed = Math.min(0.5, drop.speed + this.since * (0.2 + drop.size * 0.12));
      drop.y += drop.speed * this.since;
      drop.x += (Math.random() - 0.5) * 0.004;
      if (Math.random() < this.since * 1.4) { drop.speed = 0; drop.hold = Math.random() * 2.2; }
      if (drop.y > 1.05) { drop.y = -0.05; drop.x = Math.random(); drop.speed = 0; drop.size = 2 + Math.random() * 3.4; }
    }
    this.since = 0;
    this.draw();
  }

  private draw(): void {
    const ctx = this.pen;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, SIZE, SIZE);
    // Three panes by four, soft at the edges because the window is far from the bench.
    const wide = 48;
    const tall = 42;
    const bar = 14;
    for (let row = 0; row < 4; row += 1) {
      for (let column = 0; column < 3; column += 1) {
        const x = SIZE / 2 + (column - 1.5) * (wide + bar) + bar / 2;
        const y = SIZE / 2 + (row - 2) * (tall + bar) + bar / 2;
        for (let edge = 0; edge < 5; edge += 1) {
          const v = 40 + edge * 38;
          ctx.fillStyle = `rgb(${v}, ${v}, ${v})`;
          ctx.fillRect(x + edge, y + edge, wide - edge * 2, tall - edge * 2);
        }
      }
    }
    // Each drop is a dark lens with a bright foot, and leaves a thin trail.
    ctx.globalCompositeOperation = 'multiply';
    for (const drop of this.drops) {
      const x = drop.x * SIZE;
      const y = drop.y * SIZE;
      ctx.fillStyle = 'rgba(60, 70, 90, 0.35)';
      ctx.fillRect(x - drop.size * 0.35, y - 34, drop.size * 0.7, 34);
      ctx.fillStyle = 'rgba(40, 46, 60, 0.75)';
      ctx.beginPath();
      ctx.arc(x, y, drop.size, 0, Math.PI * 2);
      ctx.fill();
    }
    this.texture.needsUpdate = true;
  }
}
