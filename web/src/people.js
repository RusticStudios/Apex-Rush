// Spectators: properly proportioned figures, instanced, with a cheap far-away version.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { U, lit, rnd } from './common.js';

// vertex colour r says what a part is: 1 shirt, 2 skin, 3 hair, 4 trousers, 5 shoes
function part(g, kind) {
  const n = g.attributes.position.count;
  g.deleteAttribute('uv');
  if (!g.index) g.setIndex([...Array(n).keys()]);
  g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3).fill(kind), 3));
  return g;
}
const Y = new THREE.Vector3(0, 1, 0);
// a tapered limb from a to b
function limb(a, b, r1, r2, seg, kind) {
  const va = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(va), len = d.length();
  const g = new THREE.CylinderGeometry(r2, r1, len, seg, 1, true).translate(0, len / 2, 0);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(Y, d.normalize())).translate(va.x, va.y, va.z);
  return part(g, kind);
}
const ball = (r, x, y, z, w, h, kind, sx = 1, sy = 1, sz = 1) => part(new THREE.SphereGeometry(r, w, h).scale(sx, sy, sz).translate(x, y, z), kind);

// pose 0: hands down, 1: one hand waving, 2: both arms up
function figure(pose, far) {
  const s = far ? 3 : 5, out = [];
  // torso: hips to shoulders, flatter front to back
  const profile = [[0, .9], [.15, .91], [.142, 1.0], [.128, 1.1], [.16, 1.27], [.19, 1.4], [.175, 1.47], [.07, 1.52], [0, 1.53]];
  const torso = new THREE.LatheGeometry((far ? [profile[0], profile[1], profile[5], profile[8]] : profile).map(([r, y]) => new THREE.Vector2(r, y)), far ? 5 : 8).scale(1, 1, .66);
  out.push(part(torso, 1));
  if (!far) out.push(limb([0, 1.5, 0], [0, 1.59, 0], .048, .044, s, 2));
  out.push(ball(.105, 0, 1.68, 0, far ? 5 : 9, far ? 4 : 7, 2, .92, 1.12, .98));
  out.push(part(new THREE.SphereGeometry(.112, far ? 5 : 9, far ? 2 : 4, 0, Math.PI * 2, 0, 1.55).scale(.95, 1.12, 1.02).rotateX(-.28).translate(0, 1.695, -.008), 3));
  if (!far) { out.push(ball(.016, 0, 1.67, .103, 4, 3, 2, 1, 1.3, 1)); for (const x of [-.035, .035]) out.push(ball(.011, x, 1.70, .096, 4, 3, 3)); }
  for (const x of [-1, 1]) {
    out.push(limb([x * .082, .95, 0], [x * .098, .5, .012], .08, .056, s, 4), limb([x * .098, .5, .012], [x * .108, .08, 0], .056, .038, s, 4));
    out.push(far ? ball(.06, x * .11, .045, .035, 3, 2, 5, .9, .6, 1.7) : ball(.058, x * .11, .045, .04, 5, 4, 5, .9, .7, 1.85));
    const raised = pose === 2 || (pose === 1 && x > 0);
    const shoulder = [x * .19, 1.43, 0], elbow = raised ? [x * .36, 1.57, .03] : [x * .245, 1.15, -.01], hand = raised ? [x * .33, 1.87, .07] : [x * .25, .88, .05];
    out.push(limb(shoulder, elbow, .055, .042, s, 1), limb(elbow, hand, .038, .027, s, 2));
    if (!far) out.push(ball(.035, ...hand, 4, 3, 2, .8, 1.25, .6), ball(.056, ...shoulder, 5, 4, 1));
  }
  return mergeGeometries(out);
}

let geos, material;
function makeMaterial() {
  return lit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .82 }), 'people2', (s) => {
    s.uniforms.time = U.time;
    s.vertexShader = 'uniform float time;\n' + s.vertexShader
      .replace('#include <color_vertex>', `
        float id = float(gl_InstanceID) + floor(instanceMatrix[3].x * 7.0);
        vColor = vec4(1.0);
        if (color.r < 1.5) vColor.rgb = instanceColor;
        else if (color.r < 2.5) vColor.rgb = mix(vec3(.16,.075,.038), vec3(.72,.44,.29), fract(id*.371));
        else if (color.r < 3.5) vColor.rgb = mix(vec3(.012,.009,.007), vec3(.19,.09,.03), step(.72, fract(id*.53)));
        else if (color.r < 4.5) vColor.rgb = fract(id*.73) < .5 ? vec3(.028,.05,.11) : (fract(id*.29) < .5 ? vec3(.035,.035,.04) : vec3(.22,.17,.1));
        else vColor.rgb = vec3(.02);`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        float ph = float(gl_InstanceID)*2.39, up = smoothstep(.9, 1.9, position.y);
        transformed.x += sin(time*(1.6+fract(ph))+ph)*.035*up;
        transformed.y += max(0.0, sin(time*(3.5+fract(ph)*3.0)+ph))*.035;`);
  });
}

/** spots: [x, y, z, facing]. Returns the groups so detail can follow the camera. */
export function makeCrowd(scene, spots) {
  geos ||= [0, 1, 2].map((p) => [figure(p, false), figure(p, true)]);
  material = makeMaterial();
  const sectors = new Map();
  for (const sp of spots) {
    const pose = rnd() < .55 ? 0 : rnd() < .6 ? 1 : 2, k = `${Math.floor(sp[0] / 55)},${Math.floor(sp[2] / 55)},${pose}`;
    if (!sectors.has(k)) sectors.set(k, { pose, list: [] });
    sectors.get(k).list.push(sp);
  }
  const o = new THREE.Object3D(), c = new THREE.Color(), groups = [];
  for (const { pose, list } of sectors.values()) {
    const tints = list.map(() => [rnd(), rnd(.12, .62), rnd(.16, .7)]);
    const sizes = list.map(() => rnd(.9, 1.07));
    const meshes = [0, 1].map((lod) => {
      // each crowd owns its copy, so disposing the world never breaks the shared shapes
      const m = new THREE.InstancedMesh(geos[pose][lod].clone(), material, list.length);
      list.forEach(([x, y, z, ry], i) => { o.position.set(x, y, z); o.rotation.y = ry + (sizes[i] - .985) * 4; o.scale.setScalar(sizes[i]); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.setHSL(...tints[i])); });
      m.computeBoundingSphere(); m.receiveShadow = true; m.castShadow = lod === 0; scene.add(m);
      return m;
    });
    groups.push({ near: meshes[0], far: meshes[1], center: meshes[0].boundingSphere.center.clone() });
  }
  return groups;
}
/** Full detail only close to the camera; nothing at all far away. */
export function crowdDetail(groups, cam, nearDist, farDist) {
  for (const g of groups) {
    const d = Math.hypot(g.center.x - cam.x, g.center.z - cam.z);
    g.near.visible = d < nearDist;
    g.far.visible = d >= nearDist && d < farDist;
  }
}
