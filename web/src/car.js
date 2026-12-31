// The hero car: a real concept model (see CREDITS) with game materials, aero kits, liveries, dents and two levels of detail.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { U, lit, canvasTex } from './common.js';
import { carData } from './assets.js';
import { CARS } from './designs.js';

const clampN = THREE.MathUtils.clamp;
const LENGTH = 4.55;
const hex = (c) => new THREE.Color(c);

// which surface a material of the model belongs to; [slot, colour baked into the vertices]
const SLOT = {
  'Paint 1 Carmine': ['paint'], 'Paint 2 Carmine': ['paint2'], Glass: ['glass'], Headlight: ['head'], Brakelight: ['tail'], Signallight: ['metal', 0xc25a10],
  Mirror: ['metal', 0xdde6ee], Rim1: ['metal', 'rim'], Rim2: ['metal', 0x34373d], Disc: ['metal', 0x8a9098], Hardware: ['metal', 0x80858c], Brake: ['matte', 'caliper'],
  Tireside: ['matte', 0x0e0e10], Tiretread: ['matte', 0x151517], Trim: ['matte', 0x0a0a0c], Mechanical: ['matte', 0x17181b],
  'Interior 1': ['matte', 0x141417], 'Interior 2': ['matte', 0x1d1d22], 'Interior 3 Carmine': ['matte', 0x35080a], 'Panel Sides': ['matte', 0x111114],
};

/** Turns a loaded .glb into flat lists of parts, facing +z, standing on y = 0. */
export function readModel(root) {
  root.updateMatrixWorld(true);
  const parts = [];
  root.traverse((o) => {
    if (!o.isMesh) return;
    let w = o; while (w && !/^Wheel(Front|Rear)[LR]$/.test(w.name)) w = w.parent;
    const g = new THREE.BufferGeometry();
    for (const k of ['position', 'normal']) {
      const a = o.geometry.attributes[k], out = new Float32Array(a.count * 3);
      for (let i = 0; i < a.count; i++) out.set([a.getX(i), a.getY(i), a.getZ(i)], i * 3);
      g.setAttribute(k, new THREE.BufferAttribute(out, 3));
    }
    g.setIndex(o.geometry.index.clone()); g.applyMatrix4(o.matrixWorld);
    parts.push({ wheel: w?.name || '', mat: o.material.name || 'Trim', g });
  });
  const front = parts.find((p) => p.wheel.startsWith('WheelFront')).g; front.computeBoundingBox();
  const flip = front.boundingBox.getCenter(new THREE.Vector3()).z < 0;
  const box = new THREE.Box3();
  for (const p of parts) { if (flip) p.g.rotateY(Math.PI); p.g.computeBoundingBox(); box.union(p.g.boundingBox); }
  const k = LENGTH / (box.max.z - box.min.z), c = box.getCenter(new THREE.Vector3());
  for (const p of parts) { p.g.translate(-c.x, -box.min.y, -c.z); p.g.scale(k, k, k); }
  return { parts, height: (box.max.y - box.min.y) * k, half: (box.max.x - box.min.x) * k / 2 };
}

/* ---------- geometry per design ---------- */
const built = new Map();
function geometryFor(d, lod) {
  const key = d.id + lod;
  let set = built.get(key);
  if (set) return set;
  const model = lod ? carData.lo : carData.hi, [sl, st, sw] = d.size || [1, 1, 1], lift = d.lift || 0;
  const bins = {}, wheels = {};
  for (const p of model.parts) {
    let [slot, col] = SLOT[p.mat] || SLOT.Trim;
    if (col === 'rim') col = d.rims; if (col === 'caliper') col = d.calipers;
    const g = p.g.clone().scale(sw, st, sl);
    const color = hex(col ?? 0xffffff), a = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < a.length; i += 3) a.set([color.r, color.g, color.b], i);
    g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    if (p.wheel && p.mat !== 'Brake') (((wheels[p.wheel] ||= {})[slot === 'matte' ? 'matte' : 'metal']) ||= []).push(g);
    else (bins[slot] ||= []).push(lift ? g.translate(0, lift, 0) : g);
  }
  const merge = (list) => { const g = mergeGeometries(list); g.userData.shared = true; return g; };
  set = { body: Object.fromEntries(Object.entries(bins).map(([k, l]) => [k, merge(l)])), wheels: [] };
  for (const name of ['WheelFrontL', 'WheelFrontR', 'WheelRearL', 'WheelRearR']) {
    const w = wheels[name], all = new THREE.Box3();
    for (const l of Object.values(w)) for (const g of l) { g.computeBoundingBox(); all.union(g.boundingBox); }
    const c = all.getCenter(new THREE.Vector3());
    for (const l of Object.values(w)) for (const g of l) g.translate(-c.x, -c.y, -c.z);
    set.wheels.push({ at: c, radius: (all.max.y - all.min.y) / 2, front: name.includes('Front'), parts: Object.fromEntries(Object.entries(w).map(([k, l]) => [k, merge(l)])) });
  }
  set.height = model.height * st + lift; set.half = model.half * sw; set.length = LENGTH * sl;
  built.set(key, set);
  return set;
}

/* ---------- materials ---------- */
/** Metallic paint: clear coat, tiny flakes, and optional racing stripes or patrol doors drawn in car space. */
function paintMat(color, second, d, envMap) {
  const m = new THREE.MeshPhysicalMaterial({ color: d.police ? 0x0b0d12 : color, metalness: .58, roughness: .3, clearcoat: 1, clearcoatRoughness: .035, vertexColors: true, envMap, envMapIntensity: 1.25 });
  return lit(m, 'hero-paint', (s) => {
    s.uniforms.uStripe = { value: d.stripes ? 1 : 0 }; s.uniforms.uDoor = { value: d.police ? 1 : 0 }; s.uniforms.uSecond = { value: hex(second) }; s.uniforms.uFlake = U.flake;
    s.vertexShader = 'varying vec3 vCar;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvCar=position;');
    s.fragmentShader = 'uniform float uStripe, uDoor, uFlake; uniform vec3 uSecond; varying vec3 vCar;\nvec3 flakeHash(vec3 p){ p=fract(p*vec3(.1031,.103,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx)-.5; }\n' + s.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        float ax = abs(vCar.x), fw = fwidth(vCar.x) + .002;
        float stripe = uStripe * smoothstep(.07-fw, .07+fw, ax) * (1.0 - smoothstep(.25-fw, .25+fw, ax));
        float door = uDoor * step(-.75, vCar.z) * step(vCar.z, .75) * step(.3, vCar.y) * step(.6, ax);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.78,.8,.83) * vColor.rgb, max(stripe, door));`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        float px = length(fwidth(vCar));
        normal = normalize(normal + flakeHash(floor(vCar*260.0)) * .34 * uFlake * (1.0 - smoothstep(.002, .012, px)));`);
  });
}
let lamps;
function sharedMats() {
  return lamps ||= {
    matte: lit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .72, metalness: .15 })),
    head: lit(new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xdfeaff, emissiveIntensity: 1.8, roughness: .2 })),
    tail: lit(new THREE.MeshStandardMaterial({ color: 0x400000, emissive: 0xff1608, emissiveIntensity: 2.4, roughness: .2 })),
    carbon: lit(new THREE.MeshStandardMaterial({ color: 0x0b0b0d, roughness: .3, metalness: .5 })),
    pipe: lit(new THREE.MeshStandardMaterial({ color: 0x9aa0a8, metalness: 1, roughness: .25, side: THREE.DoubleSide })),
    red: new THREE.MeshBasicMaterial({ color: new THREE.Color(5, .12, .1) }), blue: new THREE.MeshBasicMaterial({ color: new THREE.Color(.15, .5, 6) }),
  };
}

const flameMat = () => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  uniforms: { time: U.time },
  vertexShader: `varying float vT; varying vec3 vN, vV; uniform float time;
    void main(){ vT = -position.z/1.7; vec3 p = position;
      p.xy *= 1.0 + .22*sin(time*47.0+position.z*9.0); p.x += sin(time*31.0+position.z*7.0)*.03*vT;
      vec4 mv = modelViewMatrix*vec4(p,1.0); vN = normalMatrix*normal; vV = -mv.xyz; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying float vT; varying vec3 vN, vV;
    void main(){ float core = pow(abs(dot(normalize(vN), normalize(vV))), 2.0);
      vec3 c = mix(vec3(1.4,2.6,5.0), vec3(.05,.35,3.0), smoothstep(0.0,.35,vT));
      c = mix(c, vec3(.35,.05,1.6), smoothstep(.55,1.0,vT));
      gl_FragColor = vec4(c, core*(1.0-vT)); }`,
});

let shadowMat, shadowGeo, glowTex;
function contactShadow(w, l) {
  shadowMat ||= new THREE.MeshBasicMaterial({ map: canvasTex(128, 128, (c) => { c.filter = 'blur(12px)'; c.fillStyle = 'rgba(0,0,0,.96)'; c.beginPath(); c.roundRect(30, 20, 68, 88, 24); c.fill(); }), transparent: true, depthWrite: false, opacity: .8, toneMapped: false });
  shadowGeo ||= new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(shadowGeo, shadowMat); m.scale.set(w, 1, l); m.position.y = .03; m.userData.noMask = m.userData.keep = true; m.renderOrder = -1;
  return m;
}
const plates = new Map();
function plateMat(text) {
  let m = plates.get(text);
  if (!m) {
    m = lit(new THREE.MeshStandardMaterial({ map: canvasTex(256, 80, (g) => { g.fillStyle = '#f4f4f0'; g.fillRect(0, 0, 256, 80); g.fillStyle = '#101018'; g.textAlign = 'center'; g.font = '900 46px system-ui,sans-serif'; g.fillText(text.slice(0, 9), 128, 56); }), color: 0x999999, roughness: .7 }));
    plates.set(text, m);
  }
  return m;
}

/* ---------- aero kit and details ---------- */
function extras(body, d, set, label) {
  const M = sharedMats(), rear = -set.length / 2, top = set.height, hw = set.half, st = top / 1.0;
  const parts = new Map();   // pieces are merged by material to keep draw calls low
  const add = (g, m) => { if (!parts.has(m)) parts.set(m, []); parts.get(m).push(g.index ? g.toNonIndexed() : g); };
  const foil = (span, chord, y, z) => {
    const s = new THREE.Shape(); s.moveTo(chord / 2, 0); s.quadraticCurveTo(chord * .2, .06, -chord / 2, .045); s.lineTo(-chord / 2, .022); s.quadraticCurveTo(0, .01, chord / 2, 0);
    add(new THREE.ExtrudeGeometry(s, { depth: span, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(span / 2, y, z), M.carbon);
  };
  if (d.wing === 'duck') foil(hw * 1.55, .26, top * .66, rear + .2);
  if (d.wing === 'gt' || d.wing === 'big') {
    const big = d.wing === 'big', span = hw * (big ? 2.02 : 1.86), y = top * (big ? 1.01 : .94), z = rear + .24;
    foil(span, big ? .52 : .42, y, z);
    for (const s of [-1, 1]) {
      add(new THREE.BoxGeometry(.035, big ? .28 : .19, .52).translate(s * span / 2, y, z - .02), M.carbon);
      add(new THREE.BoxGeometry(.045, top * .34, .12).rotateX(-.3).translate(s * hw * .46, y - top * .17, z + .12), M.carbon);
    }
  }
  // splitter, diffuser fins and skirts
  add(new THREE.BoxGeometry(hw * 1.75, .035, .34).translate(0, .13 * st + (d.lift || 0), -rear - .12), M.carbon);
  for (const x of [-.45, -.15, .15, .45]) add(new THREE.BoxGeometry(.022, .12, .3).translate(x, .2 * st + (d.lift || 0), rear + .2), M.carbon);
  for (const s of [-1, 1]) add(new THREE.BoxGeometry(.06, .06, set.length * .46).translate(s * hw * .9, .16 * st + (d.lift || 0), 0), M.carbon);
  if (d.scoop) add(new THREE.BoxGeometry(.5, .1, .55).translate(0, top * 1.0, -.25), M.carbon);
  if (d.police) {
    add(new THREE.BoxGeometry(1.0, .06, .3).translate(0, top + .01, -.2), M.carbon);
    add(new THREE.BoxGeometry(.42, .1, .24).translate(-.26, top + .08, -.2), M.red);
    add(new THREE.BoxGeometry(.42, .1, .24).translate(.26, top + .08, -.2), M.blue);
  }
  add(new THREE.PlaneGeometry(.46, .145).rotateY(Math.PI).translate(0, top * .42, rear - .006), plateMat(label));
  const exhaust = [];
  for (const s of [-1, 1]) {
    const x = s * .4, y = top * .23;
    add(new THREE.CylinderGeometry(.075, .088, .22, 14, 1, true).rotateX(Math.PI / 2).translate(x, y, rear + .04), M.pipe);
    add(new THREE.BoxGeometry(hw * .52, .035, .03).translate(s * hw * .5, top * .585, rear + .02), M.tail);
    exhaust.push(new THREE.Vector3(x, y, rear - .06));
  }
  for (const [m, list] of parts) {
    const g = mergeGeometries(list); g.userData.own = true;
    const o = new THREE.Mesh(g, m); o.castShadow = m === M.carbon; o.receiveShadow = true; body.add(o);
    if (m === M.red) o.onBeforeRender = () => { const on = Math.sin(U.time.value * 14) > 0; M.red.color.setRGB(on ? 6 : .3, .05, .05); M.blue.color.setRGB(.05, .1, on ? .5 : 7); };
  }
  return exhaust;
}

/* ---------- dents ---------- */
const noise = (x, y, z) => { const s = Math.sin(x * 37.1 + y * 91.7 + z * 53.3) * 4375.85; return s - Math.floor(s) - .5; };
// p is in the car's own space: z to the nose, y up, x across
function crumple(g, p, strength) {
  const a = g.attributes.position.array, rest = g.userData.rest, col = g.attributes.color.array;
  const R = .5 + strength * .6, depth = .1 + strength * .26, nx = -p.x, nz = -p.z * .65, len = Math.hypot(nx, nz) || 1;
  let hit = false;
  for (let i = 0; i < a.length; i += 3) {
    const dx = rest[i] - p.x, dy = (rest[i + 1] - p.y) * .7, dz = rest[i + 2] - p.z;
    if (dx > R || dx < -R || dz > R || dz < -R) continue;
    const dist = Math.hypot(dx, dy, dz);
    if (dist >= R) continue;
    const f = (1 - dist / R) ** 1.6 * depth, n = noise(rest[i] * 3 | 0, rest[i + 1] * 4 | 0, rest[i + 2] * 3 | 0);
    a[i] = clampN(a[i] + nx / len * f * (1 + n), rest[i] - .34, rest[i] + .34);
    a[i + 1] = clampN(a[i + 1] + noise(rest[i] * 5 | 0, 1, rest[i + 2] * 5 | 0) * f * .7, rest[i + 1] - .16, rest[i + 1] + .16);
    a[i + 2] = clampN(a[i + 2] + nz / len * f * (1 + n), rest[i + 2] - .42, rest[i + 2] + .42);
    if (f > .06) { const k = Math.max(.35, 1 - f * (2 + n)); col[i] *= k; col[i + 1] *= k; col[i + 2] *= k; }
    hit = true;
  }
  if (!hit) return;
  g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true;
  g.computeVertexNormals(); g.computeBoundingSphere();
}
/** Picks the level of detail; a damaged car gets its own copy of each level with every dent applied. */
function setLod(u, lod) {
  lod = lod ? 1 : 0;
  const set = geometryFor(u.design, lod);
  let body = set.body;
  if (u.dents.length) {
    let own = u.own[lod];
    if (!own) {
      own = u.own[lod] = { done: 0, body: {} };
      for (const [k, g] of Object.entries(set.body)) { const c = g.clone(); c.userData = { own: true, rest: g.attributes.position.array.slice() }; own.body[k] = c; }
    }
    for (; own.done < u.dents.length; own.done++) for (const g of Object.values(own.body)) crumple(g, ...u.dents[own.done]);
    body = own.body;
  }
  u.lod = lod;
  for (const [k, m] of Object.entries(u.meshes)) if (m.geometry !== body[k]) m.geometry = body[k];
  u.wheelMeshes.forEach((w, i) => { for (const [k, m] of Object.entries(w)) m.geometry = set.wheels[i].parts[k]; });
}
export const carLod = (car, lod) => { if (car.userData.lod !== (lod ? 1 : 0)) setLod(car.userData, lod); };

/** Crumples the bodywork around a world-space impact point. strength is 0..1. */
export function dentCar(car, x, z, strength) {
  const u = car.userData, p = u.body.worldToLocal(new THREE.Vector3(x, .6, z));
  p.z = clampN(p.z, u.back, u.front); p.x = clampN(p.x, -u.half, u.half);
  u.dents.push([p, strength]);
  if (u.dents.length > 10) u.dents.splice(0, 1), u.own.forEach((o) => o && (o.done = Math.max(0, o.done - 1)));
  setLod(u, u.lod);
  u.hurt = Math.min(1, (u.hurt || 0) + strength * .5);
  u.paint.clearcoatRoughness = .035 + u.hurt * .25;
  if (strength > .45) {
    let best = null, bd = 1.3; for (const q of u.pivots) { const k = Math.hypot(q.position.x - p.x, q.position.z - p.z); if (k < bd) { bd = k; best = q; } }
    if (best) best.rotation.z = (Math.random() - .5) * .2;
  }
}
export function disposeCar(car) {
  car.traverse((o) => { if (o.isMesh && o.geometry.userData.own) o.geometry.dispose(); });
  car.userData.paint?.dispose(); car.userData.chrome?.dispose(); car.userData.glass?.dispose(); car.userData.second?.dispose();
}

/* ---------- one car ---------- */
export function makeCar(color, envMap, label, design = 0) {
  const d = CARS[design], set = geometryFor(d, 1), M = sharedMats();
  const car = new THREE.Group(), body = new THREE.Group(); car.add(body);
  const coat = paintMat(color, d.two ?? 0x0c0c0f, d, envMap);
  const second = lit(new THREE.MeshPhysicalMaterial({ color: d.police ? 0xd9dde2 : d.two ?? 0x0d0d10, metalness: .5, roughness: .3, clearcoat: 1, clearcoatRoughness: .06, vertexColors: true, envMap }));
  const metal = lit(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 1, roughness: .26, envMap }));
  const glass = lit(new THREE.MeshStandardMaterial({ color: 0x05080d, metalness: .4, roughness: .04, transparent: true, opacity: .86, envMap, envMapIntensity: .9, vertexColors: true }));
  const mats = { paint: coat, paint2: second, glass, matte: M.matte, metal, head: M.head, tail: M.tail };
  const mesh = (g, m, parent, shadow) => { const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; parent.add(o); return o; };
  const meshes = {};
  for (const [k, g] of Object.entries(set.body)) meshes[k] = mesh(g, mats[k], body, k === 'paint' || k === 'paint2' || k === 'matte');
  const wheels = [], steer = [], pivots = [], wheelMeshes = [];
  for (const w of set.wheels) {
    const pivot = new THREE.Group(); pivot.position.copy(w.at); car.add(pivot); pivots.push(pivot);
    const spin = new THREE.Group(); pivot.add(spin); wheels.push(spin); if (w.front) steer.push(pivot);
    wheelMeshes.push(Object.fromEntries(Object.entries(w.parts).map(([k, g]) => [k, mesh(g, k === 'matte' ? M.matte : metal, spin, k === 'matte')])));
  }
  const exhaust = extras(body, d, set, label || 'APEX');
  car.add(contactShadow(set.half * 2 + .5, set.length + .45));
  const flames = new THREE.Group(); body.add(flames);
  const fm = flameMat();
  glowTex ||= canvasTex(64, 64, (g) => { const q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, '#fff'); q.addColorStop(.3, 'rgba(255,255,255,.45)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); });
  const flare = new THREE.SpriteMaterial({ map: glowTex, color: 0x2f7bff, blending: THREE.AdditiveBlending, depthWrite: false });
  for (const at of exhaust) {
    const f = new THREE.Mesh(new THREE.ConeGeometry(.13, 1.7, 14, 6, true).rotateX(-Math.PI / 2).translate(0, 0, -.85), fm);
    f.geometry.userData.own = true; f.position.copy(at); flames.add(f);
    const s = new THREE.Sprite(flare); s.scale.setScalar(.7); s.position.copy(at); flames.add(s);
  }
  flames.visible = false;
  // soft light under the car once it has been upgraded
  const glowMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { color: { value: hex(color) }, amt: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 color; uniform float amt; varying vec2 vUv; void main(){ float d=length((vUv-.5)*2.0); gl_FragColor=vec4(color+.1, max(0.0,1.0-d)*amt); }' });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 5.6).rotateX(-Math.PI / 2), glowMat);
  glow.position.y = .05; glow.visible = false; car.add(glow);
  car.traverse((o) => { if (!o.userData.noMask) o.layers.enable(1); });
  glow.layers.set(2);
  car.userData = { body, wheels, steer, pivots, flames, paint: coat, second, glass, chrome: metal, glow, radius: set.wheels[0].radius, tail: -set.length / 2, front: set.length / 2, back: -set.length / 2, half: set.half, design: d, meshes, wheelMeshes, dents: [], own: [], lod: 1, dentable: true };
  return car;
}
