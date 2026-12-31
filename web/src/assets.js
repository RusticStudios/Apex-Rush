// Loads textures and .glb models from the assets folder (or from inlined data for the web preview).
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { readModel } from './car.js';

export const tex = {};
export const models = {};
const url = (p) => window.__ASSETS__?.[p] || p;

// the web preview inlines models as data URIs, which are decoded here without fetch()
function loadModel(loader, src) {
  if (!src.startsWith('data:')) return loader.loadAsync(src);
  return loader.parseAsync(Uint8Array.from(atob(src.split(',')[1]), (c) => c.charCodeAt(0)).buffer, '');
}

/** The hero car at two levels of detail. */
export const carData = { hi: null, lo: null };

export async function loadAssets(progress) {
  const list = { asphaltC: ['textures/asphalt_color.jpg', 1], asphaltH: ['textures/asphalt_height.png', 0], grass: ['textures/grass.jpg', 1], plaster: ['textures/plaster.jpg', 0], rock: ['textures/rock.jpg', 0], bark: ['textures/bark.jpg', 1], leaves: ['textures/leaves.png', 1], rocky: ['textures/rocky.jpg', 1], rockn: ['textures/rockn.jpg', 0], sand: ['textures/sand.jpg', 1] };
  const tl = new THREE.TextureLoader(), gl = new GLTFLoader();
  let done = 0; const total = Object.keys(list).length + 3;
  const step = () => progress(++done / total);
  await Promise.all([
    ...Object.entries(list).map(([k, [p, srgb]]) => tl.loadAsync(url(p)).then((t) => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      tex[k] = t; step();
    })),
    ...['props'].map((n) => loadModel(gl, url(`models/${n}.glb`)).then((g) => {
      g.scene.traverse((o) => { if (o.isMesh) models[o.name] = o.geometry; }); step();
    })),
    ...[['hi', 'hero'], ['lo', 'hero_lo']].map(([k, n]) => loadModel(gl, url(`models/${n}.glb`)).then((g) => { carData[k] = readModel(g.scene); step(); })),
  ]);
}
