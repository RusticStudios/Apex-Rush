import * as THREE from 'three';
import { U, SUN, THEMES, initCSM, setSunTheme, disposeTree, lit, rnd } from './common.js';
import { loadAssets, models } from './assets.js';
import { setTrack, trackId, samples, at, sample, wrap, LENGTH, HALF, START, PUDDLE_S } from './track.js';
import { makeCar, dentCar, carLod, disposeCar } from './car.js';
import { CARS } from './designs.js';
import { crowdDetail } from './people.js';
import { makeSky, makeRoad, makeTown, makePeople, makeTrees, makeScenery } from './world.js';
import { Puddle, Smoke, Spray, Post, Rain } from './fx.js';
import { Sparks, Fire, Debris, Glitter } from './particles.js';
import { createState, placeState, stepVehicle, locate, updateProgress, collideWalls, collideCars, createProp, stepProps, drive, angDiff } from './physics.js';
import { initAudio, suspendAudio, resumeAudio, engine, beep, go, coinSound, crashSound, bumpSound, splash, jingle, finalLap, setMusic, setVolumes, volume } from './audio.js';
import { native } from './native.js';
import { save, persist } from './save.js';
import { LEVELS, PAINTS } from './levels.js';
import { STORY, CHAPTERS, goalText } from './story.js';
import * as ui from './ui.js';
import { makeHangar, HANGAR_AT } from './hangar.js';

const clamp = THREE.MathUtils.clamp, lerp = THREE.MathUtils.lerp;
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const mobile = matchMedia('(pointer:coarse)').matches;
const params = new URLSearchParams(location.hash.slice(1));
const FIXED = 1 / 120;
const NAMES = ['YOU', 'Bolt', 'Skye', 'Pearl', 'Blaze', 'Moss'];
const BOT_COLORS = [0xe8a400, 0x0a5fc4, 0xe4e8ee, 0x101216, 0x0d8a58];

let renderer, scene, camera, csm, pmrem, skyScene, sky, envRT, hemi, cubeRT, cube, post, smoke, spray, sparks, fire, debris, glitter;
let themeNow = 'day', world = null, puddle = null, balloons = [], leaves = [], people = null, worldKey = '';
let L = LEVELS[0], rain, outT = 0, outcome = null, starsGot = 0, driftSum = 0;
let cars = [], player, props = [], propMeshes = [], coins = [], coinMesh;
let state = 'loading', level = 0, clock = 0, raceTime = 0, count = 0, shown = 0, doneT = 0, lapStart = 0, bestLap = 0;
let hangar = null, inGarage = false, pv = null;
let camMode = 0, camH = 0, snapCam = true, shake = 0, flashAmt = 0, slowmo = 0, baseFov = 55, peakDamage = 0, collected = 0;
export const getState = () => state;

/* ---------- renderer and permanent objects ---------- */
function setup() {
  renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', stencil: false });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  document.getElementById('view').appendChild(renderer.domElement);
  renderer.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); location.reload(); });
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x93b6e0, .0016);
  camera = new THREE.PerspectiveCamera(55, 1, .3, 2200);
  csm = initCSM(scene, camera, 1024);
  sky = makeSky(); scene.add(sky);
  pmrem = new THREE.PMREMGenerator(renderer);
  skyScene = new THREE.Scene();
  hemi = new THREE.HemisphereLight(0xf1ecea, 0x94805c, 1); scene.add(hemi);
  cubeRT = new THREE.WebGLCubeRenderTarget(mobile ? 128 : 256, { type: THREE.HalfFloatType });
  cube = new THREE.CubeCamera(.5, 320, cubeRT); scene.add(cube);
  post = new Post(renderer);
  smoke = new Smoke(scene, 200); spray = new Spray(scene, 300);
  sparks = new Sparks(scene); fire = new Fire(scene); glitter = new Glitter(scene, U.time);
  rain = new Rain(scene);
  debris = new Debris(scene, lit(new THREE.MeshStandardMaterial({ metalness: .5, roughness: .4 })));
}

/* ---------- level loading ---------- */
function buildWorld(trackName, themeName) {
  const key = trackName + themeName;
  if (key === worldKey) return false;
  worldKey = key;
  const theme = THEMES[themeName]; themeNow = themeName;
  if (world) { scene.remove(world); disposeTree(world); puddle.dispose(); }
  setTrack(trackName);
  setSunTheme(theme);
  scene.fog.color.set(theme.fog); scene.fog.density = theme.haze || .0016;
  U.wet.value = theme.wet || 0; rain.mesh.visible = !!theme.rain;
  hemi.intensity = theme.hemi; hemi.color.set(theme.night ? 0x5a70b8 : 0xbcd4f4); hemi.groundColor.set(theme.night ? 0x1a1c28 : 0x9a6440);
  scene.environmentIntensity = theme.env;
  // environment light from this sky
  skyScene.add(sky); envRT?.dispose(); envRT = pmrem.fromScene(skyScene, 0, .1, 100); scene.add(sky);
  scene.environment = envRT.texture;
  world = new THREE.Group(); scene.add(world);
  makeRoad(world, theme); makeTown(world, theme);
  people = makePeople(world);
  leaves = makeTrees(world, theme);
  balloons = makeScenery();
  const t = sample(PUDDLE_S).t;
  puddle = new Puddle(renderer, scene, at(PUDDLE_S, -2.2), Math.atan2(t.x, t.z), 11, 30);
  post.final.uniforms.exposure.value = theme.exposure;
  post.rayBase = theme.rays;
  makeProps(); makeCoins();
  applyTier(tier);
  return true;
}

function makeProps() {
  for (const m of propMeshes) { scene.remove(m); m.geometry.dispose(); }
  props = [];
  let last = -200;
  for (let i = 0; i < samples.length; i += 4) {
    const q = samples[i];
    if (q.curv < .012 || q.s - last < 110 || q.s < START + 120) continue;
    last = q.s;
    const a = sample(q.s - 6).t, b = sample(q.s + 6).t, out = Math.sign(a.x * b.z - a.z * b.x) > 0 ? -1 : 1;
    for (let k = 0; k < 5; k++) { const p = at(q.s - 18 + k * 4, out * (HALF - 1.4)); props.push(createProp(0, p.x, p.z)); }
    for (let k = 0; k < 2; k++) { const p = at(q.s + 14 + k * 2, -out * (HALF - 1.2)); props.push(createProp(1, p.x, p.z)); }
  }
  const mats = [new THREE.MeshStandardMaterial({ color: 0xff6a13, roughness: .5 }), new THREE.MeshStandardMaterial({ color: 0x2455c9, metalness: .5, roughness: .4 })];
  propMeshes = ['cone', 'barrel'].map((n, kind) => {
    const list = props.filter((p) => p.kind === kind);
    const m = new THREE.InstancedMesh(models[n].clone(), mats[kind].userData.done || lit(mats[kind]), Math.max(1, list.length));
    m.count = list.length; m.castShadow = true; m.frustumCulled = false; m.userData.list = list; scene.add(m);
    return m;
  });
  syncProps();
}
const po = new THREE.Object3D();
function syncProps() {
  for (const m of propMeshes) {
    m.userData.list.forEach((p, i) => { po.position.set(p.x, p.y, p.z); po.rotation.set(p.rx, 0, p.rz); po.updateMatrix(); m.setMatrixAt(i, po.matrix); });
    m.instanceMatrix.needsUpdate = true;
  }
}
function makeCoins() {
  if (coinMesh) scene.remove(coinMesh);
  coins = [];
  for (let s = START + 90, i = 0; s < LENGTH + START - 40; s += 95, i++) for (let k = 0; k < 3; k++) {
    const p = at(s + k * 5, [-3.5, 0, 3.5][i % 3]); coins.push({ x: p.x, z: p.z, off: 0 });
  }
  coinMesh = new THREE.InstancedMesh(models.star, coinMesh?.material || new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.1, .25) }), coins.length);
  coinMesh.frustumCulled = false; coinMesh.layers.set(2); scene.add(coinMesh);
}

function makeRacers(bots) {
  for (const c of cars) { scene.remove(c.mesh); disposeCar(c.mesh); }
  const mine = PAINTS[pv?.color ?? save.color][1], myCar = pv?.car ?? save.car;
  const botColors = [...BOT_COLORS, 0x5a10e0, 0xb8070d].filter((c) => c !== mine);
  cars = [];
  const others = CARS.map((_, i) => i).filter((i) => i !== myCar);
  const rival = state !== 'menu' && L.type === 'duel' ? CHAPTERS[L.chapter].rival : null;
  for (let i = 0; i <= bots; i++) {
    const color = i ? rival?.color ?? botColors[i - 1] : mine;
    const design = i ? rival?.car ?? others[((L.index ?? level) * 2 + i * 3) % others.length] : myCar;
    const name = i ? rival?.name ?? NAMES[i] : NAMES[0];
    const mesh = makeCar(color, cubeRT.texture, i ? name.toUpperCase() : 'APEX 07', design);
    scene.add(mesh);
    cars.push(Object.assign(createState(), { i, mesh, name, color, smokeT: 0, spin: 0, hitT: 0 }));
  }
  player = cars[0];
  const lvl = save.up.engine + save.up.grip + save.up.nitro;
  const glow = player.mesh.userData.glow; glow.visible = lvl > 0; glow.material.uniforms.amt.value = lvl * .09;
  if (!envOk) setCarEnv();
}

function gridUp() {
  const slots = [[-12, 3], [-5, -3], [-1, 3], [-9, -5.4], [-17, -2.5], [-20, 4.6]];
  cars.forEach((c, i) => {
    const [ds, lat] = slots[i], s = wrap(START + ds), p = at(s, lat), t = sample(s).t;
    placeState(c, p.x, p.z, Math.atan2(t.x, t.z));
    Object.assign(c, { driftRun: 0, progress: ds, lap: 0, finished: 0, damage: 0, wrecked: 0, safe: 0, nitro: .6, lane: lat, throttle: 0, brake: 0, stuck: 0, boosting: false, out: 0 });
    c.mesh.visible = true;
  });
  const d = CARS[save.car];
  player.power = (380000 + 45000 * save.up.engine) * d.power;
  player.grip = (2.15 + .17 * save.up.grip) * d.grip * (U.wet.value ? .87 : 1);
  for (const c of cars) if (c !== player) c.grip = 2.1 * (U.wet.value ? .87 : 1);
  starsGot = driftSum = 0; outT = L.interval || 0; outcome = null;
  player.nitroForce = 8500 + 1700 * save.up.nitro;
  for (const p of props) if (p.hit) { p.hit = false; }
  makeProps();
  for (const c of coins) c.off = 0;
  sparks.clear(); fire.clear(); debris.clear(); glitter.clear(); smoke.list.length = 0;
  raceTime = lapStart = bestLap = 0; flashAmt = slowmo = shake = 0; peakDamage = 0; collected = 0; snapCam = true;
  cars.forEach((c) => place(c, 1, 0));
}

export const startRace = (index) => { level = index; return launch(LEVELS[index]); };
export const startStory = (index) => launch({ ...STORY[index] });
async function launch(next) {
  L = next; pv = null; garageView(false);
  state = 'loading';
  ui.loading(true, `${L.name} · ${L.sub}`);
  initAudio(); setMusic(raceSong(L));
  await new Promise((r) => setTimeout(r, 60));
  buildWorld(L.track, L.theme);
  makeRacers(L.bots);
  gridUp();
  if (L.type === 'time') L.timeGoal = Math.round((idealTime(L.laps)) * L.timeSlack);
  if (L.type === 'coins') L.starGoal = Math.round(coins.length * L.laps * L.starShare / 3) * 3;
  ui.loading(false); ui.show('hud');
  initAudio();
  state = 'count'; count = 3.6; shown = 0; camMode = 0;
}
const raceSong = (L) => (save.settings.track !== 'auto' ? save.settings.track : { day: 'turbo', sunset: 'sunset', night: 'neon', fog: 'sunset', rain: 'neon', desert: 'drift' }[L.theme]);
function previewMusic(id) { setMusic(id === 'auto' ? 'menu' : id); }
function resultMusic(won) { setMusic(null); jingle(won); setTimeout(() => { if (state === 'results') setMusic('menu'); }, 2600); }
export function goHome() {
  pv = null;
  if (player) engine(player, false);
  setMusic('menu');
  state = 'menu';
  if (!cars.length) return;
  L = LEVELS[0];
  makeRacers(2); gridUp(); ui.show('home'); refreshEnv();
}
export function refreshPaint(preview = null) { pv = preview; L = LEVELS[0]; makeRacers(2); gridUp(); if (inGarage) garageLight(); }
/** Moves the menu between the race track and the garage. */
function garageView(on) {
  if (on === inGarage) return;
  inGarage = on;
  if (on) {
    if (!hangar) { hangar = makeHangar(pmrem); scene.add(hangar.root); }
    garageLight();
  } else {
    scene.environment = envRT.texture; scene.environmentIntensity = THEMES[themeNow].env; hemi.intensity = THEMES[themeNow].hemi;
    setCarEnv();
  }
  hangar.root.visible = on; snapCam = true;
}
function garageLight() {
  scene.environment = hangar.env; scene.environmentIntensity = .75; hemi.intensity = .45;
  for (const c of cars) for (const k of ['paint', 'second', 'glass', 'chrome']) { const m = c.mesh.userData[k]; if (m.envMap !== hangar.env) { m.envMap = hangar.env; m.needsUpdate = true; } }
}
export function setPaused(p) {
  if (!p && state !== 'menu' && state !== 'results') setMusic(raceSong(L));
  if (p && (state === 'race' || state === 'count')) { paused = true; engine(player, false); } else if (!p) { paused = false; last = performance.now(); }
}
export const restart = () => (L.story ? startStory(L.index) : startRace(level));
export const nextLevel = () => (L.story ? ui.briefing(Math.min(L.index + 1, STORY.length - 1)) : startRace(Math.min(level + 1, LEVELS.length - 1)));
export function cycleCam() { camMode = (camMode + 1) % 4; snapCam = true; ui.flash(['Chase', 'Low chase', 'Hood', 'Cinematic'][camMode] + ' camera'); }

/* ---------- crashes ---------- */
function onHit(c, power, x, z, nx, nz, other) {
  if (state !== 'race' && state !== 'done') return;
  const mine = c === player || other === player;
  if (c.speed > 14 && !other && Math.random() < .4) sparks.burst(x, .4, z, nx, nz, 2, 6, c.vx, c.vz);
  if (power < 3 || clock - c.hitT < .2) return;
  c.hitT = clock;
  sparks.burst(x, .55, z, nx, nz, Math.min(70, power * 4 | 0), 9, c.vx, c.vz);
  if (mine) { crashSound(Math.min(1, power / 20)); shake = Math.max(shake, Math.min(.5, power / 40)); if (save.settings.vibration) native.vibrate(Math.min(180, power * 9 | 0)); }
  // bodywork crumples on any solid knock, damage setting or not
  if (power > 4.5) for (const car of [c, other]) if (car && car.safe <= 0 && clock - (car.dentT || 0) > .25) { car.dentT = clock; dentCar(car.mesh, x, z, Math.min(1, (power - 4) / 15)); }
  if (power < 9) return;
  for (const car of [c, other]) {
    if (!car || car.safe > 0 || car.wrecked > 0 || (car === player && !save.settings.damage && L.type !== 'clean')) continue;
    car.damage = Math.min(100, car.damage + (power - 8) * (car === player ? 1.2 : .55));
    debris.burst(x, z, new THREE.Color(car.color), Math.min(14, power | 0), car.vx, car.vz);
    if (car === player) peakDamage = Math.max(peakDamage, car.damage);
    if (car.damage >= 100) wreck(car);
  }
  if (power > 15) {
    fire.explode(x, z, c.vx, c.vz);
    if (mine) { flashAmt = .3; slowmo = .5; }
  }
}
function wreck(c) {
  c.wrecked = 2.8; c.damage = 100;
  if (c === player) save.stats.wrecks++;
  for (const o of [[1.6, .5], [-1.4, -.6]]) dentCar(c.mesh, c.x + Math.sin(c.yaw) * o[0] + o[1], c.z + Math.cos(c.yaw) * o[0], .9);
  fire.explode(c.x, c.z, c.vx, c.vz); debris.burst(c.x, c.z, new THREE.Color(c.color), 30, c.vx, c.vz);
  c.vx += rnd(-6, 6); c.vz += rnd(-6, 6); c.yawRate = rnd(-4, 4);
  if (c === player) { flashAmt = .4; slowmo = .9; shake = .55; crashSound(1); ui.flash('WRECKED', 1.5); if (save.settings.vibration) native.vibrate(350); }
}
function recover(c, damage) {
  const p = at(c.s, clamp(c.lat, -3, 3)), t = sample(c.s).t;
  placeState(c, p.x, p.z, Math.atan2(t.x, t.z));
  c.damage = damage; c.wrecked = 0; c.safe = 2.5; c.stuck = 0; c.lane = c.lat; c.prevS = c.s;
}

/* ---------- controls ---------- */
const keys = {};
const map = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowDown: 'brake', KeyS: 'brake', Space: 'drift', ShiftLeft: 'nitro', KeyN: 'nitro' };
addEventListener('keydown', (e) => { if (map[e.code]) { keys[map[e.code]] = true; e.preventDefault(); } if (e.code === 'KeyC') cycleCam(); });
addEventListener('keyup', (e) => { if (map[e.code]) keys[map[e.code]] = false; });
let tilt = 0, testing = false;
addEventListener('devicemotion', (e) => {
  const g = e.accelerationIncludingGravity; if (!g || g.y == null) return;
  const angle = screen.orientation?.angle ?? 90;
  tilt = clamp((angle === 270 ? g.y : -g.y) / 4, -1, 1);
});
const held = (k) => ui.input[k] || keys[k];

function playerInput(dt) {
  const racing = state === 'race', auto = player.finished > 0 || params.has('auto') || testing, S = save.settings;
  if (auto) {
    let lane = 0;
    if (testing && L.type === 'coins') { let best = 80; for (const c of coins) { const d = Math.hypot(c.x - player.x, c.z - player.z), ahead = (c.x - player.x) * Math.sin(player.yaw) + (c.z - player.z) * Math.cos(player.yaw); if (c.off <= 0 && ahead > 2 && d < best) { best = d; const q = sample(player.s + d); lane = (c.x - q.p.x) * q.r.x + (c.z - q.p.z) * q.r.z; } } }
    drive(player, lane, 17, state === 'done' ? 28 : 66);
    player.handbrake = testing && L.type === 'drift' && player.speed > 22 && sample(player.s + 12).curv > .008;
  }
  else {
    let st = (held('left') ? 1 : 0) - (held('right') ? 1 : 0);
    if (S.controls === 'tilt' && Math.abs(tilt) > .06) st = tilt;
    st = clamp(st * S.sensitivity, -1, 1);
    player.steer = damp(player.steer, st, st ? 6.5 * S.sensitivity : 11, dt);
    player.handbrake = held('drift') && player.speed > 10;
    player.brake = held('brake') ? 1 : 0;
    player.throttle = player.brake ? 0 : 1;
    if (S.steerAssist && !st && !player.handbrake && player.speed > 3) {
      const q = sample(player.s + 10 + player.speed * .3), lat = clamp(player.lat, -5, 5);
      const err = angDiff(Math.atan2(q.p.x + q.r.x * lat - player.x, q.p.z + q.r.z * lat - player.z), player.yaw);
      player.steer = damp(player.steer, clamp(err * 2.6, -.8, .8), 9, dt);
    }
    if (S.brakeAssist && !player.handbrake) {
      let vmax = 99;
      for (let d = 0; d < 110; d += 9) vmax = Math.min(vmax, Math.sqrt(player.grip * 9 / Math.max(sample(player.s + d).curv, 1e-4) + 30 * d));
      if (player.speed > vmax + 3) { player.brake = Math.max(player.brake, .8); player.throttle = 0; }
    }
  }
  const want = racing && player.nitro > (player.boosting ? .01 : .12) && (held('nitro') || ((params.has('auto') || testing && sample(player.s + 30).curv < .004) && player.nitro > .4));
  if (want && !player.boosting) shake = Math.max(shake, .15);
  player.boosting = want;
}

/* ---------- fixed-step simulation ---------- */
/** Lap-time estimate from the road's curvature, used to set time-trial targets. */
function idealTime(laps) {
  const n = samples.length, ds = LENGTH / n, v = samples.map((q) => Math.min(62, Math.sqrt(player.grip * 8 / Math.max(q.curv, 1e-4))));
  for (let i = n * 2; i > 0; i--) v[i % n] = Math.min(v[i % n], Math.sqrt(v[(i + 1) % n] ** 2 + 24 * ds));
  for (let i = 1; i < n * 2; i++) v[i % n] = Math.min(v[i % n], Math.sqrt(v[(i - 1) % n] ** 2 + 13 * ds));
  return v.reduce((t, x) => t + ds / x, 0) * laps + 3;
}

function botInput(c) {
  const gap = player.progress - c.progress;
  const skill = 1 - (c.i - 1) * .025, band = 1 + clamp(gap / 700, -.08, .1);
  let want = Math.sin(c.progress * .013 + c.i * 2.1) * 4.2;
  for (const o of cars) if (o !== c) { const d = o.progress - c.progress; if (d > 0 && d < 18 && Math.abs(o.lat - c.lane) < 2.8) want = o.lat > 0 ? o.lat - 3.8 : o.lat + 3.8; }
  c.lane = damp(c.lane, clamp(want, -6, 6), 1.3, FIXED);
  drive(c, c.lane, L.aLat * skill * (U.wet.value ? .86 : 1), c.finished ? 28 : L.vmax * skill * band);
  c.handbrake = false;
  c.boosting = !c.finished && (L.story ? L.index > 3 : level > 1) && sample(c.s + 20).curv < .002 && Math.sin(raceTime * .5 + c.i * 1.7) > .94;
}

function simulate(dt) {
  if (state === 'count') {
    for (const c of cars) { c.px = c.x; c.pz = c.z; c.pyaw = c.yaw; }
    return;
  }
  raceTime += dt;
  const live = cars.filter((c) => !c.out);
  for (const c of live) {
    if (c !== player) botInput(c);
    stepVehicle(c, dt);
    c.safe = Math.max(0, c.safe - dt);
  }
  collideCars(live, onHit);
  for (const c of live) collideWalls(c, onHit);
  const standing = props.filter((p) => !p.hit);
  stepProps(props, live, dt, onHit);
  for (const p of standing) if (p.hit && (p.x - player.x) ** 2 + (p.z - player.z) ** 2 < 40) bumpSound(p.kind === 1);
  for (const c of live) {
    locate(c); updateProgress(c);
    if (c.wrecked > 0 && (c.wrecked -= dt) <= 0) recover(c, 30);
    c.stuck = c.speed < 3 && raceTime > 4 && !c.wrecked && (c !== player || !held('brake')) ? c.stuck + dt : 0;
    if (c.stuck > (c === player ? 3 : 2)) recover(c, c.damage);
    const lap = Math.floor(c.progress / LENGTH);
    if (lap > c.lap) {
      c.lap = lap;
      if (c === player && !c.finished) {
        const t = raceTime - lapStart; lapStart = raceTime;
        if (!bestLap || t < bestLap) bestLap = t;
        if (lap === L.laps - 1) finalLap();
        if (lap < L.laps) ui.flash(lap === L.laps - 1 ? 'FINAL LAP' : `LAP ${lap + 1}`);
      }
      if (lap >= L.laps && !c.finished) { c.finished = raceTime; if (c === player) finish('FINISH!'); }
    }
  }
  for (const c of player.wrecked ? [] : coins) {
    if (c.off > 0) { c.off -= dt; continue; }
    if ((c.x - player.x) ** 2 + (c.z - player.z) ** 2 < 5) {
      c.off = 14; collected += 5; starsGot++; player.nitro = Math.min(1, player.nitro + .09);
      glitter.burst(c.x, 1, c.z, 12, 0xffd23f, 5, player.vx, player.vz); coinSound();
    }
  }
  const drifting = player.slip > .35 && player.speed > 14 && !player.wrecked;
  player.driftRun = drifting ? (player.driftRun || 0) + player.speed * dt : 0;
  if (drifting) { save.stats.drift += player.speed * dt; driftSum += player.speed * dt; }
  if (L.type === 'knockout' && state === 'race' && (outT -= dt) <= 0) knockOut();
  save.stats.topSpeed = Math.max(save.stats.topSpeed, player.speed * 3.6);
  player.nitro = clamp(player.nitro + (player.boosting ? -(.3 - .05 * save.up.nitro) : drifting ? .2 : .035) * dt, 0, 1);
}
function finish(text) { state = 'done'; doneT = 2.4; ui.flash(text, 1.8); celebrate(); }
function knockOut() {
  const o = order().filter((c) => !c.out), last = o[o.length - 1];
  outT = L.interval; last.out = raceTime; last.boosting = false;
  if (last === player) return finish('ELIMINATED');
  last.mesh.visible = false; ui.flash(`${last.name} OUT`, 1.2); beep(300, .25);
  if (o.length === 2) { player.finished = raceTime; finish('LAST ONE LEFT!'); }
}
/** Did the player meet the story objective, and was it done in style? */
function judge(place) {
  const t = player.finished;
  switch (L.type) {
    case 'race': return [place <= L.need, place === 1];
    case 'clean': return [place <= 3 && peakDamage <= L.maxDamage, place === 1 && peakDamage <= L.maxDamage / 2];
    case 'duel': return [place === 1, peakDamage < 15];
    case 'knockout': return [!player.out, peakDamage < 25];
    case 'drift': return [driftSum >= L.driftGoal, driftSum >= L.driftGoal * 1.35];
    case 'coins': return [starsGot >= L.starGoal, starsGot >= L.starGoal * 1.25];
    default: return [t <= L.timeGoal, t <= L.timeGoal * .94];
  }
}
function objective() {
  if (!L.story) return '';
  if (L.type === 'drift') return `Drift ${Math.round(driftSum)} / ${L.driftGoal} m`;
  if (L.type === 'coins') return `★ ${starsGot} / ${L.starGoal}`;
  if (L.type === 'time') { const left = L.timeGoal - raceTime; return left > 0 ? `Time left ${left.toFixed(1)}s` : 'Over target time'; }
  if (L.type === 'knockout') return `Next out in ${Math.ceil(outT)}s · ${cars.filter((c) => !c.out).length} left`;
  if (L.type === 'clean') return `Damage ${Math.round(peakDamage)} / ${L.maxDamage}% · top 3`;
  return goalText(L);
}
function celebrate() {
  for (let i = 0; i < 8; i++) glitter.burst(player.x + rnd(-6, 6), rnd(2, 6), player.z + rnd(-6, 6), 14, [0xffd23f, 0xff4fd8, 0x4fe0ff][i % 3], 6, player.vx, player.vz);
}
export const order = () => cars.slice().sort((a, b) => (a.out || b.out ? (a.out && b.out ? b.out - a.out : a.out ? 1 : -1) : 0) || (a.finished || 1e9) - (b.finished || 1e9) || b.progress - a.progress);
function results() {
  state = 'results';
  const o = order(), place = o.indexOf(player) + 1;
  const times = o.map((c) => ({ name: c.name, me: c === player, out: !!c.out, time: c.finished || raceTime + Math.max(0, L.laps * LENGTH - c.progress) / 50 }));
  if (L.story) return storyResults(place, times);
  const stars = place === 1 ? (peakDamage < 40 ? 3 : 2) : place <= 3 ? 1 : 0;
  const prev = save.stars[level] || 0;
  const reward = [300, 200, 120, 60, 40, 20][place - 1] + collected + Math.max(0, stars - prev) * 100;
  save.coins += reward;
  save.stats.races++; save.stats.earned += reward; if (place === 1) save.stats.wins++; if (place <= 3) save.stats.podiums++; save.stars[level] = Math.max(prev, stars);
  if (!save.best[level] || bestLap < save.best[level]) save.best[level] = bestLap;
  let unlocked = false;
  if (stars && level + 1 > save.unlocked && level + 1 < LEVELS.length) { save.unlocked = level + 1; unlocked = true; }
  persist();
  ui.results({ place, stars, reward, times, bestLap, unlocked, hasNext: level + 1 <= save.unlocked && level + 1 < LEVELS.length });
}

function storyResults(place, times) {
  const [ok, great] = judge(place), i = L.index, S = save.story;
  const stars = ok ? 1 + (peakDamage < 40) + !!great : 0;
  const prev = S.stars[i] || 0;
  const reward = (ok ? 150 + L.chapter * 40 : 20) + collected + Math.max(0, stars - prev) * 100;
  S.stars[i] = Math.max(prev, stars);
  save.coins += reward; save.stats.races++; save.stats.earned += reward; if (ok && place === 1 && cars.length > 1) save.stats.wins++; if (ok) save.stats.podiums++;
  if (ok && i === S.unlocked && i + 1 < STORY.length) S.unlocked = i + 1;
  persist();
  outcome = { ok, stars };
  const ch = CHAPTERS[L.chapter], solo = cars.length === 1;
  ui.results({ place, stars, reward, times: solo ? [] : times, bestLap, ok,
    story: { title: ok ? 'EVENT COMPLETE' : 'TRY AGAIN', line: goalText(L), talk: ok && i % 10 === 9 ? ch.outro : [] },
    hasNext: ok && i + 1 < STORY.length });
}

/* ---------- visuals per frame ---------- */
/** The body rides on springs: it dives under braking, squats on power and leans out of corners. */
function suspension(c, u, dt) {
  const s = u.spring ||= { roll: 0, vr: 0, pitch: 0, vp: 0, fwd: c.fwd };
  if (dt > 0) {
    const ax = clamp((c.fwd - s.fwd) / dt, -30, 20), ay = clamp(c.yawRate * c.fwd, -28, 28);
    s.fwd = c.fwd;
    const h = Math.min(dt, 1 / 30);
    s.vr += ((ay * .0022 - s.roll) * 110 - s.vr * 12) * h; s.roll += s.vr * h;
    s.vp += ((-ax * .0017 - s.pitch) * 130 - s.vp * 13) * h; s.pitch += s.vp * h;
  }
  u.body.rotation.z = clamp(s.roll, -.075, .075);
  u.body.rotation.x = clamp(s.pitch, -.05, .05);
  u.body.position.y = Math.abs(c.lat || 0) > 8 && c.speed > 8 && state === 'race' ? Math.random() * .014 : 0;   // kerb rumble
}
function place(c, alpha, dt) {
  const m = c.mesh, u = m.userData;
  m.position.set(lerp(c.px, c.x, alpha), 0, lerp(c.pz, c.z, alpha));
  m.rotation.y = c.pyaw + angDiff(c.yaw, c.pyaw) * alpha;
  c.spin += c.fwd / u.radius * dt;
  u.wheels.forEach((w) => (w.rotation.x = c.spin));
  u.steer.forEach((w) => (w.rotation.y = c.steer * .42));
  suspension(c, u, dt || 0);
  u.flames.visible = c.boosting;
  if (c.boosting) { const k = rnd(.8, 1.3); for (const f of u.flames.children) if (f.isMesh) f.scale.z = k; }
  m.updateMatrixWorld();
}

const v3 = new THREE.Vector3();
function effects(c, dt) {
  const m = c.mesh;
  if (m.position.distanceToSquared(camera.position) > 110 * 110) return;
  const fx = Math.sin(m.rotation.y), fz = Math.cos(m.rotation.y);
  const rear = [-.88, .88].map((x) => m.localToWorld(new THREE.Vector3(x, .25, -1.55)));
  const burnout = state === 'count' && c === player;
  c.smokeT += dt;
  if (c.smokeT > .035 && (burnout || (c.slip > .4 && c.speed > 12) || c.handbrake && c.speed > 12 || (c.brake > .7 && c.speed > 30))) {
    c.smokeT = 0;
    for (const p of rear) smoke.emit(p, c.vx * .2 - fx * 2, .2, c.vz * .2 - fz * 2, burnout ? 1.2 : 1);
  }
  if (c.damage > 55 && Math.random() < dt * 22) smoke.emit(m.localToWorld(v3.set(0, .9, -1.2)), c.vx * .5, 1.5, c.vz * .5, .8, .22);
  if ((c.damage > 80 || c.wrecked > 0) && Math.random() < dt * 40) fire.emit(v3.x = c.x - fx * 1.2, .8, c.z - fz * 1.2, .9, c.vx * .6, 1.8, c.vz * .6, .5);
  if (c.boosting) for (const x of [-.4, .4]) {
    const p = m.localToWorld(v3.set(x, .3, m.userData.tail - .5));
    if (Math.random() < dt * 14) sparks.burst(p.x, p.y, p.z, -fx, -fz, 1, 8, c.vx * 1.3, c.vz * 1.3);
    if (c === player && Math.random() < dt * 16) glitter.burst(p.x, p.y, p.z, 1, 0x7fd8ff, 1.5, c.vx * 1.1, c.vz * 1.1);
  }
  if (!puddle.mesh.visible) return;
  for (const p of rear) {
    const uv = puddle.uvAt(p);
    if (!uv || c.speed < 2) continue;
    if (c === player && clock - (c.splashT || 0) > .5) { c.splashT = clock; splash(); }
    puddle.drop(uv, -Math.min(.3, .08 + c.speed * .006));
    for (let k = 0, n = Math.min(5, c.speed / 9); k < n; k++) {
      const side = Math.random() < .5 ? -1 : 1;
      spray.emit(p.x, .1, p.z, c.vx * rnd(.2, .55) + fz * side * rnd(1, 4), rnd(1.5, 4.5) * Math.min(1, c.speed / 30), c.vz * rnd(.2, .55) - fx * side * rnd(1, 4));
    }
  }
}

function updateCamera(dt) {
  const m = player.mesh, p = m.position, yaw = m.rotation.y;
  if (snapCam) camH = yaw;
  const velYaw = player.speed > 4 ? Math.atan2(player.vx, player.vz) : yaw;
  const target = player.wrecked ? camH : velYaw + angDiff(yaw, velYaw) * .4;
  camH += angDiff(target, camH) * (1 - Math.exp(-6 * dt));
  const fx = Math.sin(camH), fz = Math.cos(camH), rx = -fz, rz = fx;
  const pos = (v, fw, rt, up) => v.set(p.x + fx * fw + rx * rt, up, p.z + fz * fw + rz * rt);
  const look = v3;
  if (inGarage) {
    const a = .85 + Math.sin(clock * .18) * .28;
    camera.position.set(HANGAR_AT.x + Math.sin(a) * 6.6, 1.55, Math.cos(a) * 6.6); look.set(HANGAR_AT.x, .62, 0);
  } else if (state === 'menu') {
    const a = clock * .16 + 2.5;
    pos(camera.position, Math.cos(a) * 7.2, Math.sin(a) * 7.2, 1.9); pos(look, 0, -1.4, .7);
  } else if (camMode === 0) { pos(camera.position, -6.9, 0, 2.3); pos(look, 6, 0, .55); }
  else if (camMode === 1) { pos(camera.position, -6.6, 0, 1.5); pos(look, 9, 0, 1.0); }
  else if (camMode === 2) { pos(camera.position, .35, 0, 1.45); pos(look, 20, 0, .9); }
  else { pos(camera.position, 1.5, 8, 1.7); pos(look, .5, 0, .8); }
  shake = Math.max(0, shake - dt * 1.3);
  if (shake > 0 && save.settings.shake) { camera.position.x += rnd(-.45, .45) * shake; camera.position.y += rnd(-.45, .45) * shake; }
  camera.lookAt(look);
  const fov = inGarage ? Math.min(40, baseFov) : baseFov + (state === 'race' ? player.speed * .12 + (player.boosting ? 7 : 0) : 0);
  camera.fov = snapCam ? fov : damp(camera.fov, fov, 4, dt);
  // in menus the picture is shifted so the car sits beside the buttons
  const shift = state !== 'menu' ? 0 : inGarage ? -.13 : ui.screen() === 'home' ? -.14 : 0;
  if (shift) camera.setViewOffset(innerWidth, innerHeight, innerWidth * shift, 0, innerWidth, innerHeight); else camera.clearViewOffset();
  camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  // never let another car or a hood view block the lens
  for (const c of cars) c.mesh.visible = c === player ? true : inGarage ? false : !c.out && c.mesh.position.distanceToSquared(camera.position) > 30;
  player.mesh.userData.body.visible = !(camMode === 2 && state !== 'menu');
}

/* ---------- quality, screen size and frame rate ---------- */
const TIERS = [
  { people: [9, 80], dof: 0, dpr: 1.15, pixels: .85e6, samples: 0, shadow: 1024, every: [1, 4, 9], cube: 0, pom: 0, rays: false, haze: false, puddle: false, leaf: .6, sharpen: .3 },
  { people: [22, 130], dof: 1, dpr: 1.75, pixels: 2.0e6, samples: 2, shadow: 1024, every: [1, 3, 6], cube: 3, pom: 14, rays: true, haze: true, puddle: true, leaf: .85, sharpen: .22 },
  { people: [42, 200], dof: 1, dpr: 2.25, pixels: 3.4e6, samples: 4, shadow: 2048, every: [1, 2, 4], cube: 1, pom: 24, rays: true, haze: true, puddle: true, leaf: 1, sharpen: .16 },
];
let tier = 1, scale = 1, target = 60, envOk = false, frame = 0, face = 0, maxHz = 60, lockedDown = false, lastScale = '';

export function applySettings() {
  const S = save.settings;
  Object.assign(volume, { sfx: S.sfx, music: S.music, sfxVol: S.sfxVol, musicVol: S.musicVol }); setVolumes();
  // weak phones start on the light settings; the frame-rate watcher can still step down from any level
  const weak = (navigator.deviceMemory || 8) <= 2, strong = (navigator.deviceMemory || 4) >= 8 && (navigator.hardwareConcurrency || 4) >= 8;
  tier = { low: 0, medium: 1, high: 2 }[S.quality] ?? (mobile ? (weak ? 0 : strong ? 2 : 1) : 2);
  scale = 1; lockedDown = false;
  maxHz = Math.max(60, ...native.refreshRates().map(Math.round));
  target = S.fps === 'auto' ? Math.min(120, maxHz) : +S.fps;
  native.setRefreshRate(target);
  document.body.classList.toggle('tilt', S.controls === 'tilt');
  if (post) applyTier(tier);
}
function applyTier(t) {
  const q = TIERS[t];
  post.final.uniforms.dof.value = q.dof && save.settings.softFocus ? 1 : 0;
  post.on.rays = q.rays; post.on.haze = q.haze; post.on.blur = save.settings.blur;
  post.rayScale = post.rayBase ?? .4;
  U.pom.value = q.pom ? 1 : 0; U.pomSteps.value = q.pom || 8;
  csm.lights.forEach((l) => {
    if (l.shadow.mapSize.x !== q.shadow) { l.shadow.mapSize.set(q.shadow, q.shadow); l.shadow.map?.dispose(); l.shadow.map = null; }
    l.shadow.needsUpdate = true;
  });
  for (const m of leaves) { m.count = Math.round(m.userData.full * q.leaf); m.castShadow = t > 0; }
  setCarEnv();
  resize();
}
function setCarEnv() {
  envOk = TIERS[tier].cube > 0;
  const env = envOk ? cubeRT.texture : envRT?.texture;
  for (const c of cars) for (const m of [c.mesh.userData.paint, c.mesh.userData.second, c.mesh.userData.glass, c.mesh.userData.chrome]) { if (m.envMap !== env && env) { m.envMap = env; m.needsUpdate = true; } }
}
function resize() {
  const q = TIERS[tier], w = innerWidth, h = innerHeight;
  if (!w || !h) return;
  let pr = Math.min(devicePixelRatio, q.dpr, Math.sqrt(q.pixels / (w * h))) * scale;
  renderer.setPixelRatio(pr); renderer.setSize(w, h);
  post.resize(Math.max(2, w * pr | 0), Math.max(2, h * pr | 0), q.samples);
  post.final.uniforms.sharpen.value = q.sharpen + (1 - scale) * .5;
  camera.aspect = w / h; baseFov = w / h < 1.2 ? 66 : w / h > 2 ? 50 : 54;
  csm.updateFrustums(); csm.lights.forEach((l) => (l.shadow.needsUpdate = true));
}
let acc = 0, frames = 0, shownFps = 0;
function adapt(dt) {
  acc += dt; frames++;
  if (acc < 2) return;
  const fps = frames / acc; acc = 0; frames = 0; shownFps = fps;
  if (save.settings.quality !== 'auto' || state !== 'race' || params.has('q')) return;
  if (fps < target * .82) {
    lockedDown = true;
    if (scale > .76) { scale -= .12; resize(); }
    else if (tier > 0) { tier--; scale = .9; applyTier(tier); }
    else if (save.settings.fps === 'auto' && target > 60) { target = target > 90 ? 90 : 60; native.setRefreshRate(target); }
  } else if (fps > target * .96 && !lockedDown && scale < 1) { scale = Math.min(1, scale + .12); resize(); }
}

function reflections() {
  const q = TIERS[tier];
  if (!q.cube || frame % q.cube) return;
  cube.position.set(player.mesh.position.x, 1.3, player.mesh.position.z); cube.updateMatrixWorld(true);
  if (cube.coordinateSystem !== renderer.coordinateSystem) { cube.coordinateSystem = renderer.coordinateSystem; cube.updateCoordinateSystem(); cube.updateMatrixWorld(true); }
  player.mesh.visible = false;
  renderer.setRenderTarget(cubeRT, face); renderer.render(scene, cube.children[face]);
  face = (face + 1) % 6;
  player.mesh.visible = true;
  if (face === 0) cubeRT.texture.needsPMREMUpdate = true;
}
function refreshEnv() { face = 0; setCarEnv(); }

const haze = [], co = new THREE.Object3D();
function draw(dt) {
  frame++;
  const q = TIERS[tier];
  U.sunView.value.copy(SUN).transformDirection(camera.matrixWorldInverse);
  csm.update();
  csm.lights.forEach((l, i) => { if (frame % q.every[i] === 0 || snapCam) l.shadow.needsUpdate = true; });
  renderer.shadowMap.needsUpdate = true;
  puddle.mesh.visible = q.puddle && puddle.mesh.position.distanceToSquared(camera.position) < 100 * 100;
  if (puddle.mesh.visible) puddle.step(true);
  // full detail only where it can be seen
  for (const c of cars) if (c.mesh.visible) {
    const d = c === player ? 0 : c.mesh.position.distanceToSquared(camera.position);
    carLod(c.mesh, c === player ? (tier ? 0 : 1) : d < 12 * 12 && tier > 1 ? 0 : d < (tier ? 34 * 34 : 16 * 16) ? 1 : 2);
  }
  if (people) crowdDetail(people, camera.position, q.people[0], q.people[1]);
  reflections();
  coins.forEach((c, i) => { co.position.set(c.x, 1 + Math.sin(clock * 3 + i) * .12, c.z); co.rotation.y = clock * 3 + i; co.scale.setScalar(c.off > 0 ? 0 : 1); co.updateMatrix(); coinMesh.setMatrixAt(i, co.matrix); });
  coinMesh.instanceMatrix.needsUpdate = true;
  haze.length = 0;
  for (const c of cars) if (c.boosting && !c.out && haze.length < 6) haze.push(c.mesh.localToWorld(new THREE.Vector3(0, .55, c.mesh.userData.tail - 1)));
  flashAmt = Math.max(0, flashAmt - dt * 2.2);
  post.final.uniforms.flash.value = flashAmt * .3;
  post.final.uniforms.dof.value = !inGarage && TIERS[tier].dof && save.settings.softFocus ? 1 : 0;
  post.rayScale = post.rayBase;
  const motion = state === 'menu' || snapCam || dt <= 0 ? 0 : clamp((player.speed - 14) / 50, 0, 1) * clamp(.012 / dt, .3, 1);
  post.render(scene, camera, SUN, motion, haze);
  snapCam = false;
}

/* ---------- loop ---------- */
let last = performance.now(), lastDraw = 0, simAcc = 0, paused = false;
function tick(dt) {
  if (state === 'loading') return;
  clock += dt; U.time.value = clock;
  if (state === 'count') {
    count -= dt;
    const n = Math.ceil(count - .6);
    if (n !== shown && n >= 1 && n <= 3) { shown = n; ui.flash(String(n), .8); beep(440); }
    if (count <= .6) { state = 'race'; ui.flash('GO!', 1); go(); }
  }
  const sdt = slowmo > 0 ? dt * .4 : dt; slowmo = Math.max(0, slowmo - dt);
  if (state === 'race' || state === 'done') playerInput(sdt);
  if (state === 'menu' || state === 'results') { for (const c of cars) { c.px = c.x; c.pz = c.z; c.pyaw = c.yaw; c.boosting = false; } }
  else {
    simAcc = Math.min(simAcc + sdt, FIXED * 8);
    while (simAcc >= FIXED) { simulate(FIXED); simAcc -= FIXED; }
  }
  const alpha = state === 'race' || state === 'done' ? simAcc / FIXED : 1;
  for (const c of cars) place(c, alpha, sdt);
  if (state === 'menu') garageView(ui.screen() === 'garage' || (ui.screen() === 'settings' && inGarage));
  if (inGarage) { player.mesh.position.copy(HANGAR_AT); player.mesh.rotation.y = 0; player.mesh.updateMatrixWorld(); hangar.spin(clock); }
  syncProps();
  updateCamera(dt);
  if (state === 'race' || state === 'done' || state === 'count') for (const c of cars) if (!c.out) effects(c, sdt);
  smoke.update(sdt, camera.position); spray.update(sdt); sparks.update(sdt); fire.update(sdt); debris.update(sdt); glitter.update(sdt);
  glitter.mesh.material.uniforms.height.value = renderer.domElement.height;
  balloons.forEach((b, i) => { b.position.y = b.userData.y + Math.sin(clock * .5 + i) * 1.6; });
  if (state === 'done' && (doneT -= dt) <= 0) results();
}
function loop(now) {
  requestAnimationFrame(loop);
  if (now - lastDraw < 1000 / target - 2.5) return;   // frame limiter for 60 / 90 / 120
  lastDraw = now;
  const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now;
  if (paused || state === 'loading' || document.hidden) return;
  tick(dt); draw(dt);
  if (state !== 'menu') { ui.hud(dt, { camera, player, cars, order: order(), level: L, raceTime, coins: collected, fps: shownFps, goal: objective() }); engine(player, state === 'race' || state === 'count' || state === 'done'); }
  adapt(dt);
}

addEventListener('resize', () => renderer && resize());
window.onAppPause = () => { if (state === 'race' || state === 'count') ui.pause(); suspendAudio(); };
window.onAppResume = () => { last = performance.now(); resumeAudio(); };
document.addEventListener('visibilitychange', () => (document.hidden ? window.onAppPause() : window.onAppResume()));
addEventListener('pointerdown', () => initAudio(), { once: true });

async function boot() {
  ui.init({ startRace, startStory, goHome, restart, nextLevel, setPaused, cycleCam, applySettings, refreshPaint, previewMusic, resultMusic });
  setup();
  await loadAssets((f) => ui.progress(f * .8));
  applySettings();
  buildWorld('coast', 'day');
  makeRacers(2); gridUp();
  ui.progress(1);
  state = 'menu';
  updateCamera(.016); draw(.016);
  ui.show('home');
  initAudio();
  if (!params.has('manual')) requestAnimationFrame(loop);
  window.game = {
    start: startRace, story: startStory,
    // run the race without drawing, for tests
    auto(limit = 400) { testing = true; for (let t = 0; t < limit * 120 && state !== 'results'; t += 6) { for (let k = 0; k < 6; k++) { if (state === 'count') state = 'race'; if (state !== 'race' && state !== 'done') break; playerInput(FIXED); simulate(FIXED); clock += FIXED; if (state === 'done' && (doneT -= FIXED) <= 0) results(); } } testing = false; return { type: L.type, state, time: +raceTime.toFixed(1), goal: L.timeGoal, stars: starsGot, starGoal: L.starGoal, drift: driftSum | 0, dmg: peakDamage | 0, ...outcome }; },
    // three-quarter studio view of one car, used for screenshots
    studio(i, paint = 0, dented) {
      save.car = i; save.color = paint; state = 'menu'; refreshPaint(); refreshEnv();
      cars.forEach((c, k) => (c.mesh.visible = !k));
      const m = player.mesh;
      camera.clearViewOffset(); camera.fov = 36; camera.updateProjectionMatrix();
      camera.position.copy(m.localToWorld(new THREE.Vector3(-5.4, 2.3, 6.2))); camera.lookAt(m.localToWorld(new THREE.Vector3(0, .65, 0))); camera.updateMatrixWorld();
      if (dented) this.dent();
      for (let n = 0; n < 8; n++) { snapCam = true; draw(.016); }
    },
    get cars() { return cars; }, get state() { return state; }, get props() { return props; },
    step(n, dt = 1 / 30) { for (let i = 0; i < n; i++) { tick(dt); if (i >= n - 3) draw(dt); } if (state !== 'menu') ui.hud(1, { camera, player, cars, order: order(), level: L, raceTime, coins: collected, fps: 60, goal: objective() }); },
    warp(s, speed = 40) { state = 'race'; player.s = wrap(s); const p = at(player.s, 0), t = sample(s).t; placeState(player, p.x, p.z, Math.atan2(t.x, t.z)); player.vx = t.x * speed; player.vz = t.z * speed; player.prevS = player.s; snapCam = true; },
    dent() { const m = player.mesh; for (const [x, z] of [[-1, 2.1], [-1.1, .2]]) { const p = m.localToWorld(new THREE.Vector3(x, .6, z)); dentCar(m, p.x, p.z, .9); } },
    crash() { wreck(player); onHit(player, 20, player.x, player.z, 1, 0); },
    breakdown() { const out = {}; scene.traverseVisible((o) => { if (!o.isMesh) return; const g = o.geometry, n = (g.index ? g.index.count : g.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); let p = o, car = false; while (p) { if (p.userData.dentable) car = true; p = p.parent; } const k = car ? 'cars' : o.isInstancedMesh ? (o.material.map ? 'leaves' : o.material.customProgramCacheKey?.() === 'people2' ? 'people' : 'instanced') : (o.material.customProgramCacheKey?.() || o.material.type); out[k] = (out[k] || 0) + Math.round(n / 1000); }); return JSON.stringify(out); },
    info: () => ({ tier, scale, target, tris: (renderer.info.autoReset = false, renderer.info.reset(), draw(.016), renderer.info.autoReset = true, renderer.info.render.triangles), calls: renderer.info.render.calls, track: trackId, length: LENGTH, collected, props: props.filter((p) => p.hit).length }),
  };
}
boot().catch((e) => { console.error(e); ui.fail(e); });
