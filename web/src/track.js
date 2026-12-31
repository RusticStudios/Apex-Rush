// Track layouts. Every layout shares the same start straight so the town and grid always fit.
import * as THREE from 'three';

const base = [[0, 120], [0, 0], [0, -120]];
export const TRACKS = {
  coast: { name: 'Castle Coast', pts: [...base, [20, -205], [95, -240], [175, -215], [200, -140], [160, -70], [185, 10], [250, 60], [255, 160], [195, 230], [100, 225], [60, 190], [15, 185]], castle: [268, -150], tunnel: true },
  pines: { name: 'Pine Hills', pts: [...base, [15, -200], [75, -255], [160, -265], [235, -220], [245, -140], [190, -95], [125, -75], [105, -15], [140, 45], [220, 50], [265, 110], [245, 185], [170, 200], [120, 160], [75, 185], [25, 200]], castle: [330, -60], tunnel: true },
  speed: { name: 'Sun Ring', pts: [...base, [25, -215], [110, -265], [215, -245], [275, -165], [285, -40], [285, 80], [265, 185], [185, 245], [80, 245], [20, 195]], castle: [145, -30], tunnel: false },
  ridge: { name: 'Eagle Ridge', pts: [...base, [18,-223],[139,-249],[174,-190],[230,-176],[263,-113],[234,-1],[271,97],[198,247],[162,239],[114,227],[28,191]], castle: [168, 0], tunnel: false },
  dune: { name: 'Dune Sweep', pts: [...base, [13,-203],[122,-239],[176,-224],[217,-214],[272,-150],[295,-27],[211,133],[227,188],[176,228],[95,196],[20,200]], castle: [130, 0], tunnel: false },
  valley: { name: 'Green Valley', pts: [...base, [30,-204],[106,-238],[167,-237],[240,-189],[220,-138],[226,9],[264,118],[227,207],[157,201],[112,242],[17,205]], castle: [120, -30], tunnel: true },
  mesa: { name: 'Red Mesa', pts: [...base, [29,-198],[106,-245],[163,-224],[234,-197],[232,-98],[274,27],[250,120],[212,211],[175,241],[105,229],[23,196]], castle: [130, 10], tunnel: true },
  harbour: { name: 'Harbour Loop', pts: [...base, [11,-199],[129,-238],[178,-251],[255,-156],[298,-107],[235,-15],[296,86],[239,156],[170,192],[131,178],[32,190]], castle: [140, -20], tunnel: false },
  loop: { name: 'Neon Loop', pts: [...base, [9,-209],[125,-258],[177,-259],[214,-225],[308,-91],[249,-8],[292,116],[265,152],[175,195],[127,222],[26,201]], castle: [150, 20], tunnel: false },
  summit: { name: 'Summit Pass', pts: [...base, [26,-197],[93,-240],[152,-266],[205,-206],[264,-80],[290,6],[274,84],[211,214],[145,260],[86,177],[21,182]], castle: [130, -40], tunnel: true },
};
export const HALF = 8.5;
export const N = 900;
export const samples = [];
export let LENGTH = 1, START = 100, PUDDLE_S = 262, TUNNEL = [-999, -999], CASTLE = [268, -150], trackId = '', SIDE = 1;

/** The layout of a track as an SVG path in a 100x100 box, for the level cards. */
/** 'name' or 'name~m' for the mirrored layout. */
const layout = (id) => { const [name, m] = id.split('~'); return { def: TRACKS[name], side: m ? -1 : 1 }; };
export function outline(id) {
  const { def, side } = layout(id);
  const pts = new THREE.CatmullRomCurve3(def.pts.map(([x, z]) => new THREE.Vector3(x * side, 0, z)), true, 'centripetal').getPoints(90);
  const xs = pts.map((p) => p.x), zs = pts.map((p) => p.z), x0 = Math.min(...xs), z0 = Math.min(...zs);
  const w = Math.max(...xs) - x0, h = Math.max(...zs) - z0, k = 90 / Math.max(w, h);
  return 'M' + pts.map((p) => `${(5 + (90 - w * k) / 2 + (p.x - x0) * k).toFixed(1)} ${(5 + (90 - h * k) / 2 + (p.z - z0) * k).toFixed(1)}`).join('L') + 'Z';
}
export function setTrack(id) {
  const { def, side } = layout(id), curve = new THREE.CatmullRomCurve3(def.pts.map(([x, z]) => new THREE.Vector3(x * side, 0, z)), true, 'centripetal');
  trackId = id; LENGTH = curve.getLength(); CASTLE = [def.castle[0] * side, def.castle[1]]; SIDE = side;
  TUNNEL = def.tunnel ? [LENGTH * .60, LENGTH * .60 + 55] : [-999, -999];
  samples.length = 0;
  for (let i = 0; i < N; i++) {
    const u = i / N, p = curve.getPointAt(u), t = curve.getTangentAt(u).setY(0).normalize();
    samples.push({ p, t, r: new THREE.Vector3(-t.z, 0, t.x), s: u * LENGTH, curv: 0 });
  }
  for (let i = 0; i < N; i++) {
    const a = samples[(i - 4 + N) % N].t, b = samples[(i + 4) % N].t;
    samples[i].curv = Math.acos(THREE.MathUtils.clamp(a.dot(b), -1, 1)) / (8 * LENGTH / N);
  }
}
export const wrap = (s) => ((s % LENGTH) + LENGTH) % LENGTH;
export function at(s, lat = 0, out = new THREE.Vector3()) {
  const f = wrap(s) / LENGTH * N, i = Math.floor(f) % N, j = (i + 1) % N, k = f - Math.floor(f);
  const a = samples[i], b = samples[j];
  out.copy(a.p).lerp(b.p, k);
  out.x += (a.r.x + (b.r.x - a.r.x) * k) * lat;
  out.z += (a.r.z + (b.r.z - a.r.z) * k) * lat;
  return out;
}
export const sample = (s) => samples[Math.round(wrap(s) / LENGTH * N) % N];
export function nearest(p, hint = -1) {
  let best = 0, bd = 1e12;
  const from = hint < 0 ? 0 : hint - 30, to = hint < 0 ? N : hint + 31;
  for (let k = from; k < to; k++) {
    const i = (k + N) % N, q = samples[i].p;
    const d = (p.x - q.x) ** 2 + (p.z - q.z) ** 2;
    if (d < bd) { bd = d; best = i; }
  }
  return best;
}
export function distToTrack(x, z) {
  let bd = 1e12;
  for (let i = 0; i < N; i += 3) {
    const q = samples[i].p, d = (x - q.x) ** 2 + (z - q.z) ** 2;
    if (d < bd) bd = d;
  }
  return Math.sqrt(bd);
}
