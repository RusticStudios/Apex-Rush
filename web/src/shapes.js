// Pure geometry for the cars and track props. tools/make_models.mjs exports these to .glb files.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export function coneShape() {
  return mergeGeometries([new THREE.ConeGeometry(.3, .85, 16).translate(0, .04, 0), new THREE.BoxGeometry(.66, .08, .66).translate(0, -.38, 0)]);
}
export function barrelShape() {
  return mergeGeometries([new THREE.CylinderGeometry(.42, .42, 1.05, 18),
    ...[-.34, 0, .34].map((y) => new THREE.TorusGeometry(.43, .035, 6, 22).rotateX(Math.PI / 2).translate(0, y, 0))]);
}
export function starShape() {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, r = i % 2 ? .28 : .65; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  return new THREE.ExtrudeGeometry(s, { depth: .14, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 2 }).translate(0, 0, -.07);
}
