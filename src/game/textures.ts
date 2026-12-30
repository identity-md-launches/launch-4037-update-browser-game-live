// Every surface is painted here, in code, when the game starts. Nothing is downloaded.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

export interface Surface { map: THREE.CanvasTexture; bump: THREE.CanvasTexture }

/** Small repeatable random numbers, so the bench is the same every visit. */
export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tiling noise, size x size values from 0 to 1, with its own number of cells across and down. */
function noise(size: number, across: number, down: number, octaves: number, seed: number): Float32Array {
  const out = new Float32Array(size * size);
  const rand = makeRng(seed);
  let amp = 0.5;
  let total = 0;
  for (let o = 0; o < octaves; o += 1) {
    const w = across << o;
    const h = down << o;
    const lattice = new Float32Array(w * h);
    for (let i = 0; i < lattice.length; i += 1) lattice[i] = rand();
    for (let y = 0; y < size; y += 1) {
      const fy = (y / size) * h;
      const y0 = Math.floor(fy) % h;
      const y1 = (y0 + 1) % h;
      let ty = fy - Math.floor(fy);
      ty = ty * ty * (3 - 2 * ty);
      for (let x = 0; x < size; x += 1) {
        const fx = (x / size) * w;
        const x0 = Math.floor(fx) % w;
        const x1 = (x0 + 1) % w;
        let tx = fx - Math.floor(fx);
        tx = tx * tx * (3 - 2 * tx);
        const a = lattice[y0 * w + x0];
        const b = lattice[y0 * w + x1];
        const c = lattice[y1 * w + x0];
        const d = lattice[y1 * w + x1];
        out[y * size + x] += amp * (a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty);
      }
    }
    total += amp;
    amp *= 0.5;
  }
  for (let i = 0; i < out.length; i += 1) out[i] /= total;
  return out;
}

function finish(canvas: HTMLCanvasElement, colour: boolean): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function context(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  return canvas.getContext('2d') as CanvasRenderingContext2D;
}

/** Fill a canvas pixel by pixel. paint returns red, green and blue from 0 to 255. */
function fill(canvas: HTMLCanvasElement, paint: (i: number) => readonly [number, number, number]): CanvasRenderingContext2D {
  const ctx = context(canvas);
  const image = ctx.createImageData(canvas.width, canvas.height);
  for (let i = 0; i < canvas.width * canvas.height; i += 1) {
    const [r, g, b] = paint(i);
    image.data[i * 4] = r;
    image.data[i * 4 + 1] = g;
    image.data[i * 4 + 2] = b;
    image.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  return ctx;
}

/** A grey relief, for bump maps: fine speckle over slower swells. */
export function grain(kit: Kit, seed: number, across: number, contrast: number): THREE.CanvasTexture {
  const size = 256;
  const field = noise(size, across, across, 3, seed);
  const canvas = kit.canvas2d(size, size);
  fill(canvas, (i) => {
    const v = 128 + (field[i] - 0.5) * 255 * contrast;
    return [v, v, v];
  });
  return finish(canvas, false);
}

/** The bench: six long planks of worn oak, running left to right, with open pores, knots and old scorch marks. */
export function wood(kit: Kit): Surface {
  const size = 1024;
  const planks = 6;
  const long = noise(size, 3, 64, 4, 7);
  const slow = noise(size, 2, 9, 3, 19);
  const worn = noise(size, 4, 4, 4, 29);
  const rand = makeRng(3);
  const tones = Array.from({ length: planks }, () => 0.8 + rand() * 0.3);
  const slip = Array.from({ length: planks }, () => Math.floor(rand() * size));
  const shade = (i: number): number => {
    const y = Math.floor(i / size);
    const plank = Math.min(planks - 1, Math.floor((y / size) * planks));
    // Each plank was cut from another part of the tree.
    const j = y * size + ((i + slip[plank]) % size);
    const rings = Math.pow(Math.sin((slow[j] * 11 + (y / size) * 26) * Math.PI) * 0.5 + 0.5, 1.6);
    return (0.58 + long[j] * 0.42 + rings * 0.2) * tones[plank] * (0.88 + worn[i] * 0.24);
  };
  const canvas = kit.canvas2d(size, size);
  const bumps = kit.canvas2d(size, size);
  const ctx = fill(canvas, (i) => {
    const v = shade(i);
    return [Math.min(255, 134 * v), Math.min(255, 93 * v), Math.min(255, 60 * v)];
  });
  const high = fill(bumps, (i) => {
    const v = 110 + shade(i) * 80;
    return [v, v, v];
  });
  // Pores: short dark strokes along the grain, drawn over the seam too so the plank still tiles.
  for (let p = 0; p < 5200; p += 1) {
    const x = rand() * size;
    const y = rand() * size;
    const reach = 8 + rand() * 46;
    const deep = 0.05 + rand() * 0.17;
    for (const shift of x + reach > size ? [0, -size] : [0]) {
      ctx.fillStyle = `rgba(34, 17, 7, ${deep.toFixed(3)})`;
      ctx.fillRect(x + shift, y, reach, 1);
      high.fillStyle = `rgba(0, 0, 0, ${(deep * 1.5).toFixed(3)})`;
      high.fillRect(x + shift, y, reach, 1.4);
    }
  }
  const spotAt = (x: number, y: number, r: number, colour: string, strength: number, squash: number): void => {
    for (const shift of [-size, 0, size]) {
      if (x + shift + r < 0 || x + shift - r > size) continue;
      ctx.save();
      ctx.translate(x + shift, y);
      ctx.scale(1, squash);
      const spot = ctx.createRadialGradient(0, 0, 1, 0, 0, r);
      spot.addColorStop(0, `rgba(${colour}, ${strength})`);
      spot.addColorStop(0.45, `rgba(${colour}, ${strength * 0.6})`);
      spot.addColorStop(1, `rgba(${colour}, 0)`);
      ctx.fillStyle = spot;
      ctx.fillRect(-r, -r, r * 2, r * 2);
      ctx.restore();
    }
  };
  for (let p = 0; p < planks; p += 1) {
    const y = (p / planks) * size;
    const middle = y + size / planks / 2;
    spotAt(rand() * size, middle + (rand() - 0.5) * 60, 14 + rand() * 14, '30, 14, 6', 0.7, 0.55);
    spotAt(rand() * size, middle + (rand() - 0.5) * 80, 7 + rand() * 6, '14, 8, 5', 0.85, 1);
    ctx.fillStyle = 'rgba(18, 9, 4, 0.9)';
    ctx.fillRect(0, y - 2, size, 4);
    // The arris of each plank catches the light.
    ctx.fillStyle = 'rgba(226, 170, 112, 0.16)';
    ctx.fillRect(0, y + 2, size, 2);
    high.fillStyle = '#000';
    high.fillRect(0, y - 3, size, 6);
  }
  // The ring a mug left.
  ctx.strokeStyle = 'rgba(40, 20, 8, 0.22)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(690, 610, 31, 0.3, 5.6);
  ctx.stroke();
  return { map: finish(canvas, true), bump: finish(bumps, false) };
}

/** The green board the tiles sit in, with etched traces and solder dots. */
export function boardFace(kit: Kit): Surface {
  const size = 512;
  const field = noise(size, 6, 6, 4, 41);
  const canvas = kit.canvas2d(size, size);
  const bumps = kit.canvas2d(size, size);
  const ctx = fill(canvas, (i) => {
    const v = 0.75 + field[i] * 0.5;
    return [18 * v, 58 * v, 48 * v];
  });
  const high = context(bumps);
  high.fillStyle = '#777';
  high.fillRect(0, 0, size, size);
  const rand = makeRng(23);
  ctx.strokeStyle = 'rgba(66, 128, 100, 0.55)';
  high.strokeStyle = '#aaa';
  ctx.lineWidth = 5;
  high.lineWidth = 5;
  for (let t = 0; t < 26; t += 1) {
    let x = Math.floor(rand() * 16) * 32 + 16;
    let y = Math.floor(rand() * 16) * 32 + 16;
    for (const pen of [ctx, high]) { pen.beginPath(); pen.moveTo(x, y); }
    for (let s = 0; s < 3; s += 1) {
      const reach = (1 + Math.floor(rand() * 3)) * 32;
      const way = Math.floor(rand() * 4);
      x += way === 0 ? reach : way === 1 ? -reach : way === 2 ? reach / 2 : 0;
      y += way === 2 ? reach / 2 : way === 3 ? reach : 0;
      for (const pen of [ctx, high]) pen.lineTo(x, y);
    }
    for (const pen of [ctx, high]) pen.stroke();
    ctx.fillStyle = '#b98f4c';
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  return { map: finish(canvas, true), bump: finish(bumps, false) };
}

/** A tile's face: moulded slate with a lighter worn rim. bolted adds a screw to each corner. */
export function tileFace(kit: Kit, bolted: boolean): Surface {
  const size = 256;
  const field = noise(size, 5, 5, 5, bolted ? 61 : 53);
  const canvas = kit.canvas2d(size, size);
  const bumps = kit.canvas2d(size, size);
  const base: readonly [number, number, number] = bolted ? [44, 47, 54] : [70, 98, 120];
  const ctx = fill(canvas, (i) => {
    const v = 0.8 + field[i] * 0.4;
    return [base[0] * v, base[1] * v, base[2] * v];
  });
  const high = fill(bumps, (i) => {
    const v = 150 + (field[i] - 0.5) * 60;
    return [v, v, v];
  });
  ctx.strokeStyle = bolted ? 'rgba(140, 146, 158, 0.5)' : 'rgba(190, 210, 220, 0.6)';
  ctx.lineWidth = 5;
  ctx.strokeRect(13, 13, size - 26, size - 26);
  high.strokeStyle = '#444';
  high.lineWidth = 6;
  high.strokeRect(13, 13, size - 26, size - 26);
  if (bolted) {
    for (const [x, y] of [[36, 36], [220, 36], [36, 220], [220, 220]]) {
      ctx.fillStyle = '#a9adb6';
      ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#33363d';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(x - 9, y - 9); ctx.lineTo(x + 9, y + 9); ctx.stroke();
      high.fillStyle = '#eee';
      high.beginPath(); high.arc(x, y, 14, 0, Math.PI * 2); high.fill();
    }
  }
  return { map: finish(canvas, true), bump: finish(bumps, false) };
}

/** The wrapper round the battery: dark with a yellow band, a bolt and a plus. */
export function batteryWrap(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(1024, 256);
  const field = noise(256, 8, 8, 3, 71);
  const ctx = context(canvas);
  ctx.fillStyle = '#23262e';
  ctx.fillRect(0, 0, 1024, 256);
  ctx.fillStyle = '#c4622d';
  ctx.fillRect(0, 0, 1024, 74);
  ctx.fillStyle = '#e8dfca';
  ctx.fillRect(0, 74, 1024, 7);
  for (let k = 0; k < 4; k += 1) {
    const x = k * 256 + 128;
    ctx.fillStyle = '#e8dfca';
    ctx.beginPath();
    for (const [dx, dy] of [[12, 94], [-24, 178], [-2, 178], [-12, 244], [24, 152], [2, 152]]) ctx.lineTo(x + dx, dy);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(x + 88, 33, 34, 9);
    ctx.fillRect(x + 100, 20, 10, 34);
  }
  // Scuffs.
  for (let y = 0; y < 256; y += 4) {
    for (let x = 0; x < 1024; x += 4) {
      const v = field[y * 256 + (x % 256)];
      if (v > 0.62) { ctx.fillStyle = `rgba(255, 250, 235, ${((v - 0.62) * 0.7).toFixed(3)})`; ctx.fillRect(x, y, 4, 4); }
    }
  }
  return finish(canvas, true);
}

/** A soft round glow, white in the middle. */
export function glow(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(128, 128);
  const ctx = context(canvas);
  const spot = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  spot.addColorStop(0, 'rgba(255, 255, 255, 1)');
  spot.addColorStop(0.35, 'rgba(255, 255, 255, 0.4)');
  spot.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = spot;
  ctx.fillRect(0, 0, 128, 128);
  return finish(canvas, true);
}

/** A soft dark patch, for where a thing meets the bench: round, or with the corners of a box. */
export function contactPatch(kit: Kit, round: boolean): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const image = ctx.createImageData(size, size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const u = Math.abs((x + 0.5) / size - 0.5) * 2;
      const v = Math.abs((y + 0.5) / size - 0.5) * 2;
      const edge = round ? Math.hypot(u, v) : Math.pow(Math.pow(u, 7) + Math.pow(v, 7), 1 / 7);
      const a = Math.min(1, Math.max(0, (1 - edge) / (round ? 0.6 : 0.24)));
      image.data[(y * size + x) * 4 + 3] = 255 * a * a * (3 - 2 * a);
    }
  }
  ctx.putImageData(image, 0, 0);
  return finish(canvas, true);
}

/** A thin bright ring that fades to both sides, for the wave a switch or a bulb sends out. */
export function ripple(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(256, 256);
  const ctx = context(canvas);
  const ring = ctx.createRadialGradient(128, 128, 84, 128, 128, 126);
  ring.addColorStop(0, 'rgba(255, 255, 255, 0)');
  ring.addColorStop(0.6, 'rgba(255, 255, 255, 0.22)');
  ring.addColorStop(0.9, 'rgba(255, 255, 255, 1)');
  ring.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = ring;
  ctx.fillRect(0, 0, 256, 256);
  return finish(canvas, true);
}

/** Speckled cream glaze with a blue band. The top of the canvas is the rim. */
export function glaze(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(512, 256);
  const field = noise(256, 6, 6, 4, 211);
  const ctx = context(canvas);
  ctx.fillStyle = '#d8ccb4';
  ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = '#2f6277';
  ctx.fillRect(0, 86, 512, 58);
  ctx.fillStyle = '#5b3a22';
  ctx.fillRect(0, 26, 512, 7);
  const rand = makeRng(17);
  for (let i = 0; i < 500; i += 1) {
    ctx.fillStyle = `rgba(74, 48, 28, ${(0.15 + rand() * 0.5).toFixed(2)})`;
    ctx.fillRect(rand() * 512, rand() * 256, 1 + rand() * 2, 1 + rand() * 2);
  }
  for (let y = 0; y < 256; y += 4) {
    for (let x = 0; x < 512; x += 4) {
      ctx.fillStyle = `rgba(30, 20, 10, ${(field[y * 256 + (x % 256)] * 0.22).toFixed(3)})`;
      ctx.fillRect(x, y, 4, 4);
    }
  }
  return finish(canvas, true);
}

/** Cocoa seen from above, with a curl of milk. */
export function cocoa(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(256, 256);
  const field = noise(256, 4, 4, 4, 223);
  const ctx = fill(canvas, (i) => {
    const v = 0.8 + field[i] * 0.4;
    return [70 * v, 37 * v, 20 * v];
  });
  ctx.lineCap = 'round';
  for (let k = 0; k < 60; k += 1) {
    const a = k * 0.17;
    const r = 6 + k * 1.35;
    ctx.fillStyle = `rgba(214, 170, 124, ${(0.42 - k * 0.006).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 8 - k * 0.09, 0, Math.PI * 2);
    ctx.fill();
  }
  return finish(canvas, true);
}

/** A page of the sketchbook: squared paper and a pencil plan of a circuit. */
export function sketch(kit: Kit): Surface {
  const wide = 512;
  const tall = 640;
  const canvas = kit.canvas2d(wide, tall);
  const bumps = kit.canvas2d(wide, tall);
  const ctx = context(canvas);
  const high = context(bumps);
  const rand = makeRng(83);
  ctx.fillStyle = '#d8ceb4';
  ctx.fillRect(0, 0, wide, tall);
  high.fillStyle = '#888';
  high.fillRect(0, 0, wide, tall);
  for (let i = 0; i < 2600; i += 1) {
    const v = rand();
    ctx.fillStyle = v < 0.5 ? 'rgba(120, 96, 60, 0.07)' : 'rgba(255, 250, 235, 0.1)';
    ctx.fillRect(rand() * wide, rand() * tall, 2 + rand() * 7, 1 + rand() * 2);
    high.fillStyle = v < 0.5 ? 'rgba(0, 0, 0, 0.12)' : 'rgba(255, 255, 255, 0.12)';
    high.fillRect(rand() * wide, rand() * tall, 2 + rand() * 6, 1 + rand() * 2);
  }
  ctx.strokeStyle = 'rgba(66, 112, 132, 0.32)';
  ctx.lineWidth = 1;
  for (let x = 32; x < wide; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, tall); ctx.stroke(); }
  for (let y = 32; y < tall; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(wide, y); ctx.stroke(); }
  // Drawn twice, a little apart, as a pencil goes over a line.
  for (const off of [0, 1.6]) {
    ctx.strokeStyle = off === 0 ? 'rgba(44, 40, 46, 0.8)' : 'rgba(44, 40, 46, 0.4)';
    ctx.lineWidth = 3;
    const wire = (points: ReadonlyArray<readonly [number, number]>): void => {
      ctx.beginPath();
      points.forEach(([x, y], i) => { if (i === 0) ctx.moveTo(x + off, y - off); else ctx.lineTo(x + off, y - off); });
      ctx.stroke();
    };
    const bulb = (x: number, y: number): void => {
      ctx.beginPath();
      ctx.arc(x + off, y - off, 26, 0, Math.PI * 2);
      ctx.stroke();
      wire([[x - 18, y - 18], [x + 18, y + 18]]);
      wire([[x - 18, y + 18], [x + 18, y - 18]]);
    };
    wire([[64, 300], [64, 128], [224, 128]]);
    bulb(250, 128);
    wire([[276, 128], [416, 128], [416, 254]]);
    bulb(416, 280);
    wire([[416, 306], [416, 480], [262, 480]]);
    wire([[262, 456], [262, 504]]);
    wire([[262, 480], [222, 454], [222, 506], [262, 480]]);
    wire([[222, 480], [64, 480], [64, 340]]);
    wire([[36, 300], [92, 300]]);
    wire([[50, 320], [78, 320]]);
    wire([[36, 340], [92, 340]]);
    wire([[224, 280], [330, 280]]);
    wire([[312, 268], [332, 280], [312, 292]]);
  }
  return { map: finish(canvas, true), bump: finish(bumps, false) };
}

/** The face of the meter: a scale from none to all, the last of it in gold. */
export function dialFace(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(512, 308);
  const ctx = context(canvas);
  ctx.fillStyle = '#e6dcc4';
  ctx.fillRect(0, 0, 512, 308);
  const field = noise(256, 5, 5, 4, 229);
  for (let y = 0; y < 308; y += 4) {
    for (let x = 0; x < 512; x += 4) {
      ctx.fillStyle = `rgba(110, 78, 40, ${(field[(y % 256) * 256 + (x % 256)] * 0.24).toFixed(3)})`;
      ctx.fillRect(x, y, 4, 4);
    }
  }
  const x = 256;
  const y = 274;
  const sweep = 0.78;
  ctx.lineWidth = 16;
  ctx.strokeStyle = '#d99a17';
  ctx.beginPath();
  ctx.arc(x, y, 196, -Math.PI / 2 + sweep * 0.62, -Math.PI / 2 + sweep);
  ctx.stroke();
  ctx.strokeStyle = '#2a2622';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, y, 184, -Math.PI / 2 - sweep, -Math.PI / 2 + sweep);
  ctx.stroke();
  for (let i = 0; i <= 20; i += 1) {
    const a = -Math.PI / 2 - sweep + (i / 20) * sweep * 2;
    const long = i % 5 === 0;
    ctx.lineWidth = long ? 6 : 3;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * 184, y + Math.sin(a) * 184);
    ctx.lineTo(x + Math.cos(a) * (long ? 222 : 206), y + Math.sin(a) * (long ? 222 : 206));
    ctx.stroke();
  }
  // A small bolt for a maker's mark.
  ctx.fillStyle = '#2a2622';
  ctx.beginPath();
  for (const [dx, dy] of [[8, -34], [-16, 6], [-2, 6], [-8, 36], [16, -6], [2, -6]]) ctx.lineTo(x + dx, 186 + dy);
  ctx.closePath();
  ctx.fill();
  return finish(canvas, true);
}

/** Wings for the moth: dusty bands round a pale eye, on nothing. */
export function wing(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(128, 128);
  const ctx = context(canvas);
  ctx.beginPath();
  ctx.moveTo(4, 66);
  ctx.quadraticCurveTo(44, -6, 122, 12);
  ctx.quadraticCurveTo(128, 62, 82, 76);
  ctx.quadraticCurveTo(98, 118, 58, 124);
  ctx.quadraticCurveTo(20, 116, 4, 66);
  ctx.closePath();
  ctx.fillStyle = '#b9a07c';
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.lineWidth = 7;
  ['#7c6244', '#d9c6a2', '#8a6d4c', '#cdb78f'].forEach((colour, i) => {
    ctx.strokeStyle = colour;
    ctx.beginPath();
    ctx.arc(4, 66, 34 + i * 23, -1.4, 1.4);
    ctx.stroke();
  });
  ctx.restore();
  ctx.fillStyle = '#3a2a1c';
  ctx.beginPath();
  ctx.arc(86, 42, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#efe2c2';
  ctx.beginPath();
  ctx.arc(86, 42, 4, 0, Math.PI * 2);
  ctx.fill();
  return finish(canvas, true);
}
