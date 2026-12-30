// The one thing the game draws over the scene: a card that names a level as it opens
// and says how well it went when it is lit. It stands at the top of the room the kit
// leaves free, wherever that is, and is gone in a couple of seconds.
import type { HudLayout, Kit } from '../platform/kit/types';

const FONT = "'Rubik', 'Segoe UI', system-ui, sans-serif";
const FADE = 0.22;

interface Card { over: string; title: string; under: string; marks: number; age: number; full: number }

/** Marks out of three for a board: three for the fewest turns there are. */
export const MARKS = 3;

export class Overlay {
  private readonly kit: Kit;
  private card: Card | null = null;
  /**
   * What the last card covered, to be wiped before the next. Only that is cleared, never the whole canvas:
   * after a full clear Chromium can hand back an old buffer with a card still on it.
   */
  private box: readonly [number, number, number, number] | null = null;

  constructor(kit: Kit) {
    this.kit = kit;
  }

  level(number: number, of: number, name: string): void {
    this.card = { over: `Level ${number} of ${of}`, title: name, under: '', marks: -1, age: 0, full: 2.2 };
  }

  /** marks is how many of the three small bulbs are lit. */
  lit(title: string, under: string, marks: number): void {
    this.card = { over: '', title, under, marks, age: 0, full: 2 };
  }

  clear(): void {
    this.card = null;
  }

  update(dt: number, calm: boolean): void {
    const { canvas } = this.kit.hud;
    const ctx = canvas.getContext('2d') as CanvasRenderingContext2D | null;
    if (!ctx) return;
    if (this.box) { ctx.clearRect(this.box[0], this.box[1], this.box[2], this.box[3]); this.box = null; }
    const { card } = this;
    if (!card) return;
    card.age += dt;
    if (card.age >= card.full) { this.card = null; return; }
    const shown = Math.min(1, card.age / FADE, (card.full - card.age) / FADE);
    this.draw(ctx, card, this.kit.hud.layout(), shown, calm);
  }

  private draw(ctx: CanvasRenderingContext2D, card: Card, layout: HudLayout, shown: number, calm: boolean): void {
    const { free, shape } = layout;
    const margin = shape === 'wide' ? 16 : 10;
    const room = free.right - free.left - margin * 2;
    const small = shape === 'wide' ? 15 : 13;
    let big = shape === 'wide' ? 32 : shape === 'upright' ? 26 : 22;
    const pad = shape === 'short' ? 10 : 16;
    const gap = shape === 'short' ? 4 : 8;
    const line = card.over || card.under;
    const icons = card.marks >= 0 ? big * 0.36 : 0;

    ctx.save();
    ctx.font = `800 ${big}px ${FONT}`;
    let wide = ctx.measureText(card.title).width;
    if (wide > room - pad * 2) {
      big = Math.floor((big * (room - pad * 2)) / wide);
      ctx.font = `800 ${big}px ${FONT}`;
      wide = ctx.measureText(card.title).width;
    }
    ctx.font = `600 ${small}px ${FONT}`;
    wide = Math.max(wide, ctx.measureText(line).width, icons * 9);
    const boxWide = Math.min(room, wide + pad * 2 + 8);
    const boxTall = pad * 2 + small + gap + big + (icons > 0 ? icons * 2.6 + gap : 0);
    if (room < 80 || boxTall > free.bottom - free.top - margin * 2) { ctx.restore(); return; }
    const x = (free.left + free.right) / 2;
    const y = free.top + margin + (calm ? 0 : (1 - shown) * -6);

    this.box = [Math.floor(x - boxWide / 2) - 2, Math.floor(y) - 2, Math.ceil(boxWide) + 4, Math.ceil(boxTall) + 4];
    ctx.globalAlpha = shown;
    ctx.fillStyle = 'rgba(20, 13, 9, 0.88)';
    ctx.beginPath();
    ctx.roundRect(x - boxWide / 2, y, boxWide, boxTall, 14);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    let at = y + pad;
    if (icons > 0) {
      at += icons * 1.3;
      for (let i = 0; i < MARKS; i += 1) this.bulb(ctx, x + (i - 1) * icons * 3, at, icons, i < card.marks);
      at += icons * 1.3 + gap;
    }
    const over = (): void => {
      ctx.font = `600 ${small}px ${FONT}`;
      ctx.fillStyle = '#ffcf33';
      ctx.fillText(line, x, at + small * 0.82);
      at += small;
    };
    const title = (): void => {
      ctx.font = `800 ${big}px ${FONT}`;
      ctx.fillStyle = '#fbf3e4';
      ctx.fillText(card.title, x, at + big * 0.8);
      at += big;
    };
    if (card.over) { over(); at += gap; title(); } else { title(); at += gap; over(); }
    ctx.restore();
  }

  /** A small light bulb: gold and rayed when lit, an outline when not. */
  private bulb(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, lit: boolean): void {
    ctx.lineWidth = Math.max(1.5, r * 0.18);
    ctx.lineCap = 'round';
    ctx.strokeStyle = lit ? '#ffcf33' : 'rgba(251, 243, 228, 0.5)';
    ctx.fillStyle = '#ffcf33';
    ctx.beginPath();
    ctx.arc(x, y - r * 0.2, r * 0.72, Math.PI * 0.75, Math.PI * 2.25);
    ctx.lineTo(x + r * 0.3, y + r * 0.75);
    ctx.lineTo(x - r * 0.3, y + r * 0.75);
    ctx.closePath();
    if (lit) ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - r * 0.24, y + r * 1.05);
    ctx.lineTo(x + r * 0.24, y + r * 1.05);
    ctx.stroke();
    if (!lit) return;
    for (let k = 0; k < 5; k += 1) {
      const a = Math.PI * (1.08 + k * 0.21);
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * r * 1.02, y - r * 0.2 + Math.sin(a) * r * 1.02);
      ctx.lineTo(x + Math.cos(a) * r * 1.26, y - r * 0.2 + Math.sin(a) * r * 1.26);
      ctx.stroke();
    }
  }
}
