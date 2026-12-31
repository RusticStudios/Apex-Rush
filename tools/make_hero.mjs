// Optimises Khronos "Car Concept" (CC-BY 4.0) for phones: drops hidden parts and logo textures, reduces triangles.
// Run by hand only: needs the CarConcept .glb and the @gltf-transform packages. Writes the slimmed hero.glb and hero_lo.glb.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { weld, simplify, prune, dedup } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
for (const [out, ratio, error] of [['hero.glb', .34, .0012], ['hero_lo.glb', .09, .006]]) {
  const doc = await io.read('/home/claude/assets_dl/CarConcept_glTF-Binary_CarConcept.glb');
  const root = doc.getRoot();
  const keepInside = /Seats|DashMid|DashSides|SteeringWheel0[12]|InteriorFloor$|InteriorMid|RearPanels/;
  for (const n of root.listNodes()) {
    const name = n.getName();
    if ((/^Interior/.test(name) && !keepInside.test(name)) || /Wipers|Engine|License|BrakePad|Emblem|HoodInterior|HoodUnder|Axles/.test(name)) n.dispose();
  }
  for (const m of root.listMaterials()) {
    m.setBaseColorTexture(null).setNormalTexture(null).setMetallicRoughnessTexture(null).setOcclusionTexture(null).setEmissiveTexture(null);
    for (const e of m.listExtensions()) m.setExtension(e.extensionName, null);
  }
  for (const e of root.listExtensionsUsed()) e.dispose();
  for (const mesh of root.listMeshes()) for (const p of mesh.listPrimitives()) for (const s of p.listSemantics()) if (s !== 'POSITION' && s !== 'NORMAL') p.setAttribute(s, null);
  await doc.transform(dedup(), weld(), simplify({ simplifier: MeshoptSimplifier, ratio, error, lockBorder: false }), prune());
  await io.write(out, doc);
  let t = 0; for (const m of root.listMeshes()) for (const p of m.listPrimitives()) t += p.getIndices().getCount() / 3;
  console.log(out, t | 0, 'tris');
}
