// Spark Circuit: turn the wire tiles until Pikachu's spark reaches every bulb on
// the board at once.
//
// This file is the run: which level is up, what the player's moves do, and when it
// is won. The rules of a board are in rules.ts and the boards in levels.ts; board.ts,
// pikachu.ts, bench.ts, air.ts, effects.ts and marker.ts are what is seen, overlay.ts
// what is written over it, sound.ts what is heard.
//
// Nothing is timed and nothing can be lost.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { Air } from './air';
import { buildBench } from './bench';
import { BoardView } from './board';
import { Cursor } from './controls';
import { Effects, GOLD, GREEN, PINK, RED } from './effects';
import { Framing } from './framing';
import { LEVELS, SHOWCASE } from './levels';
import { Marker } from './marker';
import { MARKS, Overlay } from './overlay';
import { createParts, TILE_TOP } from './parts';
import { createPicture } from './picture';
import { buildPikachu } from './pikachu';
import { Circuit, ROUND, type Layout } from './rules';
import { createSound } from './sound';
import { Sparks } from './sparks';

/** The points for a level: half for lighting it, half for wasting no turns. */
const LEVEL_POINTS = 500;
const TIDY_POINTS = 500;
const COST_OF_A_TURN = 20;
/** How long a lit board is enjoyed before the next one, and how soon a press may hurry it along. */
const ENJOY = 3;
const SKIP_AFTER = 1;
const LEAVE_BEFORE = 0.45;
/** A board lit within this many turns of the fewest earns two marks out of three. */
const CLOSE = 6;
/** Seconds between one roll of thunder and the next. */
const THUNDER = 55;

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  kit.renderer.toneMappingExposure = 1.08;
  const framing = new Framing();
  const camera = framing.camera;
  const parts = createParts(kit);
  const bench = buildBench(kit, scene, parts);
  const sparks = new Sparks(kit.quality === 'low' ? 160 : 400);
  const marker = new Marker(kit);
  const pikachu = buildPikachu(kit);
  const sound = createSound(kit);
  const cursor = new Cursor();
  const effects = new Effects(kit);
  const air = new Air(kit);
  const overlay = new Overlay(kit);
  scene.add(sparks.points, marker.mesh, pikachu.group, effects.group, air.group);

  let index = 0;
  let circuit = new Circuit(SHOWCASE);
  let board: BoardView | null = null;
  /** Seconds since the board was solved, or -1 while it is not. */
  let lit = -1;
  let cheered = false;
  let solved = 0;
  let score = 0;
  let turns = 0;
  let undos = 0;
  let restarts = 0;
  /** Boards lit in the fewest turns there are. */
  let perfect = 0;
  let running = false;
  /** The level sits on an upright screen: the tools go above and below the board, not beside it. */
  let upright = kit.hud.layout().shape === 'upright';
  let thunderIn = THUNDER * 0.6;
  /** How soon the next tile may clack as it lands, and the next loose end may be heard. */
  let quietFor = 0;
  /** Whether the opening hint was said: it waits for the first frame, which knows what the player is using. */
  let greeted = false;
  /** Said once a level: it is worth knowing, not worth hearing every time. */
  let toldOfDiode = false;
  let time = 0;
  const cheek = new THREE.Vector3();
  const near = new THREE.Vector3();
  const far = new THREE.Vector3();
  const buffer = new THREE.Vector2();

  const cell = (): number => cursor.y * circuit.layout.width + cursor.x;
  const howTo = (input: InputState): string => {
    if (input.device === 'touch') return 'Drag to pick a tile, then tap Turn.';
    if (input.device === 'gamepad') return 'Pick a tile with the stick and press A to turn it.';
    return 'Pick a tile with the mouse or arrow keys, then click or press Space to turn it.';
  };

  const readouts = (): void => {
    const { lit: burning, bulbs, dark, spoiled } = circuit.flow;
    kit.hud.objective(`Level ${index + 1} of ${LEVELS.length}: light ${bulbs} bulbs${dark > 0 ? `, keep ${dark} dark` : ''}`);
    kit.hud.counter('bulbs', 'Bulbs lit', `${burning} / ${bulbs}`);
    kit.hud.counter('dark', 'Kept dark', dark > 0 ? `${dark - spoiled} / ${dark}` : null);
    kit.hud.counter('turns', 'Turns', String(circuit.count));
    kit.hud.counter('score', 'Score', String(score));
  };

  /** The kit lists read-outs in the order they were first given, so each level gives them afresh. */
  const clearReadouts = (): void => {
    for (const id of ['bulbs', 'dark', 'turns', 'score']) kit.hud.counter(id, '', null);
  };

  /** Where on the board something is, from left (-1) to right (1), for the ear. */
  const panOf = (x: number): number => x / Math.max(1, circuit.layout.width / 2);

  /** Lay a board out on the bench. */
  const lay = (layout: Layout, snap: boolean): void => {
    lit = -1;
    cheered = false;
    toldOfDiode = false;
    circuit = new Circuit(layout);
    board?.dispose();
    board = new BoardView(circuit.layout, circuit.turns, circuit.flow, parts, sparks, {
      lit: (burning, x, z) => {
        effects.wave(x, TILE_TOP + 0.05, z, GOLD, 1.7, 0.7);
        if (running) { sound.ring(burning, panOf(x)); air.startle(); }
      },
      spoiled: (x, z) => {
        effects.wave(x, TILE_TOP + 0.05, z, RED, 1.5, 0.8);
        if (!running) return;
        sound.play('spoiled', panOf(x));
        kit.hud.say(circuit.flow.lit === circuit.flow.bulbs ? 'Every bulb is lit, but a caged one is too.' : 'A caged bulb is lit. Turn the spark away from it.', 3.5);
      },
      blocked: (x) => {
        if (!running) return;
        sound.play('blocked', panOf(x));
        if (!toldOfDiode) kit.hud.say('The spark ran into the wrong end of a diode.', 3.5);
        toldOfDiode = true;
      },
      landed: (x) => {
        if (!running || quietFor > 0) return;
        quietFor = 0.035;
        sound.play('deal', panOf(x));
      },
      spat: (x) => {
        if (!running || quietFor > 0) return;
        quietFor = 0.12;
        sound.play('fizz', panOf(x));
      },
    });
    scene.add(board.group);
    bench.arrange(circuit.layout, upright);
    air.place(bench.steam, bench.smoke);
    pikachu.group.position.copy(bench.stand);
    pikachu.group.rotation.y = 0.42;
    const { width, height, feed } = circuit.layout;
    cursor.place(feed.x, feed.y, width, height);
    marker.place(board.xOf(cell()), board.zOf(cell()));
    // The corners of the board, and a box round Pikachu with room to hop.
    const w = width / 2 + 0.25;
    const h = height / 2 + 0.25;
    const { x, y, z } = bench.stand;
    framing.hold([
      new THREE.Vector3(-w, 0.3, -h), new THREE.Vector3(w, 0.3, -h), new THREE.Vector3(-w, 0, h), new THREE.Vector3(w, 0, h),
      new THREE.Vector3(x - 0.7, 0, z + 0.6), new THREE.Vector3(x - 0.75, y + 1.2, z), new THREE.Vector3(x, y + 2.38, z - 0.25),
    ], snap);
  };

  const open = (next: number, snap: boolean): void => {
    clearReadouts();
    index = next;
    sound.level(index);
    effects.clear();
    lay(LEVELS[index].layout, snap);
    overlay.level(index + 1, LEVELS.length, LEVELS[index].name);
    // The spark leaps from Pikachu's cheek down to the board as it is plugged in.
    if (!kit.reducedMotion) for (let i = 0; i < 3; i += 1) effects.bolt(near.set(bench.stand.x + 0.32, bench.stand.y + 0.98, bench.stand.z + 0.24), bench.plug, GOLD, 0.24, 0.05, 0.1, 0.3 + i * 0.16);
  };

  /** Arcs from a switch to every tile it turned. */
  const reach = (links: number, x: number, z: number): void => {
    const tint = links === ROUND ? PINK : GREEN;
    effects.wave(x, TILE_TOP + 0.06, z, tint, 1.4, 0.55);
    for (const tile of board?.linked(links) ?? []) {
      effects.wave(tile.x, TILE_TOP + 0.06, tile.z, tint, 0.95, 0.5, 0.1);
      if (kit.reducedMotion) continue;
      effects.bolt(near.set(x, TILE_TOP + 0.3, z), far.set(tile.x, TILE_TOP + 0.12, tile.z), tint, 0.3, 0.045, 0.45);
      sparks.burst(tile.x, TILE_TOP + 0.12, tile.z, 6, 1.6, 0.35, 0.09, tint);
    }
  };

  /** The tiles moved: show it, and see whether that was the last of it. */
  const settle = (): void => {
    board?.show(circuit.turns, circuit.flow);
    readouts();
    pikachu.notice();
    if (!circuit.solved) return;
    lit = 0;
    solved += 1;
    score += LEVEL_POINTS + Math.max(0, TIDY_POINTS - Math.max(0, circuit.count - LEVELS[index].par) * COST_OF_A_TURN);
    turns += circuit.count;
    if (circuit.count <= LEVELS[index].par) perfect += 1;
    readouts();
  };

  /** The press on this tile did nothing: say so, and why if there is a reason worth giving. */
  const refuse = (): void => {
    sound.play('refuse', board ? panOf(board.xOf(cell())) : 0);
    marker.refuse();
    board?.refuse(cell());
    const piece = circuit.layout.pieces[cell()];
    if (!piece) return;
    if (piece.links > 0) kit.hud.say(piece.links > 2 ? 'Bolted down. Either switch turns this tile.' : 'Bolted down. The switch with the same mark turns this tile.', 3);
    else if (piece.kind === 'diode') kit.hud.say('Bolted down. This diode stays as it is.', 3);
    else kit.hud.say('Bulbs are bolted down. Bring the wire to them.', 3);
  };

  const turn = (): void => {
    marker.press();
    if (!circuit.turn(cell())) { refuse(); return; }
    const piece = circuit.layout.pieces[cell()];
    const x = board ? board.xOf(cell()) : 0;
    const z = board ? board.zOf(cell()) : 0;
    if (piece && piece.kind === 'switch') {
      sound.play('switch', panOf(x));
      board?.flash(piece.links);
      reach(piece.links, x, z);
    } else {
      sound.play('turn', panOf(x));
    }
    settle();
  };

  const finish = (): void => {
    running = false;
    const fewest = LEVELS.reduce((sum, level) => sum + level.par, 0);
    pikachu.cheer();
    sound.play('finish');
    kit.end({
      won: true,
      title: 'Every board is lit',
      reason: turns === fewest ? 'Not one turn wasted. Pikachu could not have wired it better.' : 'Pikachu got the spark to every bulb on the bench.',
      results: [
        { label: 'Boards lit', value: `${solved} of ${LEVELS.length}` },
        { label: 'Turns', value: String(turns) },
        { label: 'Fewest possible', value: String(fewest) },
        { label: 'Perfect boards', value: `${perfect} of ${LEVELS.length}` },
        { label: 'Undos', value: String(undos) },
        { label: 'Restarts', value: String(restarts) },
      ],
    });
  };

  /** Arcs leap from the battery's rider to every lit bulb, and each one throws a shower. */
  const celebrated = (): void => {
    if (!board) return;
    board.burning().forEach((bulb, i) => {
      if (bulb.red) return;
      effects.wave(bulb.x, TILE_TOP + 0.05, bulb.z, GOLD, 2.1, 0.9, i * 0.09);
      if (kit.reducedMotion) return;
      sparks.burst(bulb.x, TILE_TOP + 0.6, bulb.z, 26, 4.2, 0.95, 0.12);
      for (let k = 0; k < 2; k += 1) effects.bolt(near.set(bench.stand.x + 0.3, bench.stand.y + 1.1, bench.stand.z + 0.2), far.set(bulb.x, TILE_TOP + 0.6, bulb.z), GOLD, 0.34, 0.06, 0.9, i * 0.09 + k * 0.32);
    });
  };

  /** A board is solved: let the spark get there, cheer, then go on. */
  const celebrate = (dt: number, hurry: boolean): void => {
    const before = lit;
    lit += dt;
    if (hurry && lit > SKIP_AFTER && lit < ENJOY - LEAVE_BEFORE) lit = ENJOY - LEAVE_BEFORE;
    const last = solved === LEVELS.length;
    if (!cheered && lit > 0.55) {
      cheered = true;
      pikachu.cheer();
      sound.play('solve');
      sound.cheer();
      board?.rejoice();
      bench.surge();
      air.startle();
      if (!kit.reducedMotion) framing.nudge();
      const { par } = LEVELS[index];
      const over = circuit.count - par;
      const marks = over <= 0 ? MARKS : over <= CLOSE ? MARKS - 1 : 1;
      overlay.lit(marks === MARKS ? 'Perfect' : marks > 1 ? 'Well wired' : 'All lit', over <= 0 ? `${circuit.count} turns, the fewest there are` : `${circuit.count} turns. The fewest is ${par}`, marks);
      kit.hud.say('Every bulb is lit!', 2);
      celebrated();
    }
    if (!last && before < ENJOY - LEAVE_BEFORE && lit >= ENJOY - LEAVE_BEFORE) { board?.leave(); sound.play('sweep'); }
    if (lit < ENJOY) return;
    if (last) { finish(); return; }
    pikachu.calmDown();
    open(index + 1, false);
    readouts();
    kit.hud.say(LEVELS[index].hint, 8);
  };

  /** Everything that moves whether or not a run is being played. */
  const animate = (dt: number): void => {
    time += dt;
    const calm = kit.reducedMotion;
    const { bulbs, depth } = circuit.flow;
    quietFor = Math.max(0, quietFor - dt);
    const turned = kit.hud.layout().shape === 'upright';
    if (turned !== upright) {
      upright = turned;
      bench.arrange(circuit.layout, upright);
      air.place(bench.steam, bench.smoke);
    }
    thunderIn -= dt;
    if (thunderIn < 0) {
      thunderIn = THUNDER * (0.7 + Math.random() * 0.8);
      bench.flicker();
      sound.play('thunder');
    }
    board?.update(dt, time, calm);
    if (board) {
      const x = board.xOf(cell()) + cursor.leanX * 0.22;
      const z = board.zOf(cell()) + cursor.leanY * 0.22;
      marker.update(dt, x, z, time, running && lit < 0 && board.laid, calm);
      pikachu.watch(x, z);
      board.point(running && lit < 0 ? cell() : -1);
      const burning = board.burning();
      bench.shine(burning);
      air.update(dt, burning, buffer.y, camera.fov, calm);
    }
    bench.update(dt, time, circuit.flow.lit / bulbs, calm);
    effects.update(dt, camera);
    overlay.update(dt, calm);
    pikachu.update(dt, time, calm);
    if (!calm && Math.random() < dt * (pikachu.cheering ? 14 : 0.7)) {
      pikachu.cheeks[Math.random() < 0.5 ? 0 : 1].getWorldPosition(cheek);
      sparks.burst(cheek.x, cheek.y, cheek.z, pikachu.cheering ? 5 : 3, 1.8, 0.35, 0.09);
    }
    kit.renderer.getDrawingBufferSize(buffer);
    sparks.update(dt, buffer.y, camera.fov);
    framing.update(dt, kit.hud.layout(), !running);
    bench.haze(framing.away);
    sound.update(dt, circuit.flow.lit / bulbs, depth.filter((d) => d >= 0).length / depth.length);
  };

  lay(SHOWCASE, true);

  return {
    scene,
    camera,
    render: createPicture(kit, scene, camera),
    start() {
      solved = 0;
      score = 0;
      turns = 0;
      undos = 0;
      restarts = 0;
      perfect = 0;
      running = true;
      sparks.clear();
      pikachu.calmDown();
      open(0, true);
      readouts();
      greeted = false;
    },
    update(dt, input) {
      if (!greeted) {
        greeted = true;
        kit.hud.say(`${LEVELS[0].hint} ${howTo(input)}`, 10);
      }
      const moved = cursor.update(dt, input);
      const press = cursor.presses(input);
      if (lit >= 0) {
        celebrate(dt, press.turn);
      } else {
        if (moved) sound.play('step');
        if (press.turn) {
          turn();
        } else if (press.undo) {
          if (circuit.undo()) { undos += 1; sound.play('undo'); settle(); } else { sound.play('refuse'); marker.refuse(); }
        } else if (press.restart) {
          if (circuit.restart()) {
            restarts += 1;
            sound.play('restart');
            settle();
            // The hint of the last board is the way into it, so starting that board over gives it again.
            if (index === LEVELS.length - 1) kit.hud.say(LEVELS[index].hint, 8);
          } else { sound.play('refuse'); marker.refuse(); }
        }
      }
      animate(dt);
    },
    idle(dt) {
      // Quit to the title in the middle of a run: the show board comes back. A finished run leaves its last board lit.
      if (running) {
        running = false;
        overlay.clear();
        effects.clear();
        pikachu.calmDown();
        sound.level(0);
        lay(SHOWCASE, true);
      }
      animate(dt);
    },
    snapshot() {
      return {
        score,
        progress: solved / LEVELS.length,
        health: 1,
        stats: {
          level: index + 1,
          levels: LEVELS.length,
          solved,
          moves: circuit.count,
          totalMoves: turns + (lit < 0 ? circuit.count : 0),
          fewestMoves: LEVELS[index].par,
          bulbs: circuit.flow.bulbs,
          bulbsLit: circuit.flow.lit,
          bulbsToKeepDark: circuit.flow.dark,
          bulbsSpoiled: circuit.flow.spoiled,
          undos,
          restarts,
          perfect,
        },
      };
    },
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Spark Circuit',
  tagline: 'A wiring puzzle with Pikachu',
  briefing: 'A rainy night, a warm lamp and eight dark circuit boards. Turn the wire tiles until Pikachu\'s spark reaches every bulb on a board at once. There is no clock and no way to lose, and every move can be undone.',
  theme: { accent: '#ffcf33', ink: '#fbf3e4', surface: '#1b120b' },
  actions: { primary: 'Turn', secondary: 'Undo', use: 'Restart' },
  setup,
};
