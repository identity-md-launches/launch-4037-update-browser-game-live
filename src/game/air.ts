// What drifts over the bench: dust in the lamplight, steam from the mug, smoke from
// the iron and from a bulb that should not burn, and a moth that comes to the light.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Glow } from './board';
import { grain, wing } from './textures';

const DUST = 190;
const PUFFS = 26;
/** Steam, solder smoke, and the smoke of a caged bulb. */
const SOURCES = 3;

const DUST_VERTEX = `
attribute vec4 aSeed;
uniform float uTime;
uniform float uScale;
varying float vGlow;
void main() {
  vec3 p = position;
  p.x += sin(uTime * (0.07 + aSeed.x * 0.09) + aSeed.y * 6.28) * 1.3;
  p.z += cos(uTime * (0.06 + aSeed.y * 0.08) + aSeed.z * 6.28) * 1.1;
  p.y = mod(p.y - uTime * (0.03 + aSeed.z * 0.05), 5.0) + 0.3;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  // Brightest in the lamp's pool, and a slow glint as each one turns over.
  float pool = smoothstep(9.0, 2.0, length(p.xz + vec2(p.y * 0.4, -p.y * 0.33)));
  float ends = smoothstep(0.3, 1.0, p.y) * smoothstep(5.3, 4.2, p.y);
  vGlow = pool * ends * (0.35 + 0.65 * pow(0.5 + 0.5 * sin(uTime * (0.5 + aSeed.w) + aSeed.x * 40.0), 3.0));
  gl_PointSize = (0.022 + aSeed.w * 0.03) * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`;
const DUST_FRAGMENT = `
varying float vGlow;
void main() {
  float a = smoothstep(1.0, 0.1, length(gl_PointCoord - 0.5) * 2.0);
  gl_FragColor = vec4(vec3(1.0, 0.8, 0.55) * a * vGlow * 0.5, 1.0);
  #include <colorspace_fragment>
}`;

const VAPOUR_VERTEX = `
attribute vec3 aSeed;
attribute float aSource;
uniform float uTime;
uniform float uScale;
uniform vec4 uFrom[${SOURCES}];
varying float vFade;
varying float vSpin;
varying float vKind;
void main() {
  vec4 from = aSource < 0.5 ? uFrom[0] : (aSource < 1.5 ? uFrom[1] : uFrom[2]);
  float wisp = aSource < 0.5 ? 1.0 : (aSource < 1.5 ? 0.45 : 0.9);
  float life = fract(uTime * (0.16 + aSeed.x * 0.06) + aSeed.y);
  vec3 p = from.xyz;
  p.y += life * (1.5 + aSeed.z * 0.5);
  float curl = life * life;
  p.x += sin(life * 5.0 + uTime * 0.5 + aSeed.z * 2.0) * curl * 0.4 + (aSeed.z - 0.5) * 0.3 * wisp;
  p.z += cos(life * 4.0 + uTime * 0.4 + aSeed.x * 2.0) * curl * 0.3 + (aSeed.x - 0.5) * 0.3 * wisp;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vFade = from.w * smoothstep(0.0, 0.18, life) * pow(1.0 - life, 1.5);
  vSpin = aSeed.y * 6.28 + uTime * (aSeed.x - 0.5);
  vKind = aSource;
  gl_PointSize = (0.22 + life * 0.75) * (0.6 + wisp * 0.6) * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`;
const VAPOUR_FRAGMENT = `
varying float vFade;
varying float vSpin;
varying float vKind;
void main() {
  vec2 q = gl_PointCoord - 0.5;
  q = mat2(cos(vSpin), -sin(vSpin), sin(vSpin), cos(vSpin)) * q;
  float d = length(q) * 2.0;
  float lump = 0.75 + 0.25 * sin(q.x * 13.0) * cos(q.y * 11.0);
  float a = smoothstep(1.0, 0.0, d) * lump * vFade;
  vec3 colour = vKind > 1.5 ? vec3(0.2, 0.13, 0.13) : vec3(0.62, 0.55, 0.5);
  gl_FragColor = vec4(colour, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export class Air {
  readonly group = new THREE.Group();
  private readonly kit: Kit;
  private readonly dustGeometry = new THREE.BufferGeometry();
  private readonly dustUniforms = { uTime: { value: 0 }, uScale: { value: 600 } };
  private readonly from = Array.from({ length: SOURCES }, () => new THREE.Vector4(0, 0, 0, 0));
  private readonly vapourUniforms: { uTime: { value: number }; uScale: { value: number }; uFrom: { value: THREE.Vector4[] } };
  private readonly moth = new THREE.Group();
  private readonly wings: THREE.Mesh[] = [];
  private readonly spot = new THREE.Vector3(3, 2, -2);
  private readonly aim = new THREE.Vector3();
  private readonly pace = new THREE.Vector3();
  private readonly perch = new THREE.Vector3(3, 0.8, -1);
  private clock = 0;
  private beat = 0;
  private startled = 0;

  constructor(kit: Kit) {
    this.kit = kit;
    const seeds = (count: number, size: number): THREE.BufferAttribute => new THREE.BufferAttribute(Float32Array.from({ length: count * size }, () => Math.random()), size);

    const at = new Float32Array(DUST * 3);
    for (let i = 0; i < DUST; i += 1) at.set([(Math.random() * 2 - 1) * 8, Math.random() * 5, (Math.random() * 2 - 1) * 6.5], i * 3);
    this.dustGeometry.setAttribute('position', new THREE.BufferAttribute(at, 3));
    this.dustGeometry.setAttribute('aSeed', seeds(DUST, 4));
    const dust = new THREE.Points(this.dustGeometry, new THREE.ShaderMaterial({ uniforms: this.dustUniforms, vertexShader: DUST_VERTEX, fragmentShader: DUST_FRAGMENT, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
    dust.frustumCulled = false;
    dust.renderOrder = 6;

    this.vapourUniforms = { uTime: { value: 0 }, uScale: { value: 600 }, uFrom: { value: this.from } };
    const vapour = new THREE.BufferGeometry();
    vapour.setAttribute('position', new THREE.BufferAttribute(new Float32Array(PUFFS * SOURCES * 3), 3));
    vapour.setAttribute('aSeed', seeds(PUFFS * SOURCES, 3));
    vapour.setAttribute('aSource', new THREE.BufferAttribute(Float32Array.from({ length: PUFFS * SOURCES }, (_, i) => i % SOURCES), 1));
    const steam = new THREE.Points(vapour, new THREE.ShaderMaterial({ uniforms: this.vapourUniforms, vertexShader: VAPOUR_VERTEX, fragmentShader: VAPOUR_FRAGMENT, transparent: true, depthWrite: false }));
    steam.frustumCulled = false;
    steam.renderOrder = 4;

    // The moth: a furred body and two wings hinged along it.
    const fur = grain(kit, 241, 40, 0.8);
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.11, 4, 10).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x8a7354, bumpMap: fur, bumpScale: 0.5, roughness: 0.95 }));
    body.castShadow = true;
    const cloth = new THREE.MeshStandardMaterial({ map: wing(kit), bumpMap: fur, bumpScale: 0.2, roughness: 0.9, side: THREE.DoubleSide, alphaTest: 0.5 });
    for (const side of [-1, 1]) {
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.24).translate(0.11, 0, 0).rotateX(-Math.PI / 2).scale(side, 1, 1), cloth);
      panel.castShadow = true;
      this.wings.push(panel);
    }
    this.moth.add(body, ...this.wings);
    this.group.add(dust, steam, this.moth);
  }

  /** Where the steam and the solder smoke rise from, and somewhere for the moth to sit. */
  place(steam: THREE.Vector3, smoke: THREE.Vector3): void {
    this.from[0].set(steam.x, steam.y, steam.z, 0.3);
    this.from[1].set(smoke.x, smoke.y, smoke.z, 0.34);
    // On the rim of the mug, where it is warm.
    this.perch.set(steam.x + 0.36, steam.y + 0.1, steam.z + 0.28);
  }

  /** Something loud happened: the moth takes off in a hurry. */
  startle(): void {
    this.startled = 1;
  }

  update(dt: number, bulbs: readonly Glow[], viewHeight: number, fov: number, calm: boolean): void {
    if (!calm) this.clock += dt;
    const scale = viewHeight / (2 * Math.tan((fov * Math.PI) / 360));
    this.dustUniforms.uTime.value = this.clock;
    this.dustUniforms.uScale.value = scale;
    this.vapourUniforms.uTime.value = this.clock;
    this.vapourUniforms.uScale.value = scale;
    this.dustGeometry.setDrawRange(0, this.kit.quality === 'low' ? 60 : this.kit.quality === 'medium' ? 120 : DUST);

    const burnt = bulbs.find((bulb) => bulb.red);
    const third = this.from[2];
    if (burnt) third.set(burnt.x, 1, burnt.z, third.w);
    third.w += ((burnt ? 0.55 : 0) - third.w) * (1 - Math.exp(-dt * 3));

    this.fly(dt, bulbs, calm);
  }

  /** Round the brightest bulb it can find, in loose loops; back to the mug when it is dark. */
  private fly(dt: number, bulbs: readonly Glow[], calm: boolean): void {
    this.startled = Math.max(0, this.startled - dt * 0.4);
    let light: Glow | null = null;
    for (const bulb of bulbs) if (!bulb.red && bulb.glow > 0.5 && (!light || bulb.x + bulb.z * 0.3 > light.x + light.z * 0.3)) light = bulb;
    if (calm) {
      this.moth.position.copy(this.perch);
      this.moth.rotation.set(0, 0.7, 0);
      this.wings[0].rotation.z = -0.25;
      this.wings[1].rotation.z = 0.25;
      return;
    }
    const t = this.clock;
    if (light) {
      const loop = 0.62 + Math.sin(t * 0.7) * 0.2 + this.startled * 1.1;
      this.aim.set(light.x + Math.cos(t * 2.3) * loop + Math.sin(t * 5.1) * 0.14, 1.35 + Math.sin(t * 3.1) * 0.22 + this.startled * 0.7, light.z + Math.sin(t * 2.3) * loop * 0.8 + Math.cos(t * 4.3) * 0.14);
    } else {
      this.aim.copy(this.perch);
      this.aim.y += this.startled * 1.4;
    }
    const far = this.spot.distanceTo(this.aim);
    const sitting = !light && far < 0.05 && this.startled === 0;
    if (!sitting) {
      this.pace.lerp(this.aim.clone().sub(this.spot).multiplyScalar(light ? 3.4 : 2.2).clampLength(0, 3.6), 1 - Math.exp(-dt * 5));
      this.spot.addScaledVector(this.pace, dt);
      if (this.pace.x * this.pace.x + this.pace.z * this.pace.z > 0.02) {
        const want = Math.atan2(this.pace.x, this.pace.z);
        const turn = Math.atan2(Math.sin(want - this.moth.rotation.y), Math.cos(want - this.moth.rotation.y));
        this.moth.rotation.y += turn * (1 - Math.exp(-dt * 7));
      }
    }
    this.moth.position.copy(this.spot);
    this.beat += dt * (sitting ? 1.6 : 52);
    const lift = sitting ? 0.35 + Math.sin(this.beat) * 0.2 : Math.sin(this.beat) * 1.05;
    if (!sitting) this.moth.position.y += Math.sin(this.beat) * 0.02;
    this.wings[0].rotation.z = -lift;
    this.wings[1].rotation.z = lift;
  }
}
