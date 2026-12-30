// Draws the frame: straight to the screen on low quality, otherwise with a soft
// glow round everything bright.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Kit } from '../platform/kit/types';

export function createPicture(kit: Kit, scene: THREE.Scene, camera: THREE.PerspectiveCamera): (renderer: THREE.WebGLRenderer) => void {
  const size = new THREE.Vector2();
  const drawn = new THREE.Vector2();
  let composer: EffectComposer | null = null;
  let made: Kit['quality'] | null = null;
  return (renderer) => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    // The setting can change in play: high smooths edges by drawing them four times over, medium does not.
    if (composer && made !== kit.quality) { composer.dispose(); composer = null; drawn.set(0, 0); }
    renderer.getDrawingBufferSize(size);
    if (!composer) {
      made = kit.quality;
      const target = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
      composer = new EffectComposer(renderer, target);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.27, 0.45, 1));
      composer.addPass(new OutputPass());
    }
    if (!drawn.equals(size)) { drawn.copy(size); composer.setSize(size.x, size.y); }
    composer.render();
  };
}
