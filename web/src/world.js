// highway world: canyon or night city around the track, sky, road, roadside detail and crowd
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { U, SUN, lit, rnd, pick, canvasTex, Builder } from './common.js';
import { tex } from './assets.js';
import { makeCrowd } from './people.js';
import { LENGTH, HALF, N, samples, at, sample, distToTrack, START } from './track.js';

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (a, b, h, s = 10) => new THREE.CylinderGeometry(a, b, h, s);
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };
const fbm = (x, y, o = 5) => { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += a * noise(x, y); x *= 2.03; y *= 2.03; a *= .5; } return s; };
const smooth = THREE.MathUtils.smoothstep;
const frame = (s, lat) => { const q = sample(s), p = at(s, lat); return { p, ry: Math.atan2(q.t.x, q.t.z) }; };
function turnSign(s) {
  const a = sample(s - 6).t, c = sample(s + 6).t;
  return Math.sign(a.x * c.z - a.z * c.x) || 1;   // + when turning right
}
function bounds() {
  const x = samples.map((q) => q.p.x), z = samples.map((q) => q.p.z);
  return { x0: Math.min(...x), x1: Math.max(...x), z0: Math.min(...z), z1: Math.max(...z) };
}

/* ---------- sky ---------- */
export function makeSky() {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: { sun: { value: SUN }, time: U.time, top: U.skyTop, low: U.skyLow, glow: U.sunCol },
    vertexShader: `varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.0); gl_Position=p.xyww; }`,
    fragmentShader: `varying vec3 vD; uniform vec3 sun, top, low, glow; uniform float time;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+1.0),f.x), f.y); }
      float fbm(vec2 p){ float a=.5,s=0.0; for(int i=0;i<5;i++){ s+=a*n(p); p=p*2.03+17.0; a*=.5; } return s; }
      void main(){ vec3 d=normalize(vD); float y=max(d.y,0.0);
        vec3 c=mix(low, top, pow(y,.45));
        float s=max(dot(d,sun),0.0);
        c+=glow*(pow(s,8.0)*.18+pow(s,200.0)*1.1)+(glow+.25)*smoothstep(.9993,.9996,s)*14.0;
        vec2 q=d.xz/(y+.12)*1.4+time*.004;
        float m=fbm(q); float cl=smoothstep(.5,.76,m)*smoothstep(.02,.14,d.y);
        float lit=clamp((m-fbm(q+sun.xz*.13))*5.0+.55,0.0,1.0);
        c=mix(c, mix(low*.85+top*.15, low*1.2+glow*.55, lit)*(1.0+.35*pow(s,4.0)), cl*.92);
        if(dot(top,vec3(1.0))<.1) c+=vec3(step(.9975,h(floor(d.xz/(y+.25)*260.0))))*(1.0-cl)*smoothstep(.05,.3,d.y)*1.6;
        gl_FragColor=vec4(c,1.0); }`,
  });
  const s = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), m);
  s.frustumCulled = false; s.renderOrder = -10;
  return s;
}

/* ---------- road with parallax occlusion mapping ---------- */
export function makeRoad(scene, theme) {
  const pos = [], nrm = [], uv = [], side = [], idx = [];
  for (let i = 0; i <= N; i++) {
    const s = samples[i % N], d = i / N * LENGTH;
    for (const l of [-HALF, HALF]) {
      pos.push(s.p.x + s.r.x * l, 0.012, s.p.z + s.r.z * l); nrm.push(0, 1, 0);
      uv.push(l, d); side.push(s.r.x, 0, s.r.z);
    }
    if (i < N) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('aSide', new THREE.Float32BufferAttribute(side, 3));
  g.setIndex(idx);
  const heights = tex.asphaltH;
  const mat = lit(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .86 }), 'road', (s) => {
    s.uniforms.uWet = U.wet; s.uniforms.uCity = { value: theme.city ? 1 : 0 }; s.uniforms.hMap = { value: heights }; s.uniforms.cMap = { value: tex.asphaltC }; s.uniforms.uPom = U.pom; s.uniforms.uSteps = U.pomSteps; s.uniforms.uSun = U.sunW;
    s.vertexShader = 'attribute vec3 aSide; varying vec3 vSide, vWP; varying vec2 vRd;\n' + s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nvSide=aSide; vWP=(modelMatrix*vec4(transformed,1.0)).xyz; vRd=uv;');
    s.fragmentShader = `uniform float uWet, uCity; uniform sampler2D hMap, cMap; uniform float uSteps, uPom; uniform vec3 uSun; varying vec3 vSide, vWP; varying vec2 vRd;
      float hsh(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5); }
      float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x), mix(hsh(i+vec2(0,1)),hsh(i+1.0),f.x), f.y); }\n` +
      s.fragmentShader.replace('#include <map_fragment>', `
      const float TILE = 13.0, DEPTH = .006;
      vec3 T = normalize(vSide), B = vec3(T.z, 0.0, -T.x), Nw = vec3(0.0,1.0,0.0);
      vec2 base = vRd / TILE; vec2 gx = dFdx(base), gy = dFdy(base);
      vec3 V = normalize(cameraPosition - vWP);
      vec3 vt = vec3(dot(V,T), dot(V,B), dot(V,Nw));
      float dist = length(cameraPosition - vWP);
      float near = (1.0 - smoothstep(28.0, 48.0, dist)) * uPom;
      vec2 puv = base;
      if (near > 0.0) {
        float steps = floor(mix(uSteps, uSteps*.4, clamp(vt.z, 0.0, 1.0)));
        vec2 dUv = vt.xy / max(vt.z, .22) * DEPTH * near / steps;
        float layer = 0.0, d = 1.0 - textureGrad(hMap, puv, gx, gy).r, prev = d;
        for (int i = 0; i < 28; i++) {
          if (layer >= d) break;
          puv -= dUv; prev = d; d = 1.0 - textureGrad(hMap, puv, gx, gy).r; layer += 1.0/steps;
        }
        float after = d - layer, before = prev - layer + 1.0/steps;
        puv += dUv * clamp(after / (after - before - 1e-5), 0.0, 1.0);
      }
      float height = textureGrad(hMap, puv, gx, gy).r;
      vec2 e = vec2(1.0/1024.0, 0.0);
      float dhx = textureGrad(hMap, puv+e.xy, gx, gy).r - textureGrad(hMap, puv-e.xy, gx, gy).r;
      float dhy = textureGrad(hMap, puv+e.yx, gx, gy).r - textureGrad(hMap, puv-e.yx, gx, gy).r;
      float selfSh = 1.0;
      if (near > 0.0) {
        vec3 lt = vec3(dot(uSun,T), dot(uSun,B), uSun.y);
        vec2 lStep = lt.xy / lt.z * DEPTH / 8.0; float hh = height; vec2 q = puv;
        for (int i = 1; i <= 8; i++) { q += lStep; hh += 1.0/8.0; selfSh = min(selfSh, 1.0 - clamp((textureGrad(hMap, q, gx, gy).r - hh)*3.0, 0.0, 1.0)*.75*near); }
      }
      vec2 wp = puv * TILE;
      float grain = vn(wp*26.0), patchy = vn(wp*.23)*.6 + vn(wp*.91)*.4;
      vec3 asphalt = textureGrad(cMap, puv*2.6, gx*2.6, gy*2.6).rgb * (.7 + .55*patchy);
      asphalt *= mix(.72, 1.0, smoothstep(0.0, .85, height)) * selfSh;
      float lat = wp.x, aa = fwidth(lat) + .01;
      float edge = 1.0 - smoothstep(.11-aa, .11+aa, abs(abs(lat) - 7.55));
      edge = max(edge, (1.0 - smoothstep(.09-aa, .09+aa, abs(abs(lat) - 4.1))) * step(.6, fract(wp.y/11.0)));
      float centre = 1.0 - smoothstep(.09-aa, .09+aa, abs(abs(lat) - .2));
      // rubbered racing grooves and a warmer, dusty shoulder
      asphalt *= 1.0 - .2*exp(-pow(abs(abs(lat)-2.2)-.85, 2.0)*5.0);
      float curb = smoothstep(7.8, 8.5, abs(lat) + (patchy-.5)*.7);
      asphalt = mix(asphalt, vec3(.36,.22,.13)*(.55+.8*grain), curb*(1.0-uCity));
      asphalt = mix(asphalt, vec3(.74,.73,.69)*(.75+.25*grain)*selfSh, edge * smoothstep(.3,.7,height));
      asphalt = mix(asphalt, vec3(.86,.55,.05)*(.75+.25*grain)*selfSh, centre * smoothstep(.3,.7,height));
      diffuseColor.rgb *= asphalt * (1.0 - .55*uWet);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      roughnessFactor = mix(roughnessFactor, .24 + .5*smoothstep(.35,.65, vn(wp*.35)), uWet);`)
      .replace('#include <normal_fragment_maps>', `
      vec3 nW = normalize(Nw - (T*dhx + B*dhy) * 1.6 * uPom * (1.0-curb) * (1.0-smoothstep(40.0,90.0,dist)));
      normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);`);
  });
  const road = new THREE.Mesh(g, mat); road.receiveShadow = true; scene.add(road);
}

/* ---------- people ---------- */
export function makePeople(scene) {
  const spots = [];
  for (let row = 0; row < 7; row++) for (let s = START - 21; s < START + 31; s += .78)
    if (rnd() < .62) { const { p, ry } = frame(s + rnd(.3), HALF + 4 + row * 1.15); spots.push([p.x, .55 + row * .65, p.z, ry - Math.PI / 2]); }
  for (let s = 0; s < 190; s += 1.5) for (const sd of [-1, 1]) {
    if (rnd() < .62 || (sd > 0 && s > START - 26 && s < START + 36)) continue;
    const { p, ry } = frame(s, sd * (HALF + 2 + rnd(3.4))); spots.push([p.x, 0, p.z, ry - sd * Math.PI / 2]);
  }
  return makeCrowd(scene, spots);
}

/* ---------- land: flat shoulders by the road, terraced red cliffs beyond ---------- */
function terrainMat(city) {
  return lit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, envMapIntensity: .3 }), city ? 'land-city' : 'land', (s) => {
    s.uniforms.rMap = { value: tex.rocky }; s.uniforms.rNrm = { value: tex.rockn }; s.uniforms.sMap = { value: tex.sand };
    s.vertexShader = 'varying vec3 vLP, vLN;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvLP=position; vLN=normal;');
    s.fragmentShader = 'uniform sampler2D rMap, rNrm, sMap; varying vec3 vLP, vLN;\n' + s.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 an = abs(normalize(vLN)); float steep = smoothstep(.93, .7, an.y);
        vec2 side = an.x > an.z ? vLP.zy : vLP.xy;
        vec3 rk = texture2D(rMap, side*.075).rgb * (.55 + .9*texture2D(rMap, side*.017).g);
        vec3 sd = texture2D(sMap, vLP.xz*.16).rgb * (.6 + .8*texture2D(sMap, vLP.xz*.021).g);
        float strata = .8 + .2*sin(vLP.y*1.7 + sin(vLP.x*.07+vLP.z*.05)*2.0) + .12*sin(vLP.y*5.3);
        diffuseColor.rgb *= mix(sd*1.5, rk*2.1*strata, steep);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        vec3 tn = texture2D(rNrm, side*.075).xyz*2.0-1.0;
        normal = normalize(normal + (viewMatrix*vec4(an.x > an.z ? vec3(0.0,tn.y,tn.x) : vec3(tn.x,tn.y,0.0), 0.0)).xyz * steep * .9);`);
  });
}
function makeLand(scene, theme) {
  const B = bounds(), M = 190, CELL = theme.city ? 14 : 4.6, CH = 26;
  const nx = Math.ceil((B.x1 - B.x0 + M * 2) / CELL), nz = Math.ceil((B.z1 - B.z0 + M * 2) / CELL);
  const H = new Float32Array((nx + 1) * (nz + 1)), C = new Float32Array(H.length * 3), c = new THREE.Color();
  const tones = [0x8f3f22, 0xb5663a, 0x6f2f1e, 0xd0935c].map((v) => new THREE.Color(v)), sandC = new THREE.Color(0xc58a5c), scrub = new THREE.Color(0x66683a), paved = new THREE.Color(0x3a3d44);
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = B.x0 - M + i * CELL, z = B.z0 - M + j * CELL, k = j * (nx + 1) + i;
    let h = -.06;
    if (theme.city) c.copy(paved).multiplyScalar(.6 + .5 * noise(x * .08, z * .08));
    else {
      const d = distToTrack(x, z), rise = smooth(d, HALF + 9, HALF + 40), open = smooth(fbm(x * .009 + 3, z * .009), .28, .62);
      const crag = 1 - Math.abs(fbm(x * .035, z * .035, 4) * 2 - 1);
      let tall = rise ** 1.4 * (4 + 42 * open * open + 14 * crag * crag * open);
      const terr = tall / 5.5; tall = (Math.floor(terr) + Math.min(1, (terr % 1) * 2.6)) * 5.5 * .75 + tall * .25;
      h += tall + (noise(x * .22, z * .22) - .5) * 2.4 * rise;
      const band = fbm(tall * .16, x * .004, 3); c.copy(tones[Math.min(3, band * 4.6 | 0)]).lerp(tones[1], .2);
      c.lerp(sandC, 1 - smooth(tall, .5, 4));
      if (fbm(x * .06, z * .06) > .56 && tall < 9) c.lerp(scrub, .55);
      c.multiplyScalar(.75 + .55 * fbm(x * .11, z * .11));
    }
    H[k] = h; C.set([c.r, c.g, c.b], k * 3);
  }
  const mat = terrainMat(theme.city);
  // normals come from the whole height grid so that neighbouring tiles meet without a seam
  const hAt = (i, j) => H[Math.max(0, Math.min(nz, j)) * (nx + 1) + Math.max(0, Math.min(nx, i))];
  for (let cj = 0; cj < nz; cj += CH) for (let ci = 0; ci < nx; ci += CH) {
    const w = Math.min(CH, nx - ci), d = Math.min(CH, nz - cj), pos = [], nrm = [], col = [], idx = [];
    for (let j = cj; j <= cj + d; j++) for (let i = ci; i <= ci + w; i++) {
      const k = j * (nx + 1) + i, a = hAt(i - 1, j) - hAt(i + 1, j), b = hAt(i, j - 1) - hAt(i, j + 1), l = Math.hypot(a, 2 * CELL, b);
      pos.push(B.x0 - M + i * CELL, H[k], B.z0 - M + j * CELL); nrm.push(a / l, 2 * CELL / l, b / l); col.push(C[k * 3], C[k * 3 + 1], C[k * 3 + 2]);
    }
    for (let j = 0; j < d; j++) for (let i = 0; i < w; i++) { const a = j * (w + 1) + i, b = a + w + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
    const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.castShadow = !theme.city; scene.add(m);
  }
  // the floor beyond the tiles
  const base = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000).rotateX(-Math.PI / 2), lit(new THREE.MeshStandardMaterial({ color: theme.city ? 0x1c1e24 : 0x8a5a3a, roughness: 1 })));
  base.position.set((B.x0 + B.x1) / 2, -.35, 0); scene.add(base);
}

/** Two rings of far mountains, faded by the haze. */
function mountains(scene, theme) {
  const B = bounds(), cx = (B.x0 + B.x1) / 2, cz = (B.z0 + B.z1) / 2;
  for (const [R, high, seed, tint] of [[520, 110, 1.7, theme.city ? 0x171b30 : 0x9a5c46], [820, 190, 8.3, theme.city ? 0x232a48 : 0x7d7f9c]]) {
    const NX = 200, NY = 10, pos = [], idx = [];
    for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) {
      const a = i / NX * Math.PI * 2, v = j / NY, peak = high * (.2 + 1.5 * fbm(Math.cos(a) * 5 + seed, Math.sin(a) * 5) ** 2 + .2 * fbm(a * 22, seed));
      const r = R + (1 - v) * 0 + v * 110 + (fbm(a * 40, v * 5 + seed) - .5) * 55;
      pos.push(cx + Math.cos(a) * r, v * peak - 4, cz + Math.sin(a) * r);
    }
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + NX + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    scene.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: tint, roughness: 1, flatShading: true, side: THREE.DoubleSide, envMapIntensity: .25 })));
  }
}

/* ---------- guardrails, signs, gantry, billboards, poles ---------- */
function guardrails(scene) {
  const steel = lit(new THREE.MeshStandardMaterial({ color: 0xb4bac2, metalness: .85, roughness: .34, side: THREE.DoubleSide }));
  const profile = [[0, .42], [.07, .5], [0, .58], [.07, .66], [0, .74]], STEP = 5, post = box(.1, .82, .14).translate(0, .41, 0), o = new THREE.Object3D();
  for (const sd of [-1, 1]) for (let from = 0; from < N; from += 100) {
    const pos = [], idx = [], end = Math.min(N, from + 100), W = profile.length;
    for (let i = from; i <= end; i += STEP) {
      const q = samples[i % N];
      for (const [out, y] of profile) { const l = sd * (HALF + .9 - out); pos.push(q.p.x + q.r.x * l, y, q.p.z + q.r.z * l); }
    }
    for (let r = 0; r < pos.length / 3 / W - 1; r++) for (let k = 0; k < W - 1; k++) { const a = r * W + k, b = a + W; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const rail = new THREE.Mesh(g, steel); rail.receiveShadow = true; rail.castShadow = true; scene.add(rail);
    const posts = new THREE.InstancedMesh(post, steel, Math.ceil((end - from) / 3));
    for (let i = from, k = 0; i < end; i += 3, k++) { const q = samples[i], l = sd * (HALF + .98); o.position.set(q.p.x + q.r.x * l, 0, q.p.z + q.r.z * l); o.rotation.set(0, Math.atan2(q.t.x, q.t.z), 0); o.updateMatrix(); posts.setMatrixAt(k, o.matrix); }
    posts.computeBoundingSphere(); posts.castShadow = true; scene.add(posts);
  }
}
function signs(scene, theme) {
  const chevron = canvasTex(128, 128, (g) => { g.fillStyle = '#f2b400'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#111'; g.beginPath(); for (const [x, y] of [[34, 14], [70, 14], [108, 64], [70, 114], [34, 114], [72, 64]]) g.lineTo(x, y); g.fill(); });
  const mats = [1, -1].map((dir) => { const t = chevron.clone(); if (dir < 0) { t.repeat.x = -1; t.offset.x = 1; } t.needsUpdate = true; return lit(new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: theme.night ? .7 : .12, roughness: .5 })); });
  const list = [[], []], posts = new Builder();
  for (let s = 0; s < LENGTH; s += 9) {
    if (sample(s).curv < .0135) continue;
    const turn = turnSign(s), { p, ry } = frame(s, -turn * (HALF + 1.9));
    const g = new THREE.PlaneGeometry(1.5, 1.5).rotateY(Math.PI).rotateY(ry).translate(p.x, 1.75, p.z);
    list[turn > 0 ? 0 : 1].push(g); posts.add(cyl(.06, .06, 1.1, 6), '#8a9098', p.x, .55, p.z);
  }
  list.forEach((l, i) => { if (l.length) { const m = new THREE.Mesh(mergeGeometries(l), mats[i]); m.material.side = THREE.DoubleSide; scene.add(m); } });
  posts.build(scene, lit(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .7, roughness: .4 })));
}
const ADS = [['APEX RUSH', 'NITRO FUEL', '#0d1033', '#5a1ea8'], ['VOLTARA', 'ELECTRIC TYRES', '#061d2a', '#0b7f86'], ['KAIZEN', 'RACE OILS', '#2a0710', '#c01f3c'], ['SUNPEAK', 'DRINK THE HEAT', '#2b1600', '#e07a08']];
const adTex = () => ADS.map(([name, line, a, b]) => canvasTex(512, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, w, h); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.fillStyle = '#fff'; g.font = 'italic 900 86px system-ui,sans-serif'; g.fillText(name, w / 2, 135, w - 40); g.fillStyle = '#ffd23f'; g.font = '800 36px system-ui,sans-serif'; g.fillText(line, w / 2, 200, w - 40); }));
function billboards(scene, theme) {
  const ads = adTex().map((t) => new THREE.MeshBasicMaterial({ map: t, color: theme.night ? new THREE.Color(1.7, 1.7, 1.7) : new THREE.Color(.82, .82, .82) }));
  const frameB = new Builder();
  for (let s = START + 160, i = 0; s < LENGTH; s += theme.city ? 120 : 270, i++) {
    const sd = i % 2 ? 1 : -1, { p, ry } = frame(s, sd * (HALF + 5.5));
    if (distToTrack(p.x, p.z) < HALF + 4) continue;
    const g = new THREE.Group(); g.position.set(p.x, 0, p.z); g.rotation.y = ry + Math.PI + sd * .45; scene.add(g);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(8, 4), ads[i % ads.length]); face.position.set(0, 5.6, .14); g.add(face);
    frameB.add(box(8.3, 4.3, .2), '#2a2d34', p.x, 5.6, p.z, g.rotation.y);
    frameB.add(cyl(.22, .26, 3.6, 8), '#777d86', p.x, 1.8, p.z);
  }
  frameB.build(scene, lit(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .7, roughness: .45 })));
}
function gantry(scene, s, text) {
  const { p, ry } = frame(s, 0), g = new THREE.Group(); g.position.copy(p); g.rotation.y = ry;
  const steel = lit(new THREE.MeshStandardMaterial({ color: 0x3a3f4d, metalness: .7, roughness: .4 }));
  const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
  for (const sx of [-1, 1]) add(box(.5, 8, .5), steel, sx * (HALF + 1.4), 4, 0);
  add(box(HALF * 2 + 3.3, 1.9, .4), steel, 0, 7.6, 0);
  const t = canvasTex(1024, 96, (c, w, h) => {
    c.fillStyle = '#12141f'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffb300'; c.fillRect(0, h - 10, w, 10);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? '#fff' : '#111'; c.fillRect(i * 22, j * 22, 22, 22); c.fillRect(w - 88 + i * 22, j * 22, 22, 22); }
    c.fillStyle = '#fff'; c.font = 'italic 900 58px system-ui,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, w / 2, h / 2, w - 220);
  });
  const sign = new THREE.MeshBasicMaterial({ map: t });
  add(new THREE.PlaneGeometry(HALF * 2 + 3, 1.7).rotateY(Math.PI), sign, 0, 7.6, -.22);
  add(new THREE.PlaneGeometry(HALF * 2 + 3, 1.7), sign, 0, 7.6, .22);
  scene.add(g);
}
/** A concrete flyover crossing the road. */
function overpass(scene, s) {
  const { p, ry } = frame(s, 0), b = new Builder(), M = new THREE.Matrix4().makeRotationY(ry).setPosition(p.x, 0, p.z);
  const put = (g, col, x, y, z) => b.add(g, col, x, y, z, 0, 0, 0, M);
  put(box(64, 1.4, 9), '#8c8f96', 0, 8.4, 0);
  for (const z of [-4.4, 4.4]) { put(box(64, 1, .3), '#a4a7ae', 0, 9.6, z); put(box(64, .18, .34), '#4a4d55', 0, 7.75, z); }
  for (const x of [-HALF - 2.6, HALF + 2.6, -27, 27]) put(cyl(.8, .9, 7.8, 14), '#7e8188', x, 3.9, 0);
  b.build(scene, lit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9 })));
}
function poles(scene) {
  const b = new Builder(), wires = [];
  let prev = null;
  for (let s = 30; s < LENGTH - 20; s += 46) {
    const { p, ry } = frame(s, -(HALF + 7));
    if (distToTrack(p.x, p.z) < HALF + 5) { prev = null; continue; }
    b.add(cyl(.15, .24, 12, 7), '#4a3526', p.x, 6, p.z); b.add(box(2.4, .13, .13), '#4a3526', p.x, 11.4, p.z, ry);
    const ends = [-1, 1].map((d) => new THREE.Vector3(p.x + Math.cos(ry) * d, 11.5, p.z - Math.sin(ry) * d));
    if (prev) ends.forEach((e, k) => { for (let i = 0; i < 8; i++) for (const t of [i / 8, (i + 1) / 8]) { const v = prev[k].clone().lerp(e, t); wires.push(v.x, v.y - Math.sin(t * Math.PI) * .8, v.z); } });
    prev = ends;
  }
  b.build(scene, lit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 })));
  const w = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(wires, 3)), new THREE.LineBasicMaterial({ color: 0x1c1a18 }));
  scene.add(w);
}

/* ---------- night city ---------- */
function city(scene, theme) {
  const B = bounds(), spots = [];
  for (let x = B.x0 - 110; x < B.x1 + 110; x += 27) for (let z = B.z0 - 110; z < B.z1 + 110; z += 27) {
    const px = x + rnd(-6, 6), pz = z + rnd(-6, 6), d = distToTrack(px, pz);
    if (d > HALF + 16 && d < 130) spots.push([px, pz, rnd(9, 17), rnd(10, 26) + (rnd() < .12 ? rnd(25, 45) : 0), rnd(9, 17)]);
  }
  // windows are drawn by the shader from the position on the wall, so every tower shares one material
  const mat = lit(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .35, metalness: .5 }), 'tower', (s) => {
    s.uniforms.uNight = { value: theme.night ? 1 : .45 };
    s.vertexShader = 'varying vec3 vBP, vBN;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvBP=(instanceMatrix*vec4(position,1.0)).xyz; vBN=normal;');
    s.fragmentShader = 'uniform float uNight; varying vec3 vBP, vBN;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      vec2 w = vec2(abs(vBN.x) > .5 ? vBP.z : vBP.x, vBP.y) / vec2(2.3, 3.1), cell = floor(w), f = fract(w);
      float far = smoothstep(.25, .9, max(fwidth(w.x), fwidth(w.y)));
      float pane = mix(step(.14, f.x)*step(f.x, .86)*step(.2, f.y)*step(f.y, .82), .44, far)*step(abs(vBN.y), .5);
      float h = fract(sin(dot(cell + floor(vBP.xz*.04), vec2(41.3, 289.1)))*45758.5);
      totalEmissiveRadiance += pane*mix(step(.56, h), .3, far)*mix(vec3(1.0,.72,.38), vec3(.45,.75,1.0), step(.84, h))*uNight*(.5+h);
      diffuseColor.rgb *= 1.0 - .55*pane;`);
  });
  const towers = new THREE.InstancedMesh(box(1, 1, 1).translate(0, .5, 0), mat, spots.length), o = new THREE.Object3D(), c = new THREE.Color();
  spots.forEach(([x, z, w, h, d], i) => { o.position.set(x, 0, z); o.scale.set(w, h, d); o.updateMatrix(); towers.setMatrixAt(i, o.matrix); towers.setColorAt(i, c.setHSL(pick([.6, .63, .08, .75]), .18, rnd(.1, .26))); });
  towers.computeBoundingSphere(); towers.receiveShadow = true; scene.add(towers);
  // street lamps
  const posts = new Builder(), bulbs = new Builder();
  for (let s = 0, i = 0; s < LENGTH; s += 27, i++) {
    const sd = i % 2 ? 1 : -1, { p, ry } = frame(s, sd * (HALF + 1.8)), in1 = at(s, sd * (HALF - .2));
    posts.add(cyl(.09, .13, 6.4, 6), '#2c2f38', p.x, 3.2, p.z); posts.add(box(2.1, .1, .14), '#2c2f38', (p.x + in1.x) / 2, 6.4, (p.z + in1.z) / 2, ry);
    bulbs.add(box(.5, .14, .3), '#ffd9a0', in1.x, 6.3, in1.z, ry);
  }
  posts.build(scene, lit(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .6, roughness: .5 })));
  bulbs.build(scene, new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(5, 5, 5) }), false);
}

export function makeTown(scene, theme) {
  makeLand(scene, theme); mountains(scene, theme); guardrails(scene); signs(scene, theme); billboards(scene, theme);
  if (theme.city) { city(scene, theme); overpass(scene, LENGTH * .36); overpass(scene, LENGTH * .72); }
  else { poles(scene); gantry(scene, LENGTH * .36, 'DRIFT · BOOST · WIN'); }
  gantry(scene, START, 'APEX RUSH GRAND PRIX');
  // grandstand at the start
  const b = new Builder();
  for (let row = 0; row < 7; row++) for (let s = START - 22; s < START + 32; s += 3) {
    const { p, ry } = frame(s, HALF + 4 + row * 1.15);
    b.add(box(1.15, .55 + row * .65, 3.05), row % 2 ? '#6c7384' : '#8c93a6', p.x, (.55 + row * .65) / 2, p.z, ry);
  }
  for (let s = START - 22; s <= START + 32; s += 9) {
    const c = at(s, HALF + 12.4); b.add(cyl(.15, .15, 9), '#e8e8ee', c.x, 4.5, c.z);
    const { p, ry } = frame(s, HALF + 8.6); b.add(box(8.4, .2, 9.2), (s / 9 | 0) % 2 ? '#1c2a55' : '#e9ebf0', p.x, 9.1, p.z, ry);
  }
  b.build(scene, lit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 })));
}

/* ---------- plants and stones: desert scrub and cacti, or palms in the city ---------- */
/** Instanced copies grouped by map tile; returns the meshes so quality settings can thin them. */
function scatter(scene, geo, mat, list, shadow = true) {
  const tiles = new Map(), out = [], o = new THREE.Object3D();
  for (const t of list) { const k = Math.floor(t[0] / 120) + ',' + Math.floor(t[2] / 120); if (!tiles.has(k)) tiles.set(k, []); tiles.get(k).push(t); }
  for (const l of tiles.values()) {
    const m = new THREE.InstancedMesh(geo, mat, l.length);
    l.forEach(([x, y, z, s, ry], i) => { o.position.set(x, y, z); o.rotation.set(0, ry, 0); o.scale.setScalar(s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); });
    m.computeBoundingSphere(); m.castShadow = shadow; m.receiveShadow = true; m.userData.full = m.count; scene.add(m); out.push(m);
  }
  return out;
}
function places(count, near, far, size, gap = near - .2) {
  const list = [];
  for (let i = 0; i < count; i++) {
    const s = rnd(LENGTH), p = at(s, (rnd() < .5 ? -1 : 1) * (HALF + near + rnd() ** 1.7 * (far - near)));
    if (distToTrack(p.x, p.z) > HALF + gap && !(s > START - 26 && s < START + 36)) list.push([p.x, -.05, p.z, size(), rnd(7)]);
  }
  return list;
}
export function makeTrees(scene, theme) {
  const leaves = [];
  if (theme.city) {
    const parts = [cyl(.13, .22, 5.4, 7).translate(0, 2.7, 0).toNonIndexed()], colors = [[.19, .11, .06]];
    for (let k = 0; k < 9; k++) {
      const g = new THREE.PlaneGeometry(.75, 2.8, 1, 8), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const t = (p.getY(i) + 1.4) / 2.8, x = p.getX(i) * (1 - t) * (i % 4 < 2 ? 1 : .8); p.setXYZ(i, x, Math.sin(t * 2.4) * .9 - t * t * .8, t * 2.7); }
      g.computeVertexNormals(); parts.push(g.rotateY(k * .72).translate(0, 5.3, 0).toNonIndexed()); colors.push([.05, .17 + (k % 3) * .03, .06]);
    }
    parts.forEach((g, i) => { g.deleteAttribute('uv'); const a = new Float32Array(g.attributes.position.count * 3); for (let k = 0; k < a.length; k += 3) a.set(colors[i], k); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); });
    const palm = mergeGeometries(parts);
    leaves.push(...scatter(scene, palm, lit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, side: THREE.DoubleSide })), places(220, 3.2, 9, () => rnd(.85, 1.25))));
    return leaves;
  }
  const leafT = canvasTex(256, 256, (g) => { for (let i = 0; i < 1100; i++) { const a = rnd(6.28), r = Math.sqrt(rnd()) * 105, x = 128 + Math.cos(a) * r, y = 160 + Math.sin(a) * r * .65; g.fillStyle = `hsl(${rnd(45, 80)},${rnd(20, 36)}%,${22 + (160 - y) * .17 + rnd(14)}%)`; g.save(); g.translate(x, y); g.rotate(rnd(3)); g.beginPath(); g.ellipse(0, 0, rnd(3, 9), rnd(1.4, 3), 0, 0, 7); g.fill(); g.restore(); } });
  const quad = new THREE.PlaneGeometry(1.5, 1.5).translate(0, .52, 0), bush = mergeGeometries([0, 1, 2].map((k) => quad.clone().rotateY(k * 1.047)));
  leaves.push(...scatter(scene, bush, lit(new THREE.MeshStandardMaterial({ map: leafT, alphaTest: .42, side: THREE.DoubleSide, roughness: 1 })), places(1100, 2.1, 22, () => rnd(.45, 1.45))));
  const stone = new THREE.IcosahedronGeometry(1, 2);
  { const p = stone.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(.6 + .8 * fbm(v.x * 2 + v.z, v.y * 2)); p.setXYZ(i, v.x, v.y * .65, v.z); } stone.computeVertexNormals(); }
  leaves.push(...scatter(scene, stone, lit(new THREE.MeshStandardMaterial({ map: tex.rocky, color: 0xc88a66, roughness: 1, flatShading: true, envMapIntensity: .3 })), places(650, 1.9, 20, () => rnd() ** 3 * 1.7 + .1)));
  const arm = [new THREE.CapsuleGeometry(.28, 3, 4, 10).translate(0, 1.7, 0)];
  for (const [s, y, h] of [[-1, 1.5, 1.2], [1, 2.1, .9]]) arm.push(new THREE.CapsuleGeometry(.18, .55, 3, 8).rotateZ(Math.PI / 2).translate(s * .48, y, 0), new THREE.CapsuleGeometry(.18, h, 3, 8).translate(s * .82, y + h / 2, 0));
  scatter(scene, mergeGeometries(arm), lit(new THREE.MeshStandardMaterial({ color: 0x4d6b38, roughness: .95 })), places(70, 3.5, 12, () => rnd(.7, 1.35)));
  return leaves;
}
export const makeScenery = () => [];
