// The garage: a bright hangar with roof trusses, wall fans, a roll-up door and a marked turntable.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { lit, canvasTex } from './common.js';

export const HANGAR_AT = new THREE.Vector3(3000, 0, 0);

export function makeHangar(pmrem) {
  const root = new THREE.Group(); root.position.copy(HANGAR_AT);
  const std = (p) => lit(new THREE.MeshStandardMaterial(p));
  const glowMat = (c, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), fog: false });
  const boxes = (list, mat, recv = false) => { const m = new THREE.Mesh(mergeGeometries(list.map(([w, h, d, x, y, z, rz = 0, ry = 0]) => new THREE.BoxGeometry(w, h, d).rotateZ(rz).rotateY(ry).translate(x, y, z))), mat); m.receiveShadow = recv; root.add(m); return m; };
  const concrete = canvasTex(1024, 1024, (g, w) => {
    g.fillStyle = '#8d9096'; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 9000; i++) { const v = 110 + Math.random() * 70; g.fillStyle = `rgba(${v},${v},${v + 4},.16)`; const r = Math.random() ** 3 * 14 + 1; g.beginPath(); g.arc(Math.random() * w, Math.random() * w, r, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(40,42,48,.5)'; g.lineWidth = 3; for (let i = 0; i <= w; i += 256) { g.strokeRect(i, -2, w, w + 4); g.strokeRect(-2, i, w + 4, w); }
  });
  concrete.wrapS = concrete.wrapT = THREE.RepeatWrapping; concrete.repeat.set(3, 3);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(48, 48).rotateX(-Math.PI / 2), std({ map: concrete, color: 0x5c6069, roughness: .34, metalness: .2 }));
  floor.position.y = .002; floor.receiveShadow = true; root.add(floor);
  const ring = new THREE.Mesh(new THREE.RingGeometry(3.5, 3.68, 96).rotateX(-Math.PI / 2), std({ color: 0xf2f2f2, roughness: .4 })); ring.position.y = .008; root.add(ring);
  // walls with ribbed cladding, a band of windows and the big door
  const clad = canvasTex(256, 256, (g) => { for (let x = 0; x < 256; x++) { const v = 176 + 34 * Math.sin(x * Math.PI / 16); g.fillStyle = `rgb(${v},${v + 2},${v + 6})`; g.fillRect(x, 0, 1, 256); } });
  clad.wrapS = clad.wrapT = THREE.RepeatWrapping; clad.repeat.set(12, 1);
  const wall = std({ map: clad, roughness: .6, metalness: .25 });
  const H = 8.4, R = 16;
  for (const [x, z, ry] of [[0, -R, 0], [-R, 0, Math.PI / 2], [R, 0, -Math.PI / 2], [0, R, Math.PI]]) {
    const w = new THREE.Mesh(new THREE.PlaneGeometry(R * 2, H), wall); w.position.set(x, H / 2, z); w.rotation.y = ry; root.add(w);
  }
  const panes = [];
  for (let i = -6; i <= 6; i++) for (const z of [-R + .06]) if (Math.abs(i) > 2) panes.push([1.9, 1.4, .04, i * 2.3, 2.6, z]);
  for (const x of [-R + .06, R - .06]) for (let i = -6; i <= 6; i++) panes.push([.04, 1.4, 1.9, x, 2.6, i * 2.3]);
  boxes(panes, glowMat(0xbfd4ea, .85));
  boxes(Array.from({ length: 13 }, (_, i) => [8.2, .34, .12, 0, .2 + i * .42, -R + .1]), std({ color: 0x555b66, metalness: .7, roughness: .4 }));
  const steel = std({ color: 0x3c414b, metalness: .75, roughness: .38 });
  const beams = [];
  for (let z = -R + 2; z <= R; z += 5.4) {
    beams.push([R * 2, .22, .22, 0, H - .5, z], [R * 2, .22, .22, 0, H + .7, z]);
    for (let x = -R; x < R; x += 2) beams.push([.1, 1.72, .1, x + 1, H + .1, z, (x / 2) % 2 ? .95 : -.95]);
    for (const x of [-R + .25, R - .25]) beams.push([.35, H, .35, x, H / 2, z]);
  }
  beams.push([.4, H, .4, -4.5, H / 2, -R + .2], [.4, H, .4, 4.5, H / 2, -R + .2]);
  boxes(beams, steel);
  boxes([[R * 2, .1, R * 2, 0, H + 1.6, 0]], std({ color: 0x9096a2, roughness: .8 }));
  const lights = [];
  for (let x = -10; x <= 10; x += 5) for (let z = -12; z <= 12; z += 6) lights.push([1.1, .06, 3.4, x, H + 1.5, z]);
  boxes(lights, glowMat(0xf4f8ff, 2.6));
  // two extractor fans
  const fans = [];
  for (const x of [-7.2, 7.2]) {
    const fan = new THREE.Group(); fan.position.set(x, 5.4, -R + .3); root.add(fan);
    const sky = new THREE.Mesh(new THREE.CircleGeometry(1.7, 48), glowMat(0xdfeeff, 1.5)); fan.add(sky);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.75, .14, 8, 48), steel); rim.position.z = .15; fan.add(rim);
    const blades = new THREE.Group(); blades.position.z = .12; fan.add(blades); fans.push(blades);
    for (let k = 0; k < 7; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.5, 1.55, .04).translate(0, .82, 0), steel); b.rotation.z = k / 7 * Math.PI * 2; b.rotation.y = .5; blades.add(b); }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .2, 24).rotateX(Math.PI / 2), steel); hub.position.z = .2; fan.add(hub);
  }
  // tool chests and tyre stacks by the walls
  boxes([-12, -10.2, 10.2, 12].map((x) => [1.5, 1.2, .8, x, .6, -R + 1]), std({ color: 0xa51d22, metalness: .6, roughness: .35 }));
  const tyre = new THREE.TorusGeometry(.38, .17, 8, 20).rotateX(Math.PI / 2), rubber = std({ color: 0x141416, roughness: .9 });
  for (const [x, z, n] of [[-13.5, -9, 4], [-13.4, -7.9, 3], [13.5, -9, 4], [13.2, -3, 2]]) for (let i = 0; i < n; i++) { const t = new THREE.Mesh(tyre, rubber); t.position.set(x, .18 + i * .34, z); root.add(t); }
  // reflections: a soft room with bright strips overhead, so paint and glass read as polished
  const studio = new THREE.Scene(); studio.background = new THREE.Color(0x5b616c);
  const slab = (w, h, x, y, z, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k * 1.03), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 1, 0); studio.add(m); };
  slab(3, 14, -4, 7, 0, 6); slab(3, 14, 4, 7, 0, 6); slab(14, 2.5, 0, 3, -10, 3); slab(2.5, 10, -10, 3, 3, 2.4); slab(2.5, 10, 10, 3, 3, 2.4); slab(40, 40, 0, -2, 0, .16);
  const env = pmrem.fromScene(studio, .02, .1, 100).texture;
  return { root, env, spin: (t) => fans.forEach((f, i) => (f.rotation.z = t * (i ? -2.2 : 2.6))) };
}
