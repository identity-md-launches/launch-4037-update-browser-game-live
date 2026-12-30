// One pool of glowing points for every spark: the ones that jump at a loose end,
// the shower when a bulb lights, and the crackle at Pikachu's cheeks. One draw call.
import * as THREE from 'three';

const VERTEX = `
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vColor = aColor;
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`;

const FRAGMENT = `
varying vec4 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const STRIDE = 12; // x y z vx vy vz life maxLife size red green blue
/** Hot metal: what a spark is unless it is given another colour. */
const HOT: readonly [number, number, number] = [2.6, 1.7, 0.6];

export class Sparks {
  readonly points: THREE.Points;
  private readonly capacity: number;
  private count = 0;
  private readonly data: Float32Array;
  private readonly position: THREE.BufferAttribute;
  private readonly colour: THREE.BufferAttribute;
  private readonly size: THREE.BufferAttribute;
  private readonly geometry = new THREE.BufferGeometry();
  private readonly uniforms = { uScale: { value: 600 } };

  constructor(capacity: number) {
    this.capacity = capacity;
    this.data = new Float32Array(capacity * STRIDE);
    this.position = new THREE.BufferAttribute(new Float32Array(capacity * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.colour = new THREE.BufferAttribute(new Float32Array(capacity * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.size = new THREE.BufferAttribute(new Float32Array(capacity), 1).setUsage(THREE.DynamicDrawUsage);
    this.geometry.setAttribute('position', this.position);
    this.geometry.setAttribute('aColor', this.colour);
    this.geometry.setAttribute('aSize', this.size);
    this.geometry.setDrawRange(0, 0);
    this.points = new THREE.Points(this.geometry, new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT,
      blending: THREE.AdditiveBlending, depthWrite: false, transparent: true,
    }));
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
  }

  /** Throw sparks out from a point. */
  burst(x: number, y: number, z: number, amount: number, speed: number, life: number, size: number, tint: readonly [number, number, number] = HOT): void {
    for (let i = 0; i < amount && this.count < this.capacity; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const up = Math.random();
      const v = speed * (0.35 + Math.random() * 0.65);
      const flat = Math.sqrt(1 - up * up);
      const time = life * (0.5 + Math.random() * 0.5);
      this.data.set([x, y, z, Math.cos(angle) * flat * v, up * v, Math.sin(angle) * flat * v, time, time, size * (0.6 + Math.random() * 0.8), tint[0], tint[1], tint[2]], this.count * STRIDE);
      this.count += 1;
    }
  }

  clear(): void {
    this.count = 0;
    this.geometry.setDrawRange(0, 0);
  }

  update(dt: number, viewHeight: number, fov: number): void {
    const d = this.data;
    let i = 0;
    while (i < this.count) {
      const o = i * STRIDE;
      d[o + 6] -= dt;
      if (d[o + 6] <= 0) {
        this.count -= 1;
        d.copyWithin(o, this.count * STRIDE, (this.count + 1) * STRIDE);
        continue;
      }
      const drag = Math.max(0, 1 - 1.8 * dt);
      d[o + 3] *= drag;
      d[o + 4] = d[o + 4] * drag - 6 * dt;
      d[o + 5] *= drag;
      d[o] += d[o + 3] * dt;
      d[o + 1] += d[o + 4] * dt;
      d[o + 2] += d[o + 5] * dt;
      if (d[o + 1] < 0.03 && d[o + 4] < 0) { d[o + 1] = 0.03; d[o + 4] *= -0.4; }
      const t = d[o + 6] / d[o + 7];
      this.position.setXYZ(i, d[o], d[o + 1], d[o + 2]);
      // White hot at first, then its own colour, a little redder as it dies.
      const white = Math.max(0, t - 0.7) * 4;
      this.colour.setXYZW(i, d[o + 9] + white, d[o + 10] * (0.7 + t * 0.3) + white, d[o + 11] * (0.55 + t * 0.45) + white, Math.min(1, t * 2.2));
      this.size.setX(i, d[o + 8] * (0.5 + 0.5 * t));
      i += 1;
    }
    this.geometry.setDrawRange(0, this.count);
    this.position.needsUpdate = true;
    this.colour.needsUpdate = true;
    this.size.needsUpdate = true;
    this.uniforms.uScale.value = viewHeight / (2 * Math.tan((fov * Math.PI) / 360));
  }
}
