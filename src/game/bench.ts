// The workbench at night: the planks, the lamp over them, the window the rain runs
// down, and the battery with its lead to the board. What lies about is in tools.ts.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Glow } from './board';
import type { Parts } from './parts';
import { BOARD_TOP, WIRE_Y } from './parts';
import { STEP_X, STEP_Y, type Layout } from './rules';
import { batteryWrap, contactPatch, grain, wood } from './textures';
import { buildTools, type Patch } from './tools';
import { RainWindow } from './window';

export const BATTERY_TOP = 0.86;
const BATTERY_RADIUS = 0.62;
/** From the edge of the board to the middle of the battery. */
const BATTERY_GAP = 1.12;
/** Bulbs that throw real light. The glow round each one is drawn whatever the number. */
const LAMPS: Record<Kit['quality'], number> = { low: 2, medium: 4, high: 6 };
/** Wide enough that its edge stays out of the picture when the largest board is shown small behind a menu. */
const BENCH = 112;
const NIGHT = 0x0d0b10;
const LAMP_POWER = 540;

export interface Bench {
  /** The middle of the battery's top, where Pikachu stands. */
  readonly stand: THREE.Vector3;
  /** Where the lead meets the board. */
  readonly plug: THREE.Vector3;
  readonly steam: THREE.Vector3;
  readonly smoke: THREE.Vector3;
  /** Set the battery, its lead and the tools round a board. */
  arrange(layout: Layout, upright: boolean): void;
  /** Light the bench from the bulbs that burn. */
  shine(bulbs: readonly Glow[]): void;
  /** Every lit thing on the bench swells for a moment: a board is solved. */
  surge(): void;
  /** Lightning, a long way off. */
  flicker(): void;
  /** Haze the far side of the bench, for a camera that far away. */
  haze(distance: number): void;
  update(dt: number, time: number, lit: number, calm: boolean): void;
}

/** The room the metal and the glass reflect: dark, with a warm lamp over it and a cold window to one side. */
function room(): THREE.Scene {
  const scene = new THREE.Scene();
  const panel = (red: number, green: number, blue: number, wide: number, tall: number, x: number, y: number, z: number): void => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(wide, tall), new THREE.MeshBasicMaterial({ color: new THREE.Color(red, green, blue), side: THREE.DoubleSide }));
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    scene.add(mesh);
  };
  scene.add(new THREE.Mesh(new THREE.BoxGeometry(20, 14, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.16, 0.12, 0.1), side: THREE.BackSide })));
  panel(0.34, 0.2, 0.11, 19, 19, 0, -6.8, 0.01);
  panel(16, 11, 6, 3.4, 3.4, -3, 6, 2);
  for (const [x, y] of [[-1.3, 3.4], [1.3, 3.4], [-1.3, 0.8], [1.3, 0.8]]) panel(1.6, 2.6, 4.2, 2.2, 2.2, 6 + x, y + 1, -8);
  panel(1.1, 0.8, 0.5, 1.2, 7, -9, 1, -3);
  panel(0.7, 0.6, 0.55, 7, 1, 2, 3, 9.4);
  return scene;
}

export function buildBench(kit: Kit, scene: THREE.Scene, parts: Parts): Bench {
  scene.background = new THREE.Color(NIGHT);
  const fog = new THREE.Fog(NIGHT, 20, 60);
  scene.fog = fog;
  const generator = new THREE.PMREMGenerator(kit.renderer);
  scene.environment = generator.fromScene(room(), 0.03).texture;
  scene.environmentIntensity = 0.5;
  generator.dispose();

  const planks = wood(kit);
  planks.map.repeat.set(BENCH / 12, BENCH / 12);
  planks.bump.repeat.set(BENCH / 12, BENCH / 12);
  const top = new THREE.Mesh(new THREE.PlaneGeometry(BENCH, BENCH).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: planks.map, bumpMap: planks.bump, bumpScale: 2.6, roughness: 0.66 }));
  top.receiveShadow = true;
  scene.add(top);

  // One warm lamp over the bench, up and to the left, that falls away towards the corners.
  const sky = new THREE.HemisphereLight(0x9fb4e8, 0x3a2414, 0.3);
  scene.add(sky);
  const lamp = new THREE.SpotLight(0xffdcaa, LAMP_POWER, 60, 0.5, 0.95, 2);
  lamp.position.set(-6, 15, 5);
  lamp.target.position.set(0, 0, 0);
  lamp.castShadow = true;
  lamp.shadow.camera.near = 6;
  lamp.shadow.camera.far = 32;
  lamp.shadow.bias = -0.0006;
  lamp.shadow.normalBias = 0.02;
  lamp.shadow.radius = 2.6;
  scene.add(lamp, lamp.target);
  const rain = new RainWindow(kit);
  scene.add(rain.light, rain.light.target);
  const glows = Array.from({ length: LAMPS.high }, () => {
    const light = new THREE.PointLight(0xffb84a, 0, 5.5, 1.7);
    light.position.y = 1.1;
    scene.add(light);
    return light;
  });

  // Where a thing meets the wood it is darker, whatever the lamp does. On low quality this is all the shadow there is.
  const under = [false, true].map((round) => new THREE.MeshBasicMaterial({ map: contactPatch(kit, round), color: 0x0a0503, transparent: true, opacity: 0.5, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  const flat = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const patch: Patch = (width, depth, round) => {
    const mesh = new THREE.Mesh(flat, under[round ? 1 : 0]);
    mesh.scale.set(width, 1, depth);
    mesh.position.y = 0.008;
    return mesh;
  };
  const underBoard = patch(1, 1, false);
  scene.add(underBoard);

  /** What the quality setting decides. It can change in the middle of a run. */
  let fitted: Kit['quality'] | null = null;
  const fit = (): void => {
    if (kit.quality === fitted) return;
    fitted = kit.quality;
    const size = fitted === 'high' ? 2048 : 1024;
    if (lamp.shadow.mapSize.x !== size) {
      lamp.shadow.mapSize.setScalar(size);
      lamp.shadow.map?.dispose();
      lamp.shadow.map = null;
    }
    // The number of lights only changes here, so no level makes the shaders build again.
    glows.forEach((light, i) => { light.visible = i < LAMPS[kit.quality]; });
    for (const material of under) material.opacity = fitted === 'low' ? 0.8 : 0.5;
  };
  fit();

  const cast = (mesh: THREE.Mesh, parent: THREE.Object3D): THREE.Mesh => {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  const battery = new THREE.Group();
  scene.add(battery);
  const brushed = grain(kit, 131, 18, 0.6);
  const wrap = new THREE.MeshStandardMaterial({ map: batteryWrap(kit), bumpMap: brushed, bumpScale: 0.3, roughness: 0.36, metalness: 0.25 });
  const steel = new THREE.MeshStandardMaterial({ color: 0xb9bec6, bumpMap: brushed, bumpScale: 0.6, roughness: 0.3, metalness: 0.9 });
  cast(new THREE.Mesh(new THREE.CylinderGeometry(BATTERY_RADIUS, BATTERY_RADIUS, 0.7, 48, 1, true), wrap), battery).position.y = 0.41;
  for (const y of [0.05, 0.77]) cast(new THREE.Mesh(new THREE.CylinderGeometry(BATTERY_RADIUS + 0.012, BATTERY_RADIUS + 0.012, 0.06, 48), steel), battery).position.y = y;
  cast(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.52, 0.07, 48), parts.brass), battery).position.y = BATTERY_TOP - 0.035;
  battery.add(patch(1.75, 1.75, true));

  // The lead is always live: Pikachu never lets go of it.
  const live = parts.copper.clone();
  const rubber = new THREE.MeshStandardMaterial({ color: 0x9c2b20, bumpMap: brushed, bumpScale: 0.3, roughness: 0.5 });
  const lead = cast(new THREE.Mesh(new THREE.BufferGeometry(), rubber), scene);
  const jack = cast(new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.13, 0.26), live), scene);

  const tools = buildTools(kit, parts, steel, patch);
  scene.add(...tools.groups);

  const stand = new THREE.Vector3();
  let swell = 0;
  return {
    stand,
    plug: jack.position,
    steam: tools.steam,
    smoke: tools.smoke,
    arrange(layout, upright) {
      const { x, y, side } = layout.feed;
      const outX = STEP_X[side];
      const outZ = STEP_Y[side];
      const edgeX = x - (layout.width - 1) / 2 + outX * 0.5;
      const edgeZ = y - (layout.height - 1) / 2 + outZ * 0.5;
      stand.set(edgeX + outX * BATTERY_GAP, BATTERY_TOP, edgeZ + outZ * BATTERY_GAP);
      battery.position.set(stand.x, 0, stand.z);
      battery.rotation.y = 0.5;
      jack.position.set(edgeX + outX * 0.13, WIRE_Y - 0.02, edgeZ + outZ * 0.13);
      jack.rotation.y = -side * Math.PI / 2 + Math.PI / 2;
      const from = new THREE.Vector3(stand.x - outX * (BATTERY_RADIUS - 0.04), 0.76, stand.z - outZ * (BATTERY_RADIUS - 0.04) + 0.1);
      const curve = new THREE.CatmullRomCurve3([
        from,
        new THREE.Vector3(from.x - outX * 0.14, 0.82, from.z + 0.06),
        new THREE.Vector3(edgeX + outX * 0.3, 0.56, edgeZ + outZ * 0.3 + 0.05),
        new THREE.Vector3(edgeX + outX * 0.12, WIRE_Y, edgeZ + outZ * 0.12),
      ]);
      lead.geometry.dispose();
      lead.geometry = new THREE.TubeGeometry(curve, 24, 0.055, 10);
      // The pool of lamplight is as wide as the board needs.
      lamp.angle = 0.34 + Math.max(layout.width, layout.height) * 0.022;
      underBoard.scale.set(layout.width + 1.5, 1, layout.height + 1.5);
      tools.arrange(layout, stand, upright);
    },
    shine(bulbs) {
      glows.forEach((light, i) => {
        const bulb = i < bulbs.length ? bulbs[i] : null;
        light.intensity = bulb ? bulb.glow * (3.6 + swell * 4) : 0;
        if (!bulb) return;
        light.color.setHex(bulb.red ? 0xff3a1c : 0xffb84a);
        light.position.set(bulb.x, BOARD_TOP + 0.95, bulb.z);
      });
    },
    surge() { swell = 1; },
    flicker() { rain.flicker(); },
    haze(distance) {
      fog.near = distance + 1.5;
      fog.far = distance + 30;
    },
    update(dt, time, lit, calm) {
      fit();
      swell = Math.max(0, swell - dt * 0.9);
      // The lamp dips a little as bulbs come on, so their own light tells.
      lamp.intensity = LAMP_POWER * (1 - lit * 0.16);
      live.emissiveIntensity = 1.15 + swell * 0.8 + (calm ? 0 : Math.sin(time * 19) * 0.05);
      rain.update(dt, calm);
      tools.update(dt, time, lit, calm);
    },
  };
}
