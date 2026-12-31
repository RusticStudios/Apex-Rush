import * as THREE from 'three';
import { CSM } from 'three/addons/csm/CSM.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const SUN = new THREE.Vector3(-0.30, 0.31, -0.90).normalize();
export const U = {
  time: { value: 0 }, sunView: { value: new THREE.Vector3() }, sunW: { value: SUN },
  flake: { value: 1 }, wet: { value: 0 }, pom: { value: 1 }, pomSteps: { value: 16 }, trans: { value: 1 },
  skyTop: { value: new THREE.Color() }, skyLow: { value: new THREE.Color() }, sunCol: { value: new THREE.Color() },
};
const C = (r, g, b) => [r, g, b];
const HILLS = ['#4f6e46', '#5f7c55', '#4a6650'];
export const THEMES = {
  fog: { sun: [-.30, .40, -.86], sunColor: 0xf4ead8, power: 2.6, top: C(.22, .3, .42), low: C(.62, .68, .74), glow: C(.8, .75, .65), fog: 0xaab6bf, haze: .0058, hemi: 1.5, env: .7, exposure: .9, rays: .3 },
  rain: { sun: [-.30, .46, -.83], sunColor: 0xbfcbe0, power: 1.9, top: C(.075, .095, .13), low: C(.27, .31, .37), glow: C(.25, .28, .34), fog: 0x66727f, haze: .0042, hemi: 1.5, env: .95, exposure: .98, rays: 0, wet: 1, rain: true, city: true },
  desert: { sun: [-.34, .45, -.82], sunColor: 0xffe0a8, power: 4.6, top: C(.09, .24, .55), low: C(.85, .68, .45), glow: C(1, .7, .35), fog: 0xd6b98c, haze: .0022, hemi: 1.0, env: .5, exposure: .8, rays: .35, ground: 0xffbd78, desert: true, hills: ['#a86d42', '#b98050', '#955c3a'] },
  day: { sun: [-.55, .48, -.68], sunColor: 0xffe2b4, power: 4.6, top: C(.025, .16, .58), low: C(.46, .67, .9), glow: C(1, .76, .46), fog: 0xa9bdd4, haze: .0013, hemi: 1.0, env: .45, exposure: .82, rays: .4 },
  sunset: { sun: [-.34, .17, -.92], sunColor: 0xffa35c, power: 4.6, top: C(.07, .07, .30), low: C(.95, .42, .22), glow: C(1, .45, .15), fog: 0xc98a78, hemi: .75, env: .5, exposure: .9, rays: .55 },
  night: { sun: [-.30, .42, -.86], sunColor: 0x93acff, power: 1.35, top: C(.003, .006, .03), low: C(.03, .06, .17), glow: C(.3, .42, .8), fog: 0x101b3a, hemi: .7, env: .9, exposure: 1.15, rays: .18, night: true, city: true },
};

let csm = null;
Object.values(THEMES).forEach((t) => (t.hills ||= HILLS));
export function initCSM(scene, camera, size) {
  csm = new CSM({
    camera, parent: scene, cascades: 3, maxFar: 260, mode: 'practical',
    shadowMapSize: size, lightDirection: SUN.clone().negate(), lightIntensity: 4,
    lightMargin: 90, lightFar: 600, shadowBias: -0.00012,
  });
  csm.fade = true;
  csm.lights.forEach((l, i) => {
    l.shadow.autoUpdate = false;
    l.shadow.radius = [1.2, 2.6, 4.5][i];       // sharp near, soft far
    l.shadow.normalBias = [0.02, 0.06, 0.18][i];
  });
  csm.updateFrustums();
  return csm;
}

export function setSunTheme(t) {
  SUN.set(...t.sun).normalize();
  csm.lightDirection.copy(SUN).negate();
  csm.lights.forEach((l) => { l.color.set(t.sunColor); l.intensity = t.power; });
  U.skyTop.value.setRGB(...t.top); U.skyLow.value.setRGB(...t.low); U.sunCol.value.setRGB(...t.glow);
}
export function disposeTree(root) {
  root.traverse((o) => {
    if (!o.isMesh || o.userData.keep) return;
    if (!o.geometry.userData.shared) o.geometry.dispose();
    for (const m of [].concat(o.material)) {
      csm.shaders.delete(m);
      if (m.map?.isCanvasTexture) m.map.dispose();
      m.dispose();
    }
    if (o.isInstancedMesh) o.dispose();
  });
}

// every lit material goes through here so it receives the cascaded shadows
export function lit(mat, key, patch) {
  csm.setupMaterial(mat);
  if (patch) {
    const base = mat.onBeforeCompile;
    mat.onBeforeCompile = (s, r) => { base(s, r); patch(s); };
    mat.customProgramCacheKey = () => key;
  }
  return mat;
}

let seed = 7;
export const rnd = (a = 1, b) => {
  seed = (seed * 16807) % 2147483647;
  const r = (seed - 1) / 2147483646;
  return b === undefined ? r * a : a + r * (b - a);
};
export const pick = (a) => a[Math.floor(rnd() * a.length)];

export function canvasTex(w, h, draw, { srgb = true, repeat = false } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

// merges many coloured shapes into a few meshes, grouped by map sector for culling
export class Builder {
  constructor() { this.cells = new Map(); }
  add(geo, color, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, matrix = null) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.deleteAttribute('uv');
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(1, 1, 1));
    if (matrix) m.premultiply(matrix);
    g.applyMatrix4(m);
    const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    const p = g.attributes.position;
    const key = Math.floor(p.getX(0) / 130) + ',' + Math.floor(p.getZ(0) / 130);
    if (!this.cells.has(key)) this.cells.set(key, []);
    this.cells.get(key).push(g);
  }
  build(scene, mat, shadow = true) {
    for (const list of this.cells.values()) {
      const m = new THREE.Mesh(mergeGeometries(list), mat);
      m.castShadow = shadow; m.receiveShadow = true;
      m.matrixAutoUpdate = false;
      scene.add(m);
    }
    this.cells.clear();
  }
}
