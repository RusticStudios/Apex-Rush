// Exports the game's 3D models to app/src/main/assets/www/models/*.glb
import { writeFileSync } from 'node:fs';
import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { coneShape, barrelShape, starShape } from '../web/src/shapes.js';
globalThis.FileReader = class { readAsArrayBuffer(b) { b.arrayBuffer().then((r) => { this.result = r; this.onloadend(); }); } };
const save = async (name, parts) => {
  const root = new THREE.Group();
  for (const [n, g] of Object.entries(parts)) { if (!g.attributes.normal) g.computeVertexNormals(); g.deleteAttribute('uv'); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial()); m.name = n; root.add(m); }
  const buf = await new GLTFExporter().parseAsync(root, { binary: true });
  writeFileSync(`app/src/main/assets/www/models/${name}.glb`, Buffer.from(buf));
  console.log(name, buf.byteLength);
};
await save('props', { cone: coneShape(), barrel: barrelShape(), star: starShape() });
