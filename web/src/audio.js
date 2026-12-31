// All sound and music is synthesised here, so the app needs no audio files.
let ctx, master, sfxBus, carBus, musicBus, noiseBuf, engineFx, timer;
let song = 'menu', step = 0, nextAt = 0, lastGear = 1, wasBoost = false, offline = false;
export const volume = { sfx: true, music: true, sfxVol: 1, musicVol: .7, track: 'auto' };
const hz = (n) => 440 * 2 ** ((n - 69) / 12);
const gainNode = (v, to) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; };
const filter = (type, freq, q, to) => { const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; f.connect(to); return f; };

/* ---------- music: chords are [root, third, fifth] in MIDI notes ---------- */
const min = (r) => [r, r + 3, r + 7], maj = (r) => [r, r + 4, r + 7];
export const SONGS = {
  menu: { name: 'Apex Anthem', bpm: 104, chords: [min(57), maj(53), maj(60), maj(55)], kick: 'x.......x.......', snare: '....x.......x...', hat: '..x...x...x...x.', bass: 'x.....x...x.....', arp: [0, 1, 2, 3, 2, 1, 2, 3], every: 2, lead: 'triangle', pad: .022 },
  turbo: { name: 'Turbo Rush', bpm: 148, chords: [min(52), maj(48), maj(55), maj(50)], kick: 'x...x...x...x...', snare: '....x.......x..x', hat: 'x.xxx.xxx.xxx.xx', bass: 'x.xxx.xxx.xxx.xx', arp: [0, 2, 3, 2, 4, 3, 2, 1], every: 2, lead: 'sawtooth', pad: .012 },
  neon: { name: 'Neon Night', bpm: 112, chords: [min(50), maj(46), maj(53), maj(48)], kick: 'x.......x.x.....', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.', bass: 'xxxxxxxxxxxxxxxx', arp: [0, 1, 2, 3, 4, 3, 2, 1], every: 1, lead: 'square', pad: .026 },
  sunset: { name: 'Sunset Drive', bpm: 94, chords: [maj(53), min(57), min(50), maj(48)], kick: 'x......x..x.....', snare: '....x.......x...', hat: '..x...xx..x...xx', bass: 'x..x....x..x....', arp: [2, 1, 3, 2, 4, 2, 3, 1], every: 2, lead: 'sine', pad: .03 },
  drift: { name: 'Drift King', bpm: 170, chords: [min(54), min(54), maj(50), maj(52)], kick: 'x.........x.....', snare: '....x..x.x..x...', hat: 'x.x.x.x.x.x.x.xx', bass: 'x..x..x...x..x..', arp: [3, 0, 2, 4, 1, 3, 0, 2], every: 3, lead: 'sawtooth', pad: .016 },
};

export function setMusic(id) { if (id !== song) { song = id; step = 0; if (ctx) nextAt = ctx.currentTime + .05; } }

function drum(kind, t) {
  if (kind === 'kick') tone(150, .16, .34, 'sine', musicBus, t, 42);
  else if (kind === 'snare') { burst(t, .14, .13, 'bandpass', 1800, .8, musicBus); tone(210, .08, .08, 'triangle', musicBus, t, 120); }
  else burst(t, .035, .055, 'highpass', 7500, .7, musicBus);
}
function playStep(S, i, t) {
  const n = i % 16, chord = S.chords[(i >> 4) % 4], sixteenth = 15 / S.bpm;
  if (S.kick[n] === 'x') drum('kick', t);
  if (S.snare[n] === 'x') drum('snare', t);
  if (S.hat[n] === 'x') drum('hat', t);
  if (S.bass[n] === 'x') tone(hz(chord[0] - 24), sixteenth * 1.8, .12, 'triangle', musicBus, t);
  if (n === 0) for (const note of chord) tone(hz(note), sixteenth * 15.5, S.pad, 'sawtooth', musicBus, t, 0, .3);
  // the melody rests in every fourth bar pair so the loop can breathe
  if (n % S.every === 0 && (i >> 4) % 8 !== 3) {
    const v = S.arp[(n / S.every | 0) % S.arp.length], note = chord[v % 3] + 12 * (1 + (v / 3 | 0));
    tone(hz(note), sixteenth * 1.6, S.lead === 'sine' || S.lead === 'triangle' ? .075 : .026, S.lead, musicBus, t);
  }
}
export function pump() {
  if (!ctx) return;
  const S = SONGS[song];
  if (!S || !volume.music || (!offline && ctx.state !== 'running')) { nextAt = 0; return; }
  const now = ctx.currentTime;
  if (nextAt < now) nextAt = now + .05;
  while (nextAt < now + (offline ? offline : .25)) { playStep(S, step++, nextAt); nextAt += 15 / S.bpm; }
}

/* ---------- basic voices ---------- */
function tone(freq, len, vol, type = 'sine', bus = sfxBus, at = 0, slide = 0, attack = .004) {
  const t = at || ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + len);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(attack, len / 2)); g.gain.exponentialRampToValueAtTime(.001, t + len);
  o.connect(g); g.connect(bus); o.start(t); o.stop(t + len + .02);
}
function burst(at, len, vol, type, freq, q, bus = sfxBus, sweep = 0) {
  const t = at || ctx.currentTime, n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  n.buffer = noiseBuf; n.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(freq, t);
  if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t + len);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
  n.connect(f); f.connect(g); g.connect(bus); n.start(t, Math.random() * .5); n.stop(t + len);
}

/* ---------- continuous car sounds ---------- */
function buildCar() {
  const engFilter = filter('lowpass', 600, 2, carBus), engine = gainNode(0, engFilter);
  const oscs = [[1, 'sawtooth', 1], [1.5, 'square', .5], [.5, 'sawtooth', .9], [2.01, 'sawtooth', .35]].map(([mul, type, v]) => {
    const o = ctx.createOscillator(); o.type = type; o.connect(gainNode(v, engine)); o.start(); return [o, mul];
  });
  const loop = (type, freq, q) => {
    const n = ctx.createBufferSource(); n.buffer = noiseBuf; n.loop = true;
    const g = gainNode(0, carBus), f = filter(type, freq, q, g); n.connect(f); n.start(0, Math.random());
    return { g, f };
  };
  // tyre squeal: two narrow bands of noise plus a wavering tone
  const squealA = loop('bandpass', 1150, 14), squealB = loop('bandpass', 1720, 18);
  const tyreGain = gainNode(0, carBus), tyreFilter = filter('bandpass', 1400, 3, tyreGain);
  const tyre = ctx.createOscillator(), wobble = ctx.createOscillator(), depth = ctx.createGain();
  tyre.type = 'sawtooth'; tyre.frequency.value = 820; wobble.frequency.value = 11; depth.gain.value = 45;
  wobble.connect(depth); depth.connect(tyre.frequency); tyre.connect(tyreFilter); tyre.start(); wobble.start();
  engineFx = { engine, engFilter, oscs, squealA, squealB, tyre, tyreGain, road: loop('lowpass', 240, .5), wind: loop('highpass', 2200, .3), nitro: loop('bandpass', 520, .9), brake: loop('bandpass', 3100, 22) };
}

export function initAudio(context) {
  if (ctx) return ctx.resume?.();
  try {
    ctx = context || new AudioContext();
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -10; comp.ratio.value = 6; comp.connect(ctx.destination);
    master = gainNode(.7, comp);
    sfxBus = gainNode(volume.sfx ? volume.sfxVol : 0, master);
    carBus = gainNode(1, sfxBus);
    musicBus = gainNode(volume.musicVol * 1.5, master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    buildCar();
    if (!context) timer = setInterval(pump, 60);
  } catch { ctx = null; }
}
/** Used by the sound test to render into an OfflineAudioContext. */
export function renderInto(context, seconds) { clearInterval(timer); ctx = null; offline = seconds; nextAt = 0; step = 0; initAudio(context); }
export function setVolumes() {
  if (!ctx) return;
  sfxBus.gain.value = volume.sfx ? volume.sfxVol : 0;
  musicBus.gain.value = volume.music ? volume.musicVol * 1.5 : 0;
}
export const suspendAudio = () => ctx?.suspend();
export const resumeAudio = () => ctx?.resume();
const on = () => ctx && volume.sfx;

/* ---------- menu sounds ---------- */
const UI = {
  tap: () => { tone(620, .06, .16, 'triangle', sfxBus, 0, 900); burst(0, .02, .08, 'highpass', 5000, .7); },
  back: () => tone(700, .1, .16, 'triangle', sfxBus, 0, 330),
  select: () => { tone(660, .07, .14, 'square'); tone(990, .14, .12, 'square', sfxBus, ctx.currentTime + .06); },
  toggle: () => { tone(420, .04, .2, 'square'); tone(840, .05, .12, 'sine', sfxBus, ctx.currentTime + .035); },
  open: () => burst(0, .22, .14, 'bandpass', 500, 1.2, sfxBus, 3800),
  buy: () => [0, 4, 7, 12].forEach((n, i) => tone(hz(76 + n), .22, .12, 'square', sfxBus, ctx.currentTime + i * .06)),
  error: () => { tone(180, .14, .22, 'sawtooth'); tone(140, .22, .22, 'sawtooth', sfxBus, ctx.currentTime + .11); },
  start: () => { burst(0, .5, .2, 'bandpass', 300, 1, sfxBus, 4200); tone(110, .55, .22, 'sawtooth', sfxBus, 0, 440); },
};
export function ui(kind) { if (on()) (UI[kind] || UI.tap)(); }

/* ---------- race sounds ---------- */
export function beep(freq, len = .18) { if (on()) tone(freq, len, .22, 'square'); }
export function go() { if (on()) for (const f of [523, 659, 784]) tone(f * 1.5, .6, .14, 'sawtooth'); }
export function coinSound() { if (on()) { tone(988, .1, .13, 'square'); tone(1319, .28, .13, 'square', sfxBus, ctx.currentTime + .07); } }
export function jingle(won) {
  if (!on()) return;
  (won ? [60, 64, 67, 72, 67, 72, 76] : [67, 63, 60, 55]).forEach((n, i) => {
    const t = ctx.currentTime + i * (won ? .12 : .22);
    tone(hz(n + 12), won ? .3 : .4, .13, 'square', sfxBus, t); tone(hz(n), .34, .1, 'sawtooth', sfxBus, t);
  });
}
export function finalLap() { if (on()) [0, .14, .28].forEach((d) => tone(1175, .1, .18, 'square', sfxBus, ctx.currentTime + d)); }
export function crashSound(power) {
  if (!on()) return;
  const len = .25 + power * .7;
  burst(0, len, .2 + power * .6, 'lowpass', 3600, .7, sfxBus, 180);
  tone(120, len, .25 + power * .35, 'sine', sfxBus, 0, 32);
  // bent metal and glass
  for (const f of [317, 523, 871, 1403]) tone(f * (.9 + Math.random() * .2), .12 + power * .3, .05 + power * .06, 'square');
  if (power > .6) for (let i = 0; i < 6; i++) tone(2600 + Math.random() * 2600, .09, .05, 'triangle', sfxBus, ctx.currentTime + .05 + Math.random() * .35);
}
export function bumpSound(barrel) { if (on()) { if (barrel) { tone(240, .3, .2, 'square', sfxBus, 0, 170); tone(610, .2, .08, 'triangle'); } else { tone(190, .1, .22, 'triangle', sfxBus, 0, 80); burst(0, .08, .14, 'lowpass', 900, .7); } } }
export function splash() { if (on()) burst(0, .45, .2, 'bandpass', 2600, .6, sfxBus, 600); }
function whoosh() { burst(0, .7, .3, 'bandpass', 260, 1.4, sfxBus, 3200); tone(90, .5, .18, 'sawtooth', sfxBus, 0, 260); }
function blowOff() { burst(0, .16, .09, 'highpass', 2600, .8, sfxBus, 6000); }

/** Called every frame with the player's car. */
export function engine(car, live) {
  if (!ctx) return;
  const t = ctx.currentTime, E = engineFx, set = (p, v, k = .05) => p.setTargetAtTime(v, t, k);
  set(carBus.gain, live ? 1 : 0, .08);
  if (live) {
    if (car.gear > lastGear) blowOff();
    if (car.boosting && !wasBoost) whoosh();
  }
  lastGear = car.gear; wasBoost = car.boosting;
  for (const [o, mul] of E.oscs) set(o.frequency, (36 + car.rpm * 132) * mul, .03);
  set(E.engFilter.frequency, 260 + car.rpm * 950 + (car.boosting ? 800 : 0));
  set(E.engine.gain, .03 + car.rpm * .008, .08);
  const slide = car.speed > 7 ? Math.max(0, Math.min(1, (car.slip - .18) * 1.8)) + (car.handbrake ? .25 : 0) : 0;
  const s = Math.min(1, slide);
  set(E.squealA.g.gain, s * .75, .04); set(E.squealB.g.gain, s * .5, .04); set(E.tyreGain.gain, s * .07, .04);
  set(E.tyre.frequency, 760 + car.speed * 3 + s * 140); set(E.squealA.f.frequency, 1050 + s * 220);
  const fast = Math.min(1, car.speed / 80);
  set(E.road.g.gain, fast * .16); set(E.wind.g.gain, fast * fast * .09);
  set(E.nitro.g.gain, car.boosting ? .2 : 0); set(E.nitro.f.frequency, 420 + fast * 500);
  set(E.brake.g.gain, car.brake > .5 && car.speed > 18 ? .22 : 0, .03);
}
