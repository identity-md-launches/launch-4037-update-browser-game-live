// Turns the kit's move, look and actions into moves on a board of tiles. Keys, the
// touch stick and the left stick step from tile to tile and repeat while held; the
// mouse, a drag and the right stick glide a pointer that the marker follows.
import type { InputState } from '../platform/kit/types';

const FIRST_REPEAT = 0.3;
const NEXT_REPEAT = 0.13;
const PUSHED = 0.5;
/** How far past the middle of a tile the pointer goes before the next tile takes the marker. */
const LEAVE = 0.62;
/** Radians of look that cross one tile. A finger's drag turns further for each pixel than a mouse does. */
const LOOK_PER_TILE = 0.17;
const DRAG_PER_TILE = 0.3;

export interface Presses { turn: boolean; undo: boolean; restart: boolean }

export class Cursor {
  x = 0;
  y = 0;
  /** Where the pointer is within the tile, -0.62 to 0.62 each way. The marker leans by it. */
  leanX = 0;
  leanY = 0;
  private width = 1;
  private height = 1;
  private stepX = 0;
  private stepY = 0;
  private repeatIn = 0;
  private still = 0;
  /** True once the pointer has moved with no button down: the mouse is captured, or a stick is in use. */
  private free = false;
  /** A mouse press that may still turn out to be a drag. */
  private pending = false;

  place(x: number, y: number, width: number, height: number): void {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.leanX = 0;
    this.leanY = 0;
    this.stepX = 0;
    this.stepY = 0;
  }

  /** True when the marker went to another tile. */
  update(dt: number, input: InputState): boolean {
    const fromX = this.x;
    const fromY = this.y;

    // Stepping. The stronger axis wins, so a slanted stick does not zigzag.
    const ax = Math.abs(input.move.x);
    const ay = Math.abs(input.move.y);
    let sx = 0;
    let sy = 0;
    if (Math.max(ax, ay) > PUSHED) {
      if (ax > ay) sx = Math.sign(input.move.x); else sy = -Math.sign(input.move.y);
    }
    if (sx === 0 && sy === 0) {
      this.repeatIn = 0;
    } else {
      this.repeatIn -= dt;
      const fresh = sx !== this.stepX || sy !== this.stepY;
      if (fresh || this.repeatIn <= 0) {
        this.shift(sx, sy);
        this.leanX = 0;
        this.leanY = 0;
        this.repeatIn = fresh ? FIRST_REPEAT : NEXT_REPEAT;
      }
    }
    this.stepX = sx;
    this.stepY = sy;

    // Gliding.
    const { x: lookX, y: lookY } = input.look;
    if (lookX !== 0 || lookY !== 0) {
      const scale = input.device === 'touch' ? DRAG_PER_TILE : LOOK_PER_TILE;
      this.leanX += lookX / scale;
      this.leanY -= lookY / scale;
      this.still = 0;
      while (this.leanX > LEAVE && this.x < this.width - 1) { this.x += 1; this.leanX -= 1; }
      while (this.leanX < -LEAVE && this.x > 0) { this.x -= 1; this.leanX += 1; }
      while (this.leanY > LEAVE && this.y < this.height - 1) { this.y += 1; this.leanY -= 1; }
      while (this.leanY < -LEAVE && this.y > 0) { this.y -= 1; this.leanY += 1; }
      this.leanX = Math.max(-LEAVE, Math.min(LEAVE, this.leanX));
      this.leanY = Math.max(-LEAVE, Math.min(LEAVE, this.leanY));
    } else {
      this.still += dt;
      if (this.still > 0.4) {
        const ease = Math.exp(-dt * 6);
        this.leanX *= ease;
        this.leanY *= ease;
      }
    }
    return this.x !== fromX || this.y !== fromY;
  }

  /**
   * What the player asked for this frame. Where the browser will not capture the mouse, it only reports
   * movement while a button is down, so a press there turns a tile on release and only if it was no drag.
   */
  presses(input: InputState): Presses {
    const looking = input.look.x !== 0 || input.look.y !== 0;
    const down = input.held('primary');
    if (looking && !down && !input.held('secondary')) this.free = true;
    let turn = input.pressed('jump');
    if (input.pressed('primary')) {
      if (this.free || input.device !== 'keyboard') turn = true; else this.pending = true;
    } else if (this.pending) {
      if (looking) this.pending = false;
      else if (!down) { this.pending = false; turn = true; }
    }
    // The pointer comes to rest in the middle of the tile it turned, so a hand that shakes does not lose it.
    if (turn) { this.leanX = 0; this.leanY = 0; }
    return { turn, undo: input.pressed('secondary'), restart: input.pressed('use') };
  }

  private shift(dx: number, dy: number): void {
    this.x = Math.max(0, Math.min(this.width - 1, this.x + dx));
    this.y = Math.max(0, Math.min(this.height - 1, this.y + dy));
  }
}
