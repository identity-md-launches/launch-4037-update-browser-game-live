// Pikachu, modelled from simple solids: idles on the battery, watches the tile the
// player is on, crackles at the cheeks, and cheers when a board lights up.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { grain } from './textures';

const CHEER_SECONDS = 2.4;

export interface Pikachu {
  readonly group: THREE.Group;
  /** Where the cheeks are, for sparks. */
  readonly cheeks: readonly THREE.Object3D[];
  /** Turn the head towards a point on the bench. */
  watch(x: number, z: number): void;
  /** A blink and a twitch of the ears, when the player acts. */
  notice(): void;
  cheer(): void;
  calmDown(): void;
  readonly cheering: boolean;
  update(dt: number, time: number, calm: boolean): void;
}

export function buildPikachu(kit: Kit): Pikachu {
  const fur = grain(kit, 101, 40, 0.8);
  const smooth = grain(kit, 103, 6, 0.2);
  const yellow = new THREE.MeshStandardMaterial({ color: 0xf6bb12, bumpMap: fur, bumpScale: 0.7, roughness: 0.78 });
  const brown = new THREE.MeshStandardMaterial({ color: 0x8a4a1c, bumpMap: fur, bumpScale: 0.7, roughness: 0.82 });
  const black = new THREE.MeshStandardMaterial({ color: 0x17130f, bumpMap: fur, bumpScale: 0.4, roughness: 0.6 });
  const eyeBlack = new THREE.MeshStandardMaterial({ color: 0x0e0b0a, bumpMap: smooth, bumpScale: 0.05, roughness: 0.12 });
  const white = new THREE.MeshStandardMaterial({ color: 0xffffff, bumpMap: smooth, bumpScale: 0.05, roughness: 0.3, emissive: 0xffffff, emissiveIntensity: 0.35 });
  const red = new THREE.MeshStandardMaterial({ color: 0xd9301c, bumpMap: smooth, bumpScale: 0.2, roughness: 0.55, emissive: 0xff5a1c, emissiveIntensity: 0 });
  const tongue = new THREE.MeshStandardMaterial({ color: 0xc8444a, bumpMap: smooth, bumpScale: 0.2, roughness: 0.6 });

  const ball = new THREE.SphereGeometry(1, 32, 24);
  const group = new THREE.Group();
  const solid = (geometry: THREE.BufferGeometry, material: THREE.Material, parent: THREE.Object3D, x: number, y: number, z: number, sx = 1, sy = sx, sz = sx): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.scale.set(sx, sy, sz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  // Body: a pear, wide at the seat.
  const body = new THREE.Group();
  group.add(body);
  const pear = [[0.001, 0], [0.24, 0.01], [0.37, 0.09], [0.42, 0.24], [0.4, 0.42], [0.34, 0.6], [0.28, 0.74], [0.2, 0.84], [0.001, 0.9]].map(([r, y]) => new THREE.Vector2(r, y));
  solid(new THREE.LatheGeometry(pear, 32), yellow, body, 0, 0.02, 0, 1, 1, 0.92);
  for (const [y, r] of [[0.4, 0.385], [0.57, 0.34]]) {
    const stripe = solid(new THREE.TorusGeometry(r, 0.045, 10, 24, Math.PI * 0.62), brown, body, 0, y, -0.012, 1, 1, 1);
    stripe.rotation.set(Math.PI / 2, 0, Math.PI + Math.PI * 0.19);
  }
  const feet = [-1, 1].map((side) => {
    const foot = solid(ball, yellow, body, side * 0.21, 0.06, 0.3, 0.12, 0.075, 0.2);
    foot.rotation.y = side * 0.3;
    return foot;
  });

  // Arms turn at the shoulder.
  const arms = [-1, 1].map((side) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.3, 0.62, 0.1);
    body.add(shoulder);
    solid(new THREE.CapsuleGeometry(0.075, 0.2, 6, 14), yellow, shoulder, 0, -0.14, 0);
    return shoulder;
  });

  // Tail: the lightning bolt, brown where it joins.
  const tail = new THREE.Group();
  tail.position.set(0, 0.2, -0.36);
  body.add(tail);
  const plate = (points: ReadonlyArray<readonly [number, number]>, material: THREE.Material): void => {
    const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
    const mesh = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }), material);
    mesh.castShadow = true;
    tail.add(mesh);
  };
  plate([[-0.05, 0], [0.05, 0], [0.09, 0.2], [0.22, 0.17], [0.27, 0.34], [0.12, 0.39], [0.08, 0.26], [-0.02, 0.28]], brown);
  plate([[0.12, 0.39], [0.27, 0.34], [0.3, 0.42], [0.56, 0.35], [0.82, 0.98], [0.4, 1.12], [0.3, 0.78], [0.16, 0.82], [0.06, 0.5], [0.15, 0.47]], yellow);
  tail.rotation.set(-0.35, 0.35, -0.7);

  // Head, a little too big for the body, as it should be.
  const head = new THREE.Group();
  head.position.set(0, 0.96, 0.02);
  group.add(head);
  const RX = 0.46;
  const RY = 0.385;
  const RZ = 0.4;
  solid(ball, yellow, head, 0, 0.16, 0, RX, RY, RZ);
  for (const side of [-1, 1]) solid(ball, yellow, head, side * 0.2, 0.02, 0.1, 0.24, 0.2, 0.26);
  const eyes = [-1, 1].map((side) => {
    const eye = new THREE.Group();
    eye.position.set(side * 0.195, 0.2, 0.345);
    head.add(eye);
    solid(ball, eyeBlack, eye, 0, 0, 0, 0.08, 0.09, 0.045);
    solid(ball, white, eye, -0.022, 0.036, 0.036, 0.03, 0.032, 0.018);
    return eye;
  });
  solid(ball, black, head, 0, 0.105, 0.41, 0.026, 0.016, 0.016);
  const cheeks = [-1, 1].map((side) => {
    const cheek = solid(ball, red, head, side * 0.325, 0.045, 0.265, 0.1, 0.1, 0.045);
    cheek.rotation.y = side * 0.85;
    return cheek;
  });
  for (const side of [-1, 1]) {
    const lip = solid(new THREE.TorusGeometry(0.045, 0.009, 6, 14, Math.PI), black, head, side * 0.045, 0.06, 0.39);
    lip.rotation.z = Math.PI;
  }
  const mouth = solid(ball, tongue, head, 0, 0.02, 0.35, 0.085, 0.001, 0.05);
  const ears = [-1, 1].map((side) => {
    const ear = new THREE.Group();
    ear.position.set(side * 0.25, 0.42, -0.03);
    head.add(ear);
    const profile = (points: number[][]): THREE.BufferGeometry => new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), 18);
    solid(profile([[0.075, 0], [0.115, 0.14], [0.12, 0.28], [0.098, 0.42]]), yellow, ear, 0, -0.04, 0, 1, 1, 0.62);
    solid(profile([[0.098, 0.42], [0.066, 0.54], [0.028, 0.65], [0.001, 0.69]]), black, ear, 0, -0.04, 0, 1, 1, 0.62);
    return ear;
  });

  let watchX = 0;
  let watchZ = 1;
  let yaw = 0;
  let nod = 0;
  let cheerFor = 0;
  let joy = 0;
  let twitch = 0;
  let blinkIn = 2;
  const here = new THREE.Vector3();

  return {
    group,
    cheeks,
    watch(x, z) { watchX = x; watchZ = z; },
    notice() { twitch = 1; },
    cheer() { cheerFor = CHEER_SECONDS; },
    calmDown() { cheerFor = 0; },
    get cheering() { return cheerFor > 0; },
    update(dt, time, calm) {
      cheerFor = Math.max(0, cheerFor - dt);
      const happy = cheerFor > 0;
      joy += ((happy ? 1 : 0) - joy) * (1 - Math.exp(-dt * 9));
      twitch = Math.max(0, twitch - dt * 3);

      // Hops, in pairs, with a squash as the feet land.
      const beat = (time * 2.5) % 1;
      const hop = calm ? 0 : joy * Math.sin(beat * Math.PI);
      const squash = calm ? 0 : joy * Math.max(0, 1 - beat * 7) * 0.12;
      const breath = Math.sin(time * 2.1) * 0.014;
      body.position.y = hop * 0.3;
      head.position.y = 0.96 + hop * 0.32 - squash * 0.7 + breath * 1.4;
      body.scale.set(1 + squash - breath * 0.4, 1 - squash + breath, 1 + squash);

      // Look at the tile in play; up at the player when cheering.
      group.getWorldPosition(here);
      const aim = Math.atan2(watchX - here.x, watchZ - here.z + 1.2) - group.rotation.y;
      const wantYaw = happy ? Math.sin(time * 5) * 0.16 : Math.max(-0.75, Math.min(0.75, aim * 0.75));
      yaw += (wantYaw - yaw) * (1 - Math.exp(-dt * 7));
      nod += ((happy ? -0.42 : -0.2) - nod) * (1 - Math.exp(-dt * 7));
      head.rotation.set(nod, yaw, joy * Math.sin(time * 7.8) * (calm ? 0.04 : 0.1));

      arms.forEach((arm, i) => {
        const side = i === 0 ? -1 : 1;
        arm.rotation.set(-0.75 * (1 - joy) - 0.3 * joy, 0, side * (0.35 + joy * (2.15 + (calm ? 0 : Math.sin(time * 15.7) * 0.25))));
      });
      ears.forEach((ear, i) => {
        const side = i === 0 ? -1 : 1;
        ear.rotation.set(-0.12 - hop * 0.2, 0, -side * (0.5 - joy * 0.2 + Math.sin(time * 1.3 + i) * 0.04 + Math.sin(twitch * 14) * twitch * 0.12));
      });
      feet.forEach((foot, i) => { foot.rotation.x = -hop * 0.5 + (i === 0 ? 0 : 0.05); });
      tail.rotation.z = -0.7 + Math.sin(time * (2 + joy * 9)) * (0.05 + joy * 0.12);

      blinkIn -= dt;
      if (blinkIn < 0) blinkIn = 2 + Math.random() * 3.5;
      const shut = blinkIn < 0.12 ? 0.12 : 1 - joy * 0.45;
      for (const eye of eyes) eye.scale.y += (shut - eye.scale.y) * Math.min(1, dt * 40);
      mouth.scale.y = 0.001 + joy * 0.075;
      red.emissiveIntensity = 0.12 + joy * (0.9 + Math.sin(time * 30) * (calm ? 0 : 0.3)) + twitch * 0.5;
    },
  };
}
