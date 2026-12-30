// Electricity you can see jump, and the waves of light that spread over the board.
// Both are pools made once: a bolt is a ribbon in one shared mesh, a wave a flat ring.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { ripple } from './textures';

const BOLTS = 22;
const JOINTS = 12;
const WAVES = 12;
/** Times a second that a bolt takes a new path. */
const RESHAPE = 26;

export type Tint = readonly [number, number, number];
export const GOLD: Tint = [3.4, 2.1, 0.55];
export const PINK: Tint = [3.2, 0.7, 1.7];
export const GREEN: Tint = [1.5, 3, 0.7];
export const RED: Tint = [3.4, 0.55, 0.25];

const VERTEX = `
attribute vec4 aColor;
attribute float aSide;
varying vec4 vColor;
varying float vSide;
void main() {
  vColor = aColor;
  vSide = aSide;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;
const FRAGMENT = `
varying vec4 vColor;
varying float vSide;
void main() {
  float d = 1.0 - abs(vSide);
  float core = smoothstep(0.55, 1.0, d);
  gl_FragColor = vec4((vColor.rgb * d * d + vec3(2.0) * core) * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

interface Bolt { from: THREE.Vector3; to: THREE.Vector3; tint: Tint; wait: number; life: number; full: number; width: number; bow: number; shape: number[]; reshape: number }
interface Wave { mesh: THREE.Mesh; material: THREE.MeshBasicMaterial; wait: number; age: number; full: number; reach: number }

export class Effects {
  readonly group = new THREE.Group();
  private readonly bolts: Bolt[] = [];
  private readonly waves: Wave[] = [];
  private readonly geometry = new THREE.BufferGeometry();
  private readonly position = new THREE.BufferAttribute(new Float32Array(BOLTS * JOINTS * 6), 3).setUsage(THREE.DynamicDrawUsage);
  private readonly colour = new THREE.BufferAttribute(new Float32Array(BOLTS * JOINTS * 8), 4).setUsage(THREE.DynamicDrawUsage);
  private readonly along = new THREE.Vector3();
  private readonly across = new THREE.Vector3();
  private readonly up = new THREE.Vector3();
  private readonly joint = new THREE.Vector3();

  constructor(kit: Kit) {
    const side = new Float32Array(BOLTS * JOINTS * 2);
    const index: number[] = [];
    for (let b = 0; b < BOLTS; b += 1) {
      for (let j = 0; j < JOINTS; j += 1) {
        const v = (b * JOINTS + j) * 2;
        side[v] = -1;
        side[v + 1] = 1;
        if (j < JOINTS - 1) index.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
      }
    }
    this.geometry.setAttribute('position', this.position);
    this.geometry.setAttribute('aColor', this.colour);
    this.geometry.setAttribute('aSide', new THREE.BufferAttribute(side, 1));
    this.geometry.setIndex(index);
    this.geometry.setDrawRange(0, 0);
    const ribbon = new THREE.Mesh(this.geometry, new THREE.ShaderMaterial({ vertexShader: VERTEX, fragmentShader: FRAGMENT, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    ribbon.frustumCulled = false;
    ribbon.renderOrder = 7;
    this.group.add(ribbon);

    const ring = ripple(kit);
    const flat = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2);
    for (let i = 0; i < WAVES; i += 1) {
      const material = new THREE.MeshBasicMaterial({ map: ring, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
      const mesh = new THREE.Mesh(flat, material);
      mesh.visible = false;
      mesh.renderOrder = 3;
      this.group.add(mesh);
      this.waves.push({ mesh, material, wait: 0, age: 0, full: 0, reach: 1 });
    }
  }

  clear(): void {
    this.bolts.length = 0;
    this.geometry.setDrawRange(0, 0);
    for (const wave of this.waves) { wave.full = 0; wave.mesh.visible = false; }
  }

  /** A spark jumps from one point to another. bow is how high it arches on the way. */
  bolt(from: THREE.Vector3, to: THREE.Vector3, tint: Tint, seconds: number, width: number, bow = 0, wait = 0): void {
    if (this.bolts.length >= BOLTS) return;
    this.bolts.push({ from: from.clone(), to: to.clone(), tint, wait, life: seconds, full: seconds, width, bow, shape: [], reshape: 0 });
  }

  /** A ring of light runs out over the board. */
  wave(x: number, y: number, z: number, tint: Tint, reach: number, seconds: number, wait = 0): void {
    const wave = this.waves.find((other) => other.full === 0);
    if (!wave) return;
    wave.mesh.position.set(x, y, z);
    wave.material.color.setRGB(tint[0] * 0.28, tint[1] * 0.28, tint[2] * 0.28);
    wave.wait = wait;
    wave.age = 0;
    wave.full = seconds;
    wave.reach = reach;
  }

  update(dt: number, camera: THREE.Camera): void {
    for (const wave of this.waves) {
      if (wave.full === 0) continue;
      if (wave.wait > 0) { wave.wait -= dt; continue; }
      wave.age += dt;
      const t = wave.age / wave.full;
      if (t >= 1) { wave.full = 0; wave.mesh.visible = false; continue; }
      wave.mesh.visible = true;
      wave.mesh.scale.setScalar(0.2 + (1 - Math.pow(1 - t, 2.4)) * wave.reach);
      wave.material.opacity = (1 - t) * (1 - t);
    }

    let drawn = 0;
    camera.getWorldDirection(this.up).negate();
    for (let i = this.bolts.length - 1; i >= 0; i -= 1) {
      const bolt = this.bolts[i];
      if (bolt.wait > 0) { bolt.wait -= dt; continue; }
      bolt.life -= dt;
      if (bolt.life <= 0) { this.bolts.splice(i, 1); continue; }
      bolt.reshape -= dt;
      if (bolt.reshape <= 0) {
        bolt.reshape = 1 / RESHAPE;
        bolt.shape = Array.from({ length: JOINTS * 2 }, () => Math.random() * 2 - 1);
      }
      this.along.subVectors(bolt.to, bolt.from);
      const length = this.along.length();
      this.across.crossVectors(this.along, this.up).normalize();
      const jitter = Math.min(0.17, 0.05 + length * 0.05);
      const fade = Math.min(1, (bolt.life / bolt.full) * 1.8);
      for (let j = 0; j < JOINTS; j += 1) {
        const t = j / (JOINTS - 1);
        const loose = Math.sin(t * Math.PI);
        const swing = (bolt.shape[j] + bolt.shape[Math.max(0, j - 1)]) * jitter * Math.min(1, loose * 1.6);
        this.joint.copy(bolt.from).addScaledVector(this.along, t).addScaledVector(this.across, swing);
        this.joint.y += loose * bolt.bow + bolt.shape[JOINTS + j] * jitter * 0.4 * loose;
        const half = bolt.width * (0.55 + loose * 0.45) * (0.6 + fade * 0.4);
        const v = (drawn * JOINTS + j) * 2;
        this.position.setXYZ(v, this.joint.x - this.across.x * half, this.joint.y - this.across.y * half, this.joint.z - this.across.z * half);
        this.position.setXYZ(v + 1, this.joint.x + this.across.x * half, this.joint.y + this.across.y * half, this.joint.z + this.across.z * half);
        this.colour.setXYZW(v, bolt.tint[0], bolt.tint[1], bolt.tint[2], fade);
        this.colour.setXYZW(v + 1, bolt.tint[0], bolt.tint[1], bolt.tint[2], fade);
      }
      drawn += 1;
    }
    this.geometry.setDrawRange(0, drawn * (JOINTS - 1) * 6);
    if (drawn === 0) return;
    this.position.needsUpdate = true;
    this.colour.needsUpdate = true;
  }
}
