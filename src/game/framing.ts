// Holds the camera at one fixed angle over the bench and backs it off just far
// enough that the board and Pikachu fill the part of the view the kit leaves free,
// whatever the shape of the screen.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';

const NEAREST = 5;
const FARTHEST = 80;

export class Framing {
  readonly camera = new THREE.PerspectiveCamera(32, 16 / 9, 0.5, 160);
  private points: THREE.Vector3[] = [];
  private distance = 14;
  private shiftX = 0;
  private shiftY = 0;
  private snap = true;
  private lean = 0;

  /** How far the camera stands from the middle of the bench. */
  get away(): number { return this.distance; }

  /** Lean in a little and settle back: a board is lit. */
  nudge(): void {
    this.lean = 1;
  }

  /** What has to stay in view. */
  hold(points: THREE.Vector3[], snap: boolean): void {
    this.points = points;
    this.snap = snap;
  }

  /** menu is true while one of the kit's screens stands over the left of the view. */
  update(dt: number, layout: HudLayout, menu: boolean): void {
    const { width, height, shape } = layout;
    const margin = shape === 'wide' ? 22 : 8;
    let { left, top, right, bottom } = layout.free;
    if (menu) {
      // Stand clear of the panel: beside it on a wide view, in the gap above it on an upright one.
      if (shape === 'upright') bottom = top + (bottom - top) * 0.24; else left += (right - left) * 0.54;
    }
    const freeWide = Math.max(60, right - left - margin * 2);
    const freeTall = Math.max(60, bottom - top - margin * 2);
    const pitch = THREE.MathUtils.degToRad(shape === 'upright' ? 62 : 56);
    const sin = Math.sin(pitch);
    const cos = Math.cos(pitch);
    const focal = height / 2 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov) / 2);

    // The box the points fill on screen, in pixels from the middle, from that far away.
    let x0 = 0;
    let x1 = 0;
    let y0 = 0;
    let y1 = 0;
    const measure = (distance: number): void => {
      x0 = Infinity; x1 = -Infinity; y0 = Infinity; y1 = -Infinity;
      for (const p of this.points) {
        const depth = Math.max(0.1, distance - p.y * sin - p.z * cos);
        const sx = (p.x / depth) * focal;
        const sy = ((p.y * cos - p.z * sin) / depth) * focal;
        x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
      }
    };
    let near = NEAREST;
    let far = FARTHEST;
    for (let i = 0; i < 24; i += 1) {
      const middle = (near + far) / 2;
      measure(middle);
      if (x1 - x0 > freeWide || y1 - y0 > freeTall) near = middle; else far = middle;
    }
    measure(far);
    const wantX = width / 2 + (x0 + x1) / 2 - (left + right) / 2;
    const wantY = height / 2 - (y0 + y1) / 2 - (top + bottom) / 2;

    const ease = this.snap ? 1 : 1 - Math.exp(-dt * 5);
    this.snap = false;
    this.distance += (far - this.distance) * ease;
    this.shiftX += (wantX - this.shiftX) * ease;
    this.shiftY += (wantY - this.shiftY) * ease;
    this.lean = Math.max(0, this.lean - dt * 0.7);
    const back = this.distance * (1 - Math.sin(this.lean * Math.PI) * 0.035);
    this.camera.position.set(0, back * sin, back * cos);
    this.camera.lookAt(0, 0, 0);
    // The board is centred by sliding the picture, so the angle on the bench never changes.
    this.camera.setViewOffset(width, height, this.shiftX, this.shiftY, width, height);
  }
}
