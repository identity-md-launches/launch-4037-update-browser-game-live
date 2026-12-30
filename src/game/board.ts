// The board as the player sees it: one level's tiles in their frame, turning,
// lighting up in the order the spark reaches them, and the pulses that run along
// the live wires.
import * as THREE from 'three';
import { gives, isBulb, opposite, SIDES, STEP_X, STEP_Y, type Flow, type Kind, type Layout, type Side } from './rules';
import { BOARD_TOP, MARKS, TILE_TOP, WIRE_Y, type Mark, type Parts } from './parts';
import type { Sparks } from './sparks';

/** Seconds the spark takes to cross one tile. */
const CROSSING = 0.055;
const TURN_SPEED = 16;
const PULSES = 7;
const PULSE_SPEED = 6.5;
/** Sparks off a caged bulb, and at the wrong end of a diode. */
const SCALD: readonly [number, number, number] = [3, 0.5, 0.2];
/** A diode's arrow as painted, and while the spark is held at its wrong end. */
const ARROW = new THREE.Color(0xf1e8d2);
const STOPPED = new THREE.Color(0xd8281a);

interface Tile {
  readonly kind: Kind;
  readonly x: number;
  readonly z: number;
  readonly group: THREE.Group;
  readonly wire: THREE.MeshStandardMaterial;
  readonly glass: THREE.MeshStandardMaterial | null;
  readonly halo: THREE.MeshBasicMaterial | null;
  /** The arrow on a diode. It burns red while the spark pushes at the wrong end. */
  readonly arrow: THREE.MeshStandardMaterial | null;
  readonly links: number;
  blocked: boolean;
  /** A blink of the contacts as the tile turns, and of a diode that has just refused the spark, 1 falling to 0. */
  contact: number;
  jolt: number;
  /** Quarter turns shown, which run on past 4 so a tile never spins the long way back. */
  angle: number;
  wanted: number;
  live: boolean;
  /** Seconds until the spark gets here. */
  wait: number;
  glow: number;
  /** A refusal's wobble, or a bulb's swell as it lights, 1 falling to 0. */
  shake: number;
  swell: number;
  drop: number;
  /** Seconds until the tile hops in the wave that runs over a solved board, or -1, and how far into its hop it is. */
  hopIn: number;
  hop: number;
  landed: boolean;
}

interface Pulse {
  readonly mesh: THREE.Mesh;
  path: number[];
  /** The side it runs out by on the last tile, or -1 to stop in the middle, at a bulb. */
  last: Side | -1;
  at: number;
  rest: number;
}

/** Light thrown on the bench by a bulb that burns. red is one that should not. */
export interface Glow { readonly x: number; readonly z: number; readonly glow: number; readonly red: boolean }

export interface BoardEvents {
  /** The spark reached a bulb, here: how many now burn. */
  lit(burning: number, x: number, z: number): void;
  /** The spark reached a bulb that has to stay dark. */
  spoiled(x: number, z: number): void;
  /** The spark ran into the wrong end of a diode. */
  blocked(x: number, z: number): void;
  /** A tile dropped into its place as the board was laid. */
  landed(x: number): void;
  /** A loose end of live wire spat. */
  spat(x: number): void;
}

export class BoardView {
  readonly group = new THREE.Group();
  readonly layout: Layout;
  private readonly tiles: Array<Tile | null>;
  private readonly made: Array<THREE.Material | THREE.BufferGeometry> = [];
  private readonly pulses: Pulse[] = [];
  private readonly sparks: Sparks;
  private readonly events: BoardEvents;
  private readonly marks: Array<{ readonly bit: number; readonly material: THREE.MeshStandardMaterial; readonly rest: number; flash: number; near: number }>;
  /** The switches that have to do with the tile the player is on. */
  private pointed = 0;
  private flow: Flow;
  private age = 0;
  private leaving = 0;

  constructor(layout: Layout, turns: readonly number[], flow: Flow, parts: Parts, sparks: Sparks, events: BoardEvents) {
    this.layout = layout;
    this.sparks = sparks;
    this.events = events;
    this.flow = flow;
    const { width, height } = layout;
    const solid = (geometry: THREE.BufferGeometry, material: THREE.Material): THREE.Mesh => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      return mesh;
    };

    const base = new THREE.Mesh(this.keep(new THREE.BoxGeometry(width + 0.12, BOARD_TOP, height + 0.12)), parts.board);
    base.position.y = BOARD_TOP / 2;
    const uv = base.geometry.attributes.uv;
    for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getX(i) * width, uv.getY(i) * height);
    this.add(base);
    for (const side of [-1, 1]) {
      const long = new THREE.Mesh(this.keep(new THREE.BoxGeometry(width + 0.44, 0.34, 0.16)), parts.rail);
      long.position.set(0, 0.17, side * (height / 2 + 0.14));
      const across = new THREE.Mesh(this.keep(new THREE.BoxGeometry(0.16, 0.34, height + 0.12)), parts.rail);
      across.position.set(side * (width / 2 + 0.14), 0.17, 0);
      this.add(long);
      this.add(across);
    }

    for (let corner = 0; corner < 4; corner += 1) {
      const brace = solid(parts.strap, parts.brass);
      brace.position.set((corner === 0 || corner === 3 ? -1 : 1) * (width / 2 + 0.14), 0, (corner < 2 ? -1 : 1) * (height / 2 + 0.14));
      brace.rotation.y = -corner * Math.PI / 2;
      this.group.add(brace);
    }

    const marks = new Map<Mark, THREE.MeshStandardMaterial>();
    this.marks = MARKS.map(([mark, bit]) => {
      const material = this.keep(parts.mark[mark].clone());
      marks.set(mark, material);
      return { bit, material, rest: material.emissiveIntensity, flash: 0, near: 0 };
    });

    this.tiles = layout.pieces.map((piece, cell) => {
      if (!piece) return null;
      const group = new THREE.Group();
      const x = this.xOf(cell);
      const z = this.zOf(cell);
      const cage = piece.kind === 'dark';
      const bulb = isBulb(piece.kind) || cage;
      const wire = this.keep(parts.copper.clone());
      const body = new THREE.Mesh(parts.tile, piece.bolted ? parts.bolted : parts.loose);
      body.castShadow = true;
      body.receiveShadow = true;
      const line = new THREE.Mesh(parts.wire[piece.kind], wire);
      line.castShadow = true;
      line.receiveShadow = true;
      group.add(body, line);
      let glass: THREE.MeshStandardMaterial | null = null;
      let halo: THREE.MeshBasicMaterial | null = null;
      if (bulb) {
        const socket = new THREE.Mesh(parts.socket, parts.brass);
        socket.castShadow = true;
        glass = this.keep((cage ? parts.smoked : parts.bulb).clone());
        const globe = new THREE.Mesh(parts.glass, glass);
        globe.castShadow = true;
        globe.renderOrder = 2;
        halo = this.keep((cage ? parts.redLight : parts.haloLight).clone());
        const light = new THREE.Mesh(parts.halo, halo);
        light.position.y = TILE_TOP + 0.03;
        light.renderOrder = 1;
        group.add(socket, new THREE.Mesh(parts.filament, wire), globe, light);
        if (cage) group.add(solid(parts.cage, parts.steel));
      }
      let arrow: THREE.MeshStandardMaterial | null = null;
      if (piece.kind === 'diode') {
        arrow = this.keep(parts.paint.clone());
        group.add(solid(parts.block, parts.bakelite), solid(parts.arrow, arrow));
      }
      for (const [mark, bit] of MARKS) {
        const colour = marks.get(mark);
        if (!colour || (piece.links & bit) === 0) continue;
        if (piece.kind === 'switch') group.add(solid(parts.dial[mark], colour), solid(parts.pointer, parts.bakelite));
        else group.add(solid(piece.links === bit ? parts.studs[mark].whole : parts.studs[mark].half, colour));
      }
      group.position.set(x, 0, z);
      group.rotation.y = -turns[cell] * Math.PI / 2;
      this.group.add(group);
      return { kind: piece.kind, x, z, group, wire, glass, halo, arrow, links: piece.links, blocked: false, contact: 0, jolt: 0, angle: turns[cell], wanted: turns[cell], live: false, wait: 0, glow: 0, shake: 0, swell: 0, drop: 0.25 + (x + z + (width + height) / 2) * 0.045, hopIn: -1, hop: 0, landed: false };
    });

    const bead = this.keep(new THREE.SphereGeometry(0.085, 12, 8));
    const white = this.keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 4, 2.2), fog: false }));
    for (let i = 0; i < PULSES; i += 1) {
      const mesh = new THREE.Mesh(bead, white);
      mesh.visible = false;
      this.group.add(mesh);
      this.pulses.push({ mesh, path: [], last: -1, at: 0, rest: 0.4 + i * 0.35 });
    }
    this.show(turns, flow);
  }

  private keep<T extends THREE.Material | THREE.BufferGeometry>(thing: T): T {
    this.made.push(thing);
    return thing;
  }

  private add(mesh: THREE.Mesh): void {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.group.add(mesh);
  }

  /** True once every tile has landed. */
  get laid(): boolean {
    return this.age > 0.6 + (this.layout.width + this.layout.height) * 0.045;
  }

  xOf(cell: number): number {
    return (cell % this.layout.width) - (this.layout.width - 1) / 2;
  }

  zOf(cell: number): number {
    return Math.floor(cell / this.layout.width) - (this.layout.height - 1) / 2;
  }

  /** Show how the tiles lie and where the spark runs now. */
  show(turns: readonly number[], flow: Flow): void {
    this.flow = flow;
    // The spark is already standing in whatever stays lit, so only the newly reached tiles wait for it.
    let first = Infinity;
    let stopped: Tile | null = null;
    this.tiles.forEach((tile, cell) => {
      if (tile && flow.depth[cell] >= 0 && !tile.live) first = Math.min(first, flow.depth[cell]);
    });
    for (let cell = 0; cell < this.tiles.length; cell += 1) {
      const tile = this.tiles[cell];
      if (!tile) continue;
      let quarter = (((turns[cell] - tile.wanted) % 4) + 4) % 4;
      if (quarter === 3) quarter = -1;
      tile.wanted += quarter;
      if (quarter !== 0) tile.contact = 1;
      const live = flow.depth[cell] >= 0;
      if (live && !tile.live) tile.wait = 0.13 + (flow.depth[cell] - first) * CROSSING;
      tile.live = live;
      const blocked = flow.blocked.includes(cell);
      if (blocked && !tile.blocked) { tile.jolt = 1; stopped = tile; }
      tile.blocked = blocked;
    }
    if (stopped) this.events.blocked(stopped.x, stopped.z);
    for (const pulse of this.pulses) {
      pulse.path = [];
      pulse.rest = 0.45 + Math.random() * 0.9;
    }
  }

  /** The tile will not turn: a small wobble says so. */
  refuse(cell: number): void {
    const tile = this.tiles[cell];
    if (!tile) return;
    tile.shake = 1;
    this.flash(tile.links);
  }

  /** The marks of these switches blink, on the switches and on every tile they turn. */
  flash(links: number): void {
    for (const mark of this.marks) if ((mark.bit & links) !== 0) mark.flash = 1;
  }

  /** The player is on this tile: the marks of its switches glow. */
  point(cell: number): void {
    this.pointed = this.tiles[cell]?.links ?? 0;
  }

  /** The tiles these switches turn, for the arcs that jump out to them. */
  linked(links: number): Array<{ readonly x: number; readonly z: number }> {
    const out: Array<{ readonly x: number; readonly z: number }> = [];
    for (const tile of this.tiles) if (tile && tile.kind !== 'switch' && (tile.links & links) !== 0) out.push({ x: tile.x, z: tile.z });
    return out;
  }

  /** The board is solved: the live tiles hop in turn, the way the spark went. */
  rejoice(): void {
    this.tiles.forEach((tile, cell) => { if (tile && this.flow.depth[cell] >= 0) tile.hopIn = this.flow.depth[cell] * 0.05; });
  }

  /** Lift the tiles away, before the next level. */
  leave(): void {
    if (this.leaving === 0) this.leaving = 0.001;
  }

  /** The bulbs that burn now and how brightly, for the lights on the bench. */
  burning(): Glow[] {
    const out: Glow[] = [];
    for (const tile of this.tiles) if (tile && tile.halo && tile.glow > 0.01) out.push({ x: tile.x, z: tile.z, glow: tile.glow, red: tile.kind === 'dark' });
    return out;
  }

  update(dt: number, time: number, calm: boolean): void {
    this.age += dt;
    if (this.leaving > 0) this.leaving += dt;
    for (const mark of this.marks) {
      mark.flash = Math.max(0, mark.flash - dt * 2.4);
      mark.near += (((this.pointed & mark.bit) !== 0 ? 1 : 0) - mark.near) * (1 - Math.exp(-dt * 14));
      mark.material.emissiveIntensity = mark.rest + mark.near * (0.55 + (calm ? 0 : Math.sin(time * 5) * 0.12)) + mark.flash * 1.1;
    }
    for (const tile of this.tiles) {
      if (!tile) continue;
      tile.angle += (tile.wanted - tile.angle) * (1 - Math.exp(-dt * TURN_SPEED));
      const turning = Math.min(1, Math.abs(tile.wanted - tile.angle) * 2.2);
      tile.shake = Math.max(0, tile.shake - dt * 4);
      tile.swell = Math.max(0, tile.swell - dt * 2.2);
      tile.contact = Math.max(0, tile.contact - dt * 4.5);
      tile.jolt = Math.max(0, tile.jolt - dt * 1.6);
      if (tile.arrow) {
        // The spark keeps trying the wrong end, which is the one the arrow points to.
        if (tile.blocked && !calm && Math.random() < dt * 2.2) {
          const turned = tile.angle * Math.PI / 2;
          this.sparks.burst(tile.x + Math.sin(turned) * 0.42, WIRE_Y + 0.05, tile.z - Math.cos(turned) * 0.42, 4, 1.5, 0.35, 0.09, SCALD);
        }
        tile.arrow.color.lerpColors(ARROW, STOPPED, tile.blocked ? 1 : 0);
        tile.arrow.emissiveIntensity = tile.blocked ? 0.35 + tile.jolt * (calm ? 0.5 : 1.2 + Math.sin(time * 40) * 0.5) : 0;
      }
      tile.group.rotation.y = -tile.angle * Math.PI / 2 + Math.sin(tile.shake * 18) * tile.shake * 0.09;

      // In at the start of a level, a tile at a time from the near left; out again at the end.
      const arrive = calm ? 1 : Math.min(1, Math.max(0, (this.age - tile.drop) / 0.35));
      // It falls faster and faster, lands, and gives once.
      const settle = arrive < 0.72 ? Math.pow(arrive / 0.72, 2) : 1 - Math.sin((arrive - 0.72) / 0.28 * Math.PI) * 0.05;
      if (!tile.landed && arrive >= 0.72) { tile.landed = true; this.events.landed(tile.x); }
      if (tile.hopIn >= 0) {
        tile.hopIn -= dt;
        if (tile.hopIn < 0) tile.hop = 1;
      }
      tile.hop = Math.max(0, tile.hop - dt * 3.2);
      const gone = this.leaving > 0 ? Math.min(1, Math.max(0, (this.leaving - tile.drop * 0.6 + 0.12) / 0.22)) : 0;
      tile.group.position.y = (calm ? 0 : (1 - settle) * 1.6) + turning * 0.13 + (calm ? 0 : Math.sin(tile.hop * Math.PI) * 0.22) + (calm ? 0 : gone * 0.8);
      tile.group.scale.setScalar(Math.max(0.001, (0.6 + settle * 0.4) * (arrive > 0 ? 1 : 0) * (1 - gone) * (1 - turning * 0.06)));

      // The spark waits until the whole board is down.
      if (tile.live && tile.wait > 0 && this.laid) {
        tile.wait -= dt;
        if (tile.wait <= 0 && tile.halo) {
          tile.swell = 1;
          if (tile.kind === 'dark') {
            tile.shake = 1;
            this.sparks.burst(tile.x, TILE_TOP + 0.5, tile.z, calm ? 4 : 16, 2.4, 0.5, 0.11, SCALD);
            this.events.spoiled(tile.x, tile.z);
          } else {
            this.sparks.burst(tile.x, TILE_TOP + 0.4, tile.z, calm ? 6 : 22, 3.2, 0.6, 0.13);
            this.events.lit(this.tiles.filter((other) => other && isBulb(other.kind) && other.live && other.wait <= 0).length, tile.x, tile.z);
          }
        }
      }
      const on = tile.live && tile.wait <= 0 ? 1 : 0;
      tile.glow += (on - tile.glow) * (1 - Math.exp(-dt * (on ? 18 : 11)));
      const flicker = 1 + Math.sin(time * 21 + tile.x * 3 + tile.z * 5) * (calm ? 0 : 0.06);
      tile.wire.emissiveIntensity = tile.glow * (1.25 + tile.hop * 1.2) * flicker + tile.contact * (1 - tile.glow) * 0.5;
      if (tile.glass && tile.halo) {
        tile.glass.emissiveIntensity = tile.glow * (1.7 + tile.swell * 1.6);
        tile.glass.opacity = (tile.kind === 'dark' ? 0.72 : 0.42) + tile.glow * (tile.kind === 'dark' ? 0.2 : 0.5);
        tile.halo.opacity = tile.glow * (0.22 + tile.swell * 0.35);
      }
    }
    this.run(dt, calm);
  }

  /** Send beads of light from the battery to the ends of the live wires. */
  private run(dt: number, calm: boolean): void {
    for (const pulse of this.pulses) {
      if (pulse.path.length === 0) {
        pulse.mesh.visible = false;
        pulse.rest -= dt;
        if (pulse.rest <= 0) this.send(pulse);
        continue;
      }
      pulse.at += dt * PULSE_SPEED;
      if (pulse.at >= pulse.path.length) {
        // A loose end spits where the wire stops.
        const { x, y, z } = pulse.mesh.position;
        if (pulse.last !== -1 && !calm) {
          this.sparks.burst(x, y + 0.03, z, 4, 1.7, 0.4, 0.09);
          this.events.spat(x);
        }
        pulse.path = [];
        pulse.rest = 0.3 + Math.random() * 0.8;
        continue;
      }
      this.placePulse(pulse);
    }
  }

  private send(pulse: Pulse): void {
    const { depth, from } = this.flow;
    // Ends of the live wires: cells the spark goes on from to nowhere.
    const ends = depth.map((_, cell) => cell).filter((cell) => depth[cell] >= 0 && !from.includes(cell));
    if (ends.length === 0 || this.leaving > 0 || this.tiles.some((tile) => tile && tile.live && tile.wait > 0)) { pulse.rest = 0.3; return; }
    let cell = ends[Math.floor(Math.random() * ends.length)];
    const end = this.tiles[cell];
    const ways = end ? SIDES.filter((side) => side !== this.flow.entry[cell] && gives(end.kind, end.wanted & 3, side)) : [];
    pulse.last = ways.length > 0 ? ways[Math.floor(Math.random() * ways.length)] : -1;
    const path: number[] = [];
    while (cell >= 0) { path.unshift(cell); cell = from[cell]; }
    pulse.path = path;
    pulse.at = 0;
    this.placePulse(pulse);
  }

  /** In by one side of the tile, through the middle, out by the next: a curve on a bend, a line on the rest. */
  private placePulse(pulse: Pulse): void {
    const index = Math.floor(pulse.at);
    const cell = pulse.path[index];
    const tile = this.tiles[cell];
    if (!tile) return;
    const t = pulse.at - index;
    const entry = this.flow.entry[cell];
    const exit: Side | -1 = index === pulse.path.length - 1 ? pulse.last : opposite(this.flow.entry[pulse.path[index + 1]]);
    const into = (1 - t) * (1 - t) * 0.5;
    const out = t * t * 0.5;
    pulse.mesh.visible = true;
    pulse.mesh.position.set(
      tile.x + STEP_X[entry] * into + (exit < 0 ? 0 : STEP_X[exit] * out),
      WIRE_Y + 0.02,
      tile.z + STEP_Y[entry] * into + (exit < 0 ? 0 : STEP_Y[exit] * out),
    );
  }

  dispose(): void {
    this.group.removeFromParent();
    for (const thing of this.made) thing.dispose();
  }
}
