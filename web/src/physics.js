// Vehicle dynamics (bicycle model with tyre slip), rigid-body collisions and loose props.
import { samples, sample, nearest, wrap, HALF, LENGTH } from './track.js';

const G = 9.81, MASS = 1350, INERTIA = 2100, AXLE = 1.38;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const angDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

export function createState() {
  return {
    x: 0, z: 0, vx: 0, vz: 0, yaw: 0, yawRate: 0, px: 0, pz: 0, pyaw: 0, speed: 0, fwd: 0, slip: 0, rpm: 0, gear: 1,
    steer: 0, throttle: 0, brake: 0, handbrake: false, boosting: false, nitro: .6, damage: 0, wrecked: 0, safe: 0,
    power: 400000, grip: 2.1, nitroForce: 9000, idx: 0, s: 0, prevS: 0, lat: 0, progress: 0, lap: 0, finished: 0, stuck: 0,
  };
}
export function placeState(c, x, z, yaw) {
  Object.assign(c, { x, z, px: x, pz: z, yaw, pyaw: yaw, vx: 0, vz: 0, yawRate: 0, speed: 0, fwd: 0, slip: 0, steer: 0 });
  c.idx = nearest({ x, z }); locate(c); c.prevS = c.s;
}

// forward = (sin yaw, cos yaw), left = (cos yaw, -sin yaw)
export function stepVehicle(c, dt) {
  c.px = c.x; c.pz = c.z; c.pyaw = c.yaw;
  const fx = Math.sin(c.yaw), fz = Math.cos(c.yaw), lx = fz, lz = -fx;
  let u = c.vx * fx + c.vz * fz, v = c.vx * lx + c.vz * lz, r = c.yawRate;
  const speed = Math.hypot(u, v), wreck = c.wrecked > 0;
  const delta = c.steer * .55 / (1 + Math.abs(u) / 20);                 // less lock at speed
  const load = MASS * G + 3.2 * u * u;                                    // weight + downforce
  const hurt = 1 - c.damage * .0022;

  // longitudinal: engine power limit, brakes, drag, rolling resistance
  let drive = 0;
  if (!wreck) drive = c.throttle * Math.min(13500, c.power / Math.max(Math.abs(u), 8)) * hurt + (c.boosting ? c.nitroForce : 0);
  const brake = (wreck ? .5 : c.brake) * 24000 * (u > .5 ? 1 : 0);
  const resist = .85 * u * Math.abs(u) + 240 * Math.sign(u) * Math.min(1, Math.abs(u));
  const ax = (drive - brake - resist) / MASS;

  // lateral tyre forces from slip angle (simplified Pacejka), limited by the friction circle
  const low = clamp(speed / 6, 0, 1), du = Math.max(Math.abs(u), 4);
  const tyre = (alpha) => Math.sin(1.35 * Math.atan(9 * alpha));
  const af = Math.atan((v + r * AXLE) / du) - delta * Math.sign(u || 1);
  const ar = Math.atan((v - r * AXLE) / du);
  const used = clamp(Math.abs(drive - brake) / (c.grip * load), 0, .6);
  const Ff = -c.grip * (load / 2) * tyre(af);
  const Fr = -c.grip * (c.handbrake ? .42 : 1.08) * (load / 2) * tyre(ar) * Math.sqrt(1 - used * used * .5);

  const ay = (Fr + Ff * Math.cos(delta)) / MASS;
  let rd = (AXLE * Ff * Math.cos(delta) - AXLE * Fr) / INERTIA;
  u += (ax + v * r) * dt;
  v += (ay - u * r) * dt;
  r += rd * dt;
  r *= Math.exp(-(c.handbrake ? .5 : 1.6) * dt);                         // stability control
  if (low < 1) { const kin = u * Math.tan(delta) / (2 * AXLE); r = r * low + kin * (1 - low); v *= Math.exp(-(1 - low) * 12 * dt); }
  if (wreck) { u *= Math.exp(-1.2 * dt); v *= Math.exp(-1.2 * dt); }
  if (u < 0 && c.brake) u = 0;

  c.yawRate = r; c.yaw += r * dt;
  c.vx = fx * u + lx * v; c.vz = fz * u + lz * v;
  c.x += c.vx * dt; c.z += c.vz * dt;
  c.fwd = u; c.speed = Math.hypot(c.vx, c.vz);
  c.slip = speed > 8 ? clamp(Math.abs(Math.atan2(v, Math.abs(u))) * 3.2, 0, 1) : 0;
  // gearbox, only for sound and the HUD
  const tops = [16, 28, 40, 52, 64, 100];
  c.gear = tops.findIndex((t) => Math.abs(u) < t) + 1 || 6;
  const lo = c.gear > 1 ? tops[c.gear - 2] : 0;
  c.rpm = c.throttle || c.boosting ? .2 + .8 * clamp((Math.abs(u) - lo) / (tops[c.gear - 1] - lo), 0, 1) : .2 + Math.abs(u) / 120;
}

export function locate(c) {
  c.idx = nearest(c, c.idx);
  const q = samples[c.idx], dx = c.x - q.p.x, dz = c.z - q.p.z;
  c.lat = dx * q.r.x + dz * q.r.z;
  c.s = wrap(q.s + dx * q.t.x + dz * q.t.z);
}
export function updateProgress(c) {
  let ds = c.s - c.prevS; if (ds > LENGTH / 2) ds -= LENGTH; if (ds < -LENGTH / 2) ds += LENGTH;
  c.prevS = c.s; c.progress += ds;
}

const OFFS = [1.15, -1.15], RAD = 1.06;
const circle = (c, o) => ({ x: c.x + Math.sin(c.yaw) * o, z: c.z + Math.cos(c.yaw) * o });
// apply impulse (jx,jz) at offset (rx,rz) from the car centre
function impulse(c, rx, rz, jx, jz) {
  c.vx += jx / MASS; c.vz += jz / MASS;
  c.yawRate = clamp(c.yawRate + (rz * jx - rx * jz) / INERTIA * .55, -4.5, 4.5);
}
const pointVel = (c, rx, rz) => ({ x: c.vx + c.yawRate * rz, z: c.vz - c.yawRate * rx });

export function collideWalls(c, onHit) {
  for (const o of OFFS) {
    const p = circle(c, o), q = samples[nearest(p, c.idx)];
    const lat = (p.x - q.p.x) * q.r.x + (p.z - q.p.z) * q.r.z, lim = HALF + .45 - RAD;
    if (Math.abs(lat) <= lim) continue;
    const side = Math.sign(lat), nx = -q.r.x * side, nz = -q.r.z * side, pen = Math.abs(lat) - lim;
    c.x += nx * pen; c.z += nz * pen;
    const rx = p.x - c.x - nx * RAD, rz = p.z - c.z - nz * RAD, pv = pointVel(c, rx, rz), vn = pv.x * nx + pv.z * nz;
    if (vn >= 0) continue;
    const rn = rz * nx - rx * nz, j = -(1.25) * vn / (1 / MASS + rn * rn / INERTIA);
    const tx = -nz, tz = nx, vt = pv.x * tx + pv.z * tz, jt = clamp(-vt * MASS * .25, -j * .22, j * .22);
    impulse(c, rx, rz, nx * j + tx * jt, nz * j + tz * jt);
    // bumper assist: nudge the nose back along the road
    const th = Math.atan2(q.t.x, q.t.z), d = angDiff(th, c.yaw);
    if (Math.abs(d) < 1.6) c.yaw += d * .06;
    onHit(c, -vn, p.x - nx * RAD, p.z - nz * RAD, nx, nz);
  }
}

export function collideCars(cars, onHit) {
  for (let i = 0; i < cars.length; i++) for (let k = i + 1; k < cars.length; k++) {
    const a = cars[i], b = cars[k];
    if ((a.x - b.x) ** 2 + (a.z - b.z) ** 2 > 22) continue;
    for (const oa of OFFS) for (const ob of OFFS) {
      const pa = circle(a, oa), pb = circle(b, ob), dx = pb.x - pa.x, dz = pb.z - pa.z, d = Math.hypot(dx, dz);
      if (d >= RAD * 2 || d < .001) continue;
      const nx = dx / d, nz = dz / d, pen = (RAD * 2 - d) / 2;
      a.x -= nx * pen; a.z -= nz * pen; b.x += nx * pen; b.z += nz * pen;
      const cx = (pa.x + pb.x) / 2, cz = (pa.z + pb.z) / 2, rax = cx - a.x, raz = cz - a.z, rbx = cx - b.x, rbz = cz - b.z;
      const va = pointVel(a, rax, raz), vb = pointVel(b, rbx, rbz), vn = (vb.x - va.x) * nx + (vb.z - va.z) * nz;
      if (vn >= 0) continue;
      const ra = raz * nx - rax * nz, rb = rbz * nx - rbx * nz;
      const j = -1.3 * vn / (2 / MASS + (ra * ra + rb * rb) / INERTIA);
      impulse(a, rax, raz, -nx * j, -nz * j); impulse(b, rbx, rbz, nx * j, nz * j);
      onHit(a, -vn, cx, cz, -nx, -nz, b);
    }
  }
}

/* loose cones and barrels */
export function createProp(kind, x, z) {
  return { kind, x, z, y: kind ? .53 : .42, rest: kind ? .53 : .42, vx: 0, vy: 0, vz: 0, rx: 0, rz: 0, wx: 0, wz: 0, mass: kind ? 45 : 6, r: kind ? .45 : .34, hit: false };
}
export function stepProps(props, cars, dt, onHit) {
  for (const p of props) {
    for (const c of cars) {
      if ((c.x - p.x) ** 2 + (c.z - p.z) ** 2 > 14) continue;
      for (const o of OFFS) {
        const q = circle(c, o), dx = p.x - q.x, dz = p.z - q.z, d = Math.hypot(dx, dz), min = RAD + p.r;
        if (d >= min || d < .001 || p.y > 1.6) continue;
        const nx = dx / d, nz = dz / d, vn = (c.vx - p.vx) * nx + (c.vz - p.vz) * nz;
        p.x += nx * (min - d); p.z += nz * (min - d);
        if (vn <= 0) continue;
        const j = 1.4 * vn * (p.mass * MASS) / (p.mass + MASS);
        p.vx += nx * j / p.mass; p.vz += nz * j / p.mass; p.vy = Math.min(9, vn * .28);
        p.wx = (Math.random() - .5) * vn * .7 + nz * vn * .25; p.wz = (Math.random() - .5) * vn * .7 - nx * vn * .25;
        c.vx -= nx * j / MASS; c.vz -= nz * j / MASS; p.hit = true;
        onHit(c, vn * (p.kind ? .5 : .2), p.x, p.z, nx, nz);
      }
    }
    if (!p.hit) continue;
    p.vy -= G * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.rx += p.wx * dt; p.rz += p.wz * dt;
    if (p.y < p.r) {
      p.y = p.r; p.vy = Math.abs(p.vy) > 1.5 ? -p.vy * .42 : 0;
      const f = Math.exp(-2.4 * dt); p.vx *= f; p.vz *= f; p.wx *= f; p.wz *= f;
    }
  }
}

/* driver AI: pure-pursuit steering with braking-distance speed planning */
export function drive(c, lane, aLat, vCap) {
  const look = 9 + c.speed * .38, q = sample(c.s + look);
  const tx = q.p.x + q.r.x * lane, tz = q.p.z + q.r.z * lane;
  const err = angDiff(Math.atan2(tx - c.x, tz - c.z), c.yaw);
  const delta = Math.atan2(2 * 2 * AXLE * Math.sin(err), look);
  c.steer = clamp(delta / (.55 / (1 + Math.abs(c.fwd) / 20)), -1, 1);
  let vmax = vCap;
  for (let d = 0; d < 110; d += 9) vmax = Math.min(vmax, Math.sqrt(aLat / Math.max(sample(c.s + d).curv, 1e-4) + 26 * d));
  c.throttle = c.speed < vmax ? 1 : 0;
  c.brake = c.speed > vmax + 2 ? clamp((c.speed - vmax) / 8, 0, 1) : 0;
}
