// The shapes and materials the board is made from, built once and shared by every level.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { ROUND, SQUARE, type Kind } from './rules';
import { boardFace, glow, grain, tileFace } from './textures';

/** Heights on the board, from the bench up. */
export const BOARD_TOP = 0.2;
export const TILE_TOP = 0.38;
export const WIRE_Y = 0.4;

const TILE = 0.93;
const WIRE = 0.062;

export type Mark = 'round' | 'square';
export const MARKS: ReadonlyArray<readonly [Mark, number]> = [['round', ROUND], ['square', SQUARE]];

export interface Parts {
  /** The wire of each piece before it is turned, lying at WIRE_Y. */
  readonly wire: Record<Kind, THREE.BufferGeometry>;
  readonly tile: THREE.BufferGeometry;
  /** The marks of the switches on a tile they turn: round studs for one, square for the other, two of each for both. */
  readonly studs: Record<Mark, { readonly whole: THREE.BufferGeometry; readonly half: THREE.BufferGeometry }>;
  /** What stands on a switch: a dial in the shape of its mark, and the pointer on it. */
  readonly dial: Record<Mark, THREE.BufferGeometry>;
  readonly pointer: THREE.BufferGeometry;
  readonly mark: Record<Mark, THREE.MeshStandardMaterial>;
  /** A diode's body, and the arrow with a bar across its tip that says which way it runs. */
  readonly block: THREE.BufferGeometry;
  readonly arrow: THREE.BufferGeometry;
  readonly cage: THREE.BufferGeometry;
  readonly socket: THREE.BufferGeometry;
  readonly glass: THREE.BufferGeometry;
  readonly filament: THREE.BufferGeometry;
  readonly halo: THREE.BufferGeometry;
  readonly loose: THREE.MeshStandardMaterial;
  readonly bolted: THREE.MeshStandardMaterial;
  readonly brass: THREE.MeshStandardMaterial;
  readonly board: THREE.MeshStandardMaterial;
  readonly rail: THREE.MeshStandardMaterial;
  /** Copper that can be made to glow. Cloned for each piece, so each lights by itself. */
  readonly copper: THREE.MeshStandardMaterial;
  readonly bulb: THREE.MeshStandardMaterial;
  readonly haloLight: THREE.MeshBasicMaterial;
  /** The same for a bulb that must stay dark: smoked glass that burns red. */
  readonly smoked: THREE.MeshStandardMaterial;
  readonly redLight: THREE.MeshBasicMaterial;
  readonly paint: THREE.MeshStandardMaterial;
  readonly bakelite: THREE.MeshStandardMaterial;
  readonly steel: THREE.MeshStandardMaterial;
  /** A brass strap with two screws, for a corner of the frame. It fits the far left one. */
  readonly strap: THREE.BufferGeometry;
}

/** A wire from the middle of the tile to one side, with the contact it ends in. */
function leg(side: number): THREE.BufferGeometry[] {
  const reach = TILE / 2;
  const rod = new THREE.CylinderGeometry(WIRE, WIRE, reach, 12).rotateX(Math.PI / 2).translate(0, 0, -reach / 2);
  return [rod.rotateY(-side * Math.PI / 2), contact(side)];
}

function contact(side: number): THREE.BufferGeometry {
  return new THREE.BoxGeometry(0.2, 0.09, 0.09).translate(0, 0, -(TILE / 2 - 0.03)).rotateY(-side * Math.PI / 2);
}

function joined(pieces: THREE.BufferGeometry[]): THREE.BufferGeometry {
  return joinedAt(pieces, WIRE_Y);
}

function joinedAt(pieces: THREE.BufferGeometry[], height: number): THREE.BufferGeometry {
  // Boxes and tubes carry an index; merging needs all or none to.
  const merged = mergeGeometries(pieces.map((piece) => (piece.index ? piece.toNonIndexed() : piece)));
  merged.translate(0, height, 0);
  return merged;
}

function bend(): THREE.BufferGeometry {
  // A quarter ring about the tile's far right corner, from the far side round to the right one.
  return new THREE.TorusGeometry(0.5, WIRE, 12, 18, Math.PI / 2).rotateX(Math.PI / 2).rotateY(-Math.PI / 2).translate(0.5, 0, -0.5).scale(TILE, 1, TILE);
}

/** One stud of that shape in each of the corners given, counted clockwise from the far left. */
function studs(mark: Mark, corners: readonly number[]): THREE.BufferGeometry {
  return joinedAt(corners.map((corner) => {
    const x = corner === 0 || corner === 3 ? -0.34 : 0.34;
    const z = corner < 2 ? -0.34 : 0.34;
    const stud = mark === 'round' ? new THREE.CylinderGeometry(0.095, 0.105, 0.08, 20) : new THREE.BoxGeometry(0.175, 0.08, 0.175);
    return stud.translate(x, 0, z);
  }), TILE_TOP + 0.03);
}

/** The sign for a diode, flat on top of it: a triangle against a bar. It points to the far side. */
function arrow(): THREE.BufferGeometry {
  const triangle = new THREE.Shape([[-0.19, -0.17], [0.19, -0.17], [0, 0.13]].map(([x, y]) => new THREE.Vector2(x, y)));
  const flat = new THREE.ExtrudeGeometry(triangle, { depth: 0.03, bevelEnabled: false }).rotateX(-Math.PI / 2);
  return joinedAt([flat, new THREE.BoxGeometry(0.38, 0.03, 0.075).translate(0, 0.015, -0.17)], WIRE_Y + 0.1);
}

/** Bent wire over a bulb: two hoops crossed at the top and a ring round the middle. */
function cage(): THREE.BufferGeometry {
  const hoop = (): THREE.BufferGeometry => new THREE.TorusGeometry(0.33, 0.021, 8, 24, Math.PI).scale(1, 1.72, 1);
  return joinedAt([hoop().rotateY(Math.PI / 4), hoop().rotateY(-Math.PI / 4), new THREE.TorusGeometry(0.31, 0.021, 8, 32).rotateX(Math.PI / 2).translate(0, 0.27, 0), new THREE.TorusGeometry(0.33, 0.026, 8, 32).rotateX(Math.PI / 2)], TILE_TOP + 0.06);
}

function strap(): THREE.BufferGeometry {
  const screw = (x: number, z: number): THREE.BufferGeometry => new THREE.CylinderGeometry(0.045, 0.05, 0.03, 14).translate(x, 0.375, z);
  return joinedAt([
    new RoundedBoxGeometry(0.56, 0.3, 0.2, 2, 0.02).translate(0.2, 0.205, 0),
    new RoundedBoxGeometry(0.2, 0.3, 0.56, 2, 0.02).translate(0, 0.205, 0.2),
    screw(0.37, 0), screw(0, 0.37), screw(0, 0),
  ], 0);
}

export function createParts(kit: Kit): Parts {
  const loose = tileFace(kit, false);
  const bolted = tileFace(kit, true);
  const board = boardFace(kit);
  board.map.repeat.set(0.25, 0.25);
  board.bump.repeat.set(0.25, 0.25);
  const brushed = grain(kit, 83, 24, 0.7);
  const hub = new THREE.CylinderGeometry(0.17, 0.2, 0.12, 24);
  return {
    wire: {
      straight: joined([...leg(0), ...leg(2)]),
      bend: joined([bend(), contact(0), contact(1)]),
      splitter: joined([...leg(3), ...leg(0), ...leg(1), hub]),
      bulb: joined(leg(0)),
      lamp: joined([...leg(0), ...leg(2)]),
      diode: joined([...leg(0), ...leg(2)]),
      dark: joined([...leg(0), ...leg(1), ...leg(2), ...leg(3)]),
      // No wire at all: a collar under the dial.
      switch: joined([new THREE.CylinderGeometry(0.36, 0.38, 0.03, 32).translate(0, -0.01, 0)]),
    },
    tile: new RoundedBoxGeometry(TILE, TILE_TOP - BOARD_TOP + 0.04, TILE, 3, 0.045).translate(0, (TILE_TOP + BOARD_TOP - 0.04) / 2, 0),
    studs: {
      round: { whole: studs('round', [0, 1, 2, 3]), half: studs('round', [0, 2]) },
      square: { whole: studs('square', [0, 1, 2, 3]), half: studs('square', [1, 3]) },
    },
    dial: {
      round: new THREE.CylinderGeometry(0.29, 0.33, 0.2, 40).translate(0, TILE_TOP + 0.13, 0),
      square: new RoundedBoxGeometry(0.54, 0.2, 0.54, 3, 0.04).translate(0, TILE_TOP + 0.13, 0),
    },
    pointer: new RoundedBoxGeometry(0.1, 0.12, 0.42, 2, 0.03).translate(0, TILE_TOP + 0.27, -0.05),
    mark: {
      round: new THREE.MeshStandardMaterial({ color: 0xe0447f, bumpMap: brushed, bumpScale: 0.3, roughness: 0.45, emissive: 0xff3f86, emissiveIntensity: 0.12 }),
      square: new THREE.MeshStandardMaterial({ color: 0x86cc4a, bumpMap: brushed, bumpScale: 0.3, roughness: 0.45, emissive: 0x86ff3a, emissiveIntensity: 0.08 }),
    },
    block: new RoundedBoxGeometry(0.5, 0.2, 0.5, 3, 0.05).translate(0, WIRE_Y, 0),
    arrow: arrow(),
    strap: strap(),
    cage: cage(),
    socket: new THREE.CylinderGeometry(0.19, 0.23, 0.2, 28).translate(0, TILE_TOP + 0.1, 0),
    glass: new THREE.LatheGeometry([[0.001, 0.5], [0.12, 0.485], [0.22, 0.42], [0.265, 0.31], [0.25, 0.19], [0.19, 0.09], [0.15, 0]].map(([r, y]) => new THREE.Vector2(r, y)), 32).translate(0, TILE_TOP + 0.17, 0),
    filament: new THREE.TorusGeometry(0.085, 0.02, 8, 24).rotateX(Math.PI / 2).translate(0, TILE_TOP + 0.44, 0),
    halo: new THREE.PlaneGeometry(3, 3).rotateX(-Math.PI / 2),
    loose: new THREE.MeshStandardMaterial({ map: loose.map, bumpMap: loose.bump, bumpScale: 1.2, roughness: 0.62, metalness: 0.05 }),
    bolted: new THREE.MeshStandardMaterial({ map: bolted.map, bumpMap: bolted.bump, bumpScale: 1.6, roughness: 0.5, metalness: 0.45 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xc9a45a, bumpMap: brushed, bumpScale: 0.25, roughness: 0.36, metalness: 0.9 }),
    board: new THREE.MeshStandardMaterial({ map: board.map, bumpMap: board.bump, bumpScale: 1, roughness: 0.55, metalness: 0.1 }),
    rail: new THREE.MeshStandardMaterial({ color: 0x33302f, bumpMap: brushed, bumpScale: 0.8, roughness: 0.42, metalness: 0.35 }),
    copper: new THREE.MeshStandardMaterial({ color: 0xc27a48, bumpMap: brushed, bumpScale: 0.4, roughness: 0.38, metalness: 0.75, emissive: 0xff9a0c, emissiveIntensity: 0 }),
    bulb: new THREE.MeshStandardMaterial({ color: 0xdfe8ea, bumpMap: brushed, bumpScale: 0.1, roughness: 0.08, metalness: 0, transparent: true, opacity: 0.42, emissive: 0xffc53d, emissiveIntensity: 0 }),
    haloLight: new THREE.MeshBasicMaterial({ map: glow(kit), color: 0xffb93a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }),
    smoked: new THREE.MeshStandardMaterial({ color: 0x4a3f63, bumpMap: brushed, bumpScale: 0.1, roughness: 0.12, metalness: 0, transparent: true, opacity: 0.72, emissive: 0xff2410, emissiveIntensity: 0 }),
    redLight: new THREE.MeshBasicMaterial({ map: glow(kit), color: 0xff3018, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }),
    paint: new THREE.MeshStandardMaterial({ color: 0xf1e8d2, bumpMap: brushed, bumpScale: 0.3, roughness: 0.55, emissive: 0xff2a12, emissiveIntensity: 0 }),
    bakelite: new THREE.MeshStandardMaterial({ color: 0x1d1a1c, bumpMap: brushed, bumpScale: 0.5, roughness: 0.4, metalness: 0.1 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xc3c8d0, bumpMap: brushed, bumpScale: 0.4, roughness: 0.3, metalness: 0.85 }),
  };
}
