// What lies on the bench round the board: a hot soldering iron in its stand, a mug of
// cocoa, a sketchbook, a meter whose needle follows the bulbs, a spool, a screwdriver,
// and loose screws and resistors. Each is a few meshes at most, one for each material.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import type { Parts } from './parts';
import type { Layout } from './rules';
import { cocoa, dialFace, glaze, grain, makeRng, sketch } from './textures';

/** The dark patch under a thing: how wide and deep it is. */
export type Patch = (width: number, depth: number, round: boolean) => THREE.Mesh;

type Piece = readonly [THREE.BufferGeometry, THREE.Material];
type Place = readonly [x: number, z: number, turn: number];
type Name = 'iron' | 'mug' | 'book' | 'meter' | 'spool' | 'driver';

interface Prop {
  readonly name: Name;
  readonly group: THREE.Group;
  /** Loose bits keep this far from its middle. */
  readonly reach: number;
}

export interface Tools {
  readonly groups: readonly THREE.Object3D[];
  /** Where steam rises from the cocoa, and smoke from the tip of the iron. */
  readonly steam: THREE.Vector3;
  readonly smoke: THREE.Vector3;
  /** Lay everything out round a board: beside it, or above and below it on an upright screen. */
  arrange(layout: Layout, stand: THREE.Vector3, upright: boolean): void;
  /** lit is the share of bulbs that burn, which the needle shows. */
  update(dt: number, time: number, lit: number, calm: boolean): void;
}

export function buildTools(kit: Kit, parts: Parts, steel: THREE.Material, patch: Patch): Tools {
  const rough = grain(kit, 149, 30, 0.7);
  const fine = grain(kit, 151, 60, 0.6);
  const paint = (color: number, roughness: number): THREE.MeshStandardMaterial => new THREE.MeshStandardMaterial({ color, bumpMap: rough, bumpScale: 0.5, roughness });
  /** One mesh for each material used, so a detailed thing costs few draw calls. */
  const make = (pieces: readonly Piece[], shadow: THREE.Mesh | null): THREE.Group => {
    const group = new THREE.Group();
    const byMaterial = new Map<THREE.Material, THREE.BufferGeometry[]>();
    for (const [geometry, material] of pieces) {
      const flat = geometry.index ? geometry.toNonIndexed() : geometry;
      const list = byMaterial.get(material);
      if (list) list.push(flat); else byMaterial.set(material, [flat]);
    }
    byMaterial.forEach((list, material) => {
      const mesh = new THREE.Mesh(list.length === 1 ? list[0] : mergeGeometries(list), material);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
    });
    if (shadow) group.add(shadow);
    return group;
  };
  const lathe = (points: ReadonlyArray<readonly [number, number]>, around: number): THREE.BufferGeometry => new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), around);
  const tube = (points: ReadonlyArray<readonly [number, number, number]>, steps: number, radius: number): THREE.BufferGeometry => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z))), steps, radius, 8);

  // The spool of wire, with a loose end that wanders off.
  const card = paint(0xa98558, 0.86);
  const winding: Piece[] = [
    [lathe([[0.16, 0], [0.7, 0], [0.715, 0.035], [0.7, 0.07], [0.16, 0.07]], 40), card],
    [lathe([[0.16, 0.66], [0.7, 0.66], [0.715, 0.695], [0.7, 0.73], [0.16, 0.73]], 40), card],
    [new THREE.CylinderGeometry(0.17, 0.17, 0.72, 24, 1, true).translate(0, 0.36, 0), card],
    [new THREE.CircleGeometry(0.165, 24).rotateX(-Math.PI / 2).translate(0, 0.02, 0), paint(0x1a1512, 0.9)],
    [tube([[0.5, 0.3, 0.12], [0.72, 0.24, 0.3], [0.95, 0.06, 0.2], [1.2, 0.05, -0.15], [1.1, 0.05, -0.5], [1.32, 0.05, -0.66]], 40, 0.035), parts.copper],
  ];
  for (let i = 0; i < 9; i += 1) winding.push([new THREE.TorusGeometry(0.52 + (i % 2) * 0.02, 0.036, 8, 40).rotateX(Math.PI / 2).translate(0, 0.1 + i * 0.065, 0), parts.copper]);
  const spool = make(winding, patch(2, 2, true));

  // The screwdriver: a fluted handle with a rubber grip.
  const handle = lathe([[0.001, 0], [0.13, 0.01], [0.17, 0.1], [0.15, 0.3], [0.17, 0.75], [0.14, 0.92], [0.09, 1], [0.001, 1]], 8);
  const driver = make([
    [handle.rotateZ(Math.PI / 2).translate(0, 0.17, 0), paint(0x1f6f8b, 0.34)],
    [new THREE.TorusGeometry(0.155, 0.03, 8, 24).rotateY(Math.PI / 2).translate(-0.3, 0.17, 0), paint(0x18262c, 0.8)],
    [new THREE.TorusGeometry(0.165, 0.03, 8, 24).rotateY(Math.PI / 2).translate(-0.62, 0.17, 0), paint(0x18262c, 0.8)],
    [new THREE.CylinderGeometry(0.045, 0.045, 1.3, 16).rotateZ(Math.PI / 2).translate(0.64, 0.17, 0), steel],
    [new THREE.BoxGeometry(0.2, 0.03, 0.11).translate(1.36, 0.17, 0), steel],
  ], patch(2.7, 0.62, true));

  // A mug of cocoa, thick rimmed, with a band round it.
  const china = new THREE.MeshStandardMaterial({ map: glaze(kit), bumpMap: fine, bumpScale: 0.12, roughness: 0.24, metalness: 0 });
  const mug = make([
    [lathe([[0.001, 0.02], [0.36, 0.02], [0.42, 0.07], [0.46, 0.3], [0.47, 0.8], [0.455, 0.84], [0.43, 0.82], [0.42, 0.62]], 44), china],
    [new THREE.TorusGeometry(0.22, 0.06, 12, 24, Math.PI * 1.1).rotateZ(-Math.PI * 0.55).translate(0.47, 0.44, 0), china],
    [new THREE.CircleGeometry(0.43, 40).rotateX(-Math.PI / 2).translate(0, 0.7, 0), new THREE.MeshStandardMaterial({ map: cocoa(kit), bumpMap: fine, bumpScale: 0.06, roughness: 0.16 })],
  ], patch(1.5, 1.5, true));

  // The iron, nose up in a coil of spring wire on a cast foot, with its flex running off.
  const hot = new THREE.MeshStandardMaterial({ color: 0x8b6a52, bumpMap: fine, bumpScale: 0.3, roughness: 0.42, metalness: 0.6, emissive: 0xff5a14, emissiveIntensity: 1.1 });
  const cork = paint(0x2c4a63, 0.5);
  const tilt = 0.34;
  const lay = (geometry: THREE.BufferGeometry): THREE.BufferGeometry => geometry.rotateZ(-Math.PI / 2 + tilt).translate(0, 0.5, 0);
  const spring: Array<readonly [number, number, number]> = [];
  for (let i = 0; i <= 96; i += 1) {
    const a = (i / 96) * Math.PI * 2 * 7;
    const r = 0.15 + (i / 96) * 0.1;
    spring.push([Math.cos(a) * r, 0.86 - (i / 96) * 0.78, Math.sin(a) * r]);
  }
  const iron = make([
    [new RoundedBoxGeometry(0.86, 0.12, 0.62, 3, 0.05).translate(0.42, 0.06, 0), paint(0x23262b, 0.55)],
    [new THREE.CylinderGeometry(0.03, 0.03, 0.62, 10).translate(0.52, 0.4, 0), steel],
    [new RoundedBoxGeometry(0.34, 0.1, 0.4, 3, 0.04).translate(0.16, 0.15, 0), paint(0xc9a93a, 0.95)],
    [lay(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spring.map(([x, y, z]) => new THREE.Vector3(x, y, z))), 190, 0.017, 6)), steel],
    [lay(new THREE.CylinderGeometry(0.055, 0.06, 0.72, 16).translate(0, 0.36, 0)), steel],
    [lay(lathe([[0.001, 1.02], [0.018, 1], [0.045, 0.84], [0.048, 0.7], [0.001, 0.7]], 16)), hot],
    [lay(lathe([[0.001, 0.02], [0.13, 0.02], [0.15, -0.04], [0.105, -0.12], [0.1, -0.6], [0.13, -0.95], [0.1, -1.06], [0.001, -1.08]], 24)), cork],
    [lay(new THREE.TorusGeometry(0.112, 0.022, 8, 24).rotateX(Math.PI / 2).translate(0, -0.2, 0)), paint(0xd8762a, 0.5)],
    [tube([[-0.98, 0.15, 0], [-1.3, 0.05, 0.05], [-1.9, 0.045, 0.5], [-2.8, 0.045, 0.1], [-4.2, 0.045, 0.8], [-7, 0.045, -0.4], [-12, 0.045, 0.6]], 90, 0.045), paint(0x1b1b1f, 0.75)],
  ], patch(2.5, 0.95, true));

  // The sketchbook: the plan of a circuit, and the pencil it was drawn with.
  const page = sketch(kit);
  const pencil = lathe([[0.001, 0], [0.05, 0], [0.05, 1.5], [0.012, 1.68], [0.001, 1.7]], 6).rotateZ(Math.PI / 2).rotateY(0.6);
  const rings: Piece[] = Array.from({ length: 12 }, (_, i): Piece => [new THREE.TorusGeometry(0.07, 0.014, 6, 16).rotateY(0.2).translate(-1.05 + i * 0.19, 0.07, -1.42), steel]);
  const book = make([
    [new RoundedBoxGeometry(2.34, 0.05, 2.9, 2, 0.02).translate(0, 0.03, 0), paint(0x7d2f2a, 0.7)],
    [new THREE.BoxGeometry(2.2, 0.05, 2.76).translate(0, 0.075, 0), paint(0xd9cfb8, 0.95)],
    [new THREE.PlaneGeometry(2.2, 2.76).rotateX(-Math.PI / 2).translate(0, 0.102, 0), new THREE.MeshStandardMaterial({ map: page.map, bumpMap: page.bump, bumpScale: 0.35, roughness: 0.94 })],
    [pencil.translate(0.95, 0.155, 0.35), paint(0xe2a21c, 0.45)],
    ...rings,
  ], patch(2.9, 3.4, false));

  // The meter. Its needle swings to the share of bulbs that burn.
  const face = new THREE.MeshStandardMaterial({ map: dialFace(kit), bumpMap: fine, bumpScale: 0.05, roughness: 0.6, emissive: 0xffd9a0, emissiveIntensity: 0.12 });
  const lean = 0.34;
  const meter = make([
    [new RoundedBoxGeometry(1.5, 0.5, 1.24, 4, 0.09).translate(0, 0.27, 0), paint(0x39423f, 0.5)],
    [new RoundedBoxGeometry(1.36, 0.14, 0.9, 3, 0.05).rotateX(lean).translate(0, 0.52, -0.1), parts.bakelite],
    [new THREE.PlaneGeometry(1.2, 0.72).rotateX(-Math.PI / 2).rotateX(lean).translate(0, 0.596, -0.073), face],
    [new THREE.CylinderGeometry(0.09, 0.1, 0.09, 24).translate(-0.4, 0.55, 0.47), parts.brass],
    [new THREE.CylinderGeometry(0.09, 0.1, 0.09, 24).translate(0.4, 0.55, 0.47), parts.brass],
    [new THREE.CylinderGeometry(0.13, 0.15, 0.1, 6).translate(0, 0.55, 0.47), parts.bakelite],
    [tube([[-0.4, 0.58, 0.5], [-0.46, 0.5, 0.75], [-0.62, 0.06, 0.95], [-1.05, 0.05, 1.05], [-1.3, 0.05, 0.8]], 32, 0.032), paint(0x9c2b20, 0.55)],
    [tube([[0.4, 0.58, 0.5], [0.44, 0.5, 0.75], [0.5, 0.06, 1], [0.9, 0.05, 1.2], [1.3, 0.05, 1.0]], 32, 0.032), paint(0x1b1b1f, 0.55)],
  ], patch(2.1, 1.8, false));
  const pivot = new THREE.Group();
  pivot.position.set(0, 0.52, 0.21);
  pivot.rotation.x = lean;
  const needle = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.016, 0.6).translate(0, 0.14, -0.28), paint(0xb3261a, 0.5));
  needle.castShadow = true;
  pivot.add(needle);
  meter.add(pivot);

  const props: readonly Prop[] = [
    { name: 'iron', group: iron, reach: 1.5 },
    { name: 'mug', group: mug, reach: 0.95 },
    { name: 'book', group: book, reach: 1.95 },
    { name: 'meter', group: meter, reach: 1.35 },
    { name: 'spool', group: spool, reach: 1.25 },
    { name: 'driver', group: driver, reach: 1.5 },
  ];

  const bits: THREE.Group[] = [];
  const carbon = paint(0xd2b98b, 0.6);
  const brown = paint(0x7a3b12, 0.6);
  const dark = paint(0x111111, 0.6);
  const crimson = paint(0xc0392b, 0.6);
  for (let i = 0; i < 9; i += 1) {
    if (i % 4 < 2) {
      bits.push(make([
        [new THREE.CylinderGeometry(0.1, 0.07, 0.06, 18).rotateZ(Math.PI / 2).translate(-0.16, 0.1, 0), steel],
        [new THREE.CylinderGeometry(0.035, 0.03, 0.32, 10).rotateZ(Math.PI / 2).translate(0.02, 0.09, 0), steel],
        ...[0, 1, 2, 3].map((k): Piece => [new THREE.TorusGeometry(0.036, 0.009, 6, 12).rotateY(Math.PI / 2 + 0.2).translate(-0.02 + k * 0.05, 0.09, 0), steel]),
      ], patch(0.62, 0.32, true)));
    } else {
      bits.push(make([
        [new THREE.CapsuleGeometry(0.08, 0.26, 6, 16).rotateZ(Math.PI / 2).translate(0, 0.085, 0), carbon],
        [new THREE.CylinderGeometry(0.014, 0.014, 0.9, 6).rotateZ(Math.PI / 2).translate(0, 0.085, 0), steel],
        ...[brown, dark, crimson].map((band, k): Piece => [new THREE.CylinderGeometry(0.083, 0.083, 0.035, 18).rotateZ(Math.PI / 2).translate(-0.09 + k * 0.08, 0.085, 0), band]),
      ], patch(0.8, 0.34, true)));
    }
  }

  const steam = new THREE.Vector3();
  const smoke = new THREE.Vector3();
  let shown = 0;
  let speed = 0;

  return {
    groups: [...props.map((prop) => prop.group), ...bits],
    steam,
    smoke,
    arrange(layout, stand, upright) {
      const w = layout.width / 2;
      const h = layout.height / 2;
      const beside: Record<Name, Place> = {
        mug: [w + 1.75, -h + 0.35, -0.5],
        meter: [w + 1.95, Math.max(-h + 2.15, -0.3), -0.22],
        spool: [w + 1.7, Math.max(-h + 4.1, h - 0.7), 0.5],
        driver: [w * 0.35, h + 1.75, 0.12],
        iron: [-w - 2.3, Math.min(-h - 0.55, stand.z - 2.9), 0.5],
        book: [-w - 2.9, Math.max(h + 0.5, stand.z + 2.5), 0.3],
      };
      const stacked: Record<Name, Place> = {
        mug: [w - 0.8, -h - 1.5, -0.4],
        iron: [-w + 0.6, -h - 1.7, 0.3],
        spool: [0.6, -h - 3.6, 0.9],
        meter: [w - 1.1, h + 1.45, -0.12],
        book: [-w + 0.3, h + 2.35, 0.2],
        driver: [-w + 0.1, -h - 3.6, 0.2],
      };
      const taken: Array<readonly [number, number, number]> = [[stand.x, stand.z, 1.1]];
      for (const { name, group, reach } of props) {
        const [x, z, turn] = upright ? stacked[name] : beside[name];
        group.position.set(x, 0, z);
        group.rotation.y = turn;
        group.updateMatrixWorld();
        taken.push([x, z, reach]);
      }
      // Local to each thing: over the mug, and at the hot tip.
      steam.set(0, 0.78, 0).applyMatrix4(mug.matrixWorld);
      smoke.set(Math.cos(tilt) * 1.0, 0.5 + Math.sin(tilt) * 1.0, 0).applyMatrix4(iron.matrixWorld);

      // The loose bits fall where there is room.
      const rand = makeRng(layout.width * 31 + layout.height + (upright ? 7 : 0));
      for (const bit of bits) {
        let x = 0;
        let z = 0;
        for (let tries = 0; tries < 60; tries += 1) {
          x = (rand() * 2 - 1) * (w + (upright ? 1.2 : 4.6));
          z = (rand() * 2 - 1) * (h + (upright ? 4.6 : 1.7));
          const onBoard = Math.abs(x) < w + 0.75 && Math.abs(z) < h + 0.75;
          // Nothing small under the read-outs, near the right.
          const underReadouts = !upright && x > w - 1.5 && z > h + 0.2;
          if (!onBoard && !underReadouts && taken.every(([tx, tz, reach]) => Math.hypot(tx - x, tz - z) > reach + 0.35)) break;
        }
        bit.position.set(x, 0, z);
        bit.rotation.y = rand() * Math.PI * 2;
        taken.push([x, z, 0.3]);
      }
    },
    update(dt, time, lit, calm) {
      // A needle on a light spring: it overshoots a little and trembles while there is current.
      const steps = Math.max(1, Math.ceil(dt / 0.012));
      for (let i = 0; i < steps; i += 1) {
        speed += ((lit - shown) * 90 - speed * 9) * (dt / steps);
        shown += speed * (dt / steps);
      }
      pivot.rotation.y = 0.78 - Math.max(-0.05, Math.min(1.06, shown)) * 1.56 + (calm ? 0 : Math.sin(time * 23) * 0.008 * lit);
      hot.emissiveIntensity = 1.1 + (calm ? 0 : Math.sin(time * 1.7) * 0.25);
    },
  };
}
