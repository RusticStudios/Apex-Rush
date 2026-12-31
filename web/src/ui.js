// Screens, HUD, settings, garage and in-game notifications.
import { save, persist, resetSettings, resetProgress } from './save.js';
import { LEVELS, PAINTS, UPGRADES, upgradeCost } from './levels.js';
import { LENGTH, samples, outline } from './track.js';
import { STORY, CHAPTERS, TYPE_ICON, goalText } from './story.js';
import { CARS } from './designs.js';
import { ui as sound, beep, coinSound, initAudio } from './audio.js';
import { native } from './native.js';

const $ = (id) => document.getElementById(id);
const ICONS = {
  play: '<path d="M7 4l13 8-13 8z" fill="currentColor"/>', flag: '<path d="M5 21V4M5 4h13l-3 4 3 4H5"/>', car: '<path d="M3 16v-4l3-5h12l3 5v4H3zM3 12h18"/><circle cx="7.5" cy="17" r="1.6"/><circle cx="16.5" cy="17" r="1.6"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 01-8 0V4zM8 6H4c0 3 2 4 4 4M16 6h4c0 3-2 4-4 4M12 13v4M8 20h8"/>', gift: '<path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7C9 2 5 5 9 7M12 7c3-5 7-2 3 0"/>',
  clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>', shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.500-5"/>', book: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 115 .5c-1 1-2.500 1.500-2.500 3M12 17v.01"/>', gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100"/>',
  coin: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.500"/>', star: '<path d="M12 3l2.700 5.800 6.300.8-4.600 4.400 1.200 6.300L12 17.200 6.400 20.300l1.200-6.300L3 9.600l6.300-.8z" fill="currentColor"/>',
  camera: '<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.500"/>', pause: '<path d="M8 5v14M16 5v14"/>', drift: '<path d="M4 20c10 0 2-9 10-9h6M16 7l4 4-4 4M4 14c4 0 3-7 8-9"/>', bolt: '<path d="M13 2L4 14h7l-1 8 10-13h-7z"/>', lock: '<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3"/>',
};
const icon = (n) => `<i data-icon="${n}"><svg viewBox="0 0 24 24">${ICONS[n]}</svg></i>`;
const REWARDS = [100, 150, 200, 250, 300, 400, 800];
const TIPS = ['Brake before the corner, then power out of it.', 'Long drifts fill the nitro bar quickly.', 'Keep damage under 40% and win for three stars.', 'Upgrade tyres if the car slides too much.', 'Gold stars on the road give coins and nitro.', 'Change the race music in Settings › Sound.'];
export const input = { left: false, right: false, drift: false, nitro: false, brake: false };
let api, current = 'splash', settingsFrom = 'home';

export const screen_ = () => current;
export { screen_ as screen };
export function show(name) {
  current = name;
  for (const el of document.querySelectorAll('.screen')) el.hidden = el.id !== name && !(name === 'pause' && el.id === 'hud');
  $('hud').hidden = !(name === 'hud' || name === 'pause');
  if (name === 'home') home();
}
export function progress(f) { $('bar').style.width = f * 100 + '%'; }
export function fail(e) { $('splashText').textContent = 'Could not start: ' + e.message; }
export function loading(on, text) {
  $('loading').hidden = !on; if (text) $('loadingText').textContent = text;
  if (on) $('tip').textContent = TIPS[Math.random() * TIPS.length | 0];
}
let flashTimer = 0;
export function flash(text, t = 1.4) { const el = $('flash'); el.textContent = text; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show'); flashTimer = t; }
export function toast(title, text) {
  const el = document.createElement('div'); el.className = 'toast'; el.innerHTML = `<b>${title}</b><span>${text}</span>`;
  $('toasts').appendChild(el); setTimeout(() => el.remove(), 3800);
}
const starStr = (n) => '★'.repeat(n) + '<i>' + '★'.repeat(3 - n) + '</i>';
const fmt = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}`;

const day = (offset = 0) => new Date(Date.now() - offset * 864e5).toDateString();
/** Which of the seven daily rewards comes next (a missed day starts again). */
function dailyState() {
  const claimed = save.lastDaily === day(), alive = claimed || save.lastDaily === day(1);
  const done = alive ? save.streak % 7 || (save.streak ? 7 : 0) : 0;
  return { claimed, done: !claimed && done === 7 ? 0 : done };
}
function home() {
  $('coins').textContent = save.coins;
  $('starTotal').textContent = `${save.stars.reduce((a, b) => a + (b || 0), 0)}/${LEVELS.length * 3}`;
  const S = STORY[save.story.unlocked];
  $('playSub').textContent = `Chapter ${S.chapter + 1} · ${S.title}`;
  $('carName').textContent = CARS[save.car].name;
  $('dailyBtn').classList.toggle('ready', !dailyState().claimed);
}
function levels() {
  $('levelGrid').innerHTML = LEVELS.map((l, i) => `<button class="card t-${l.theme}" data-level="${i}" style="--d:${i * 35}ms" ${i > save.unlocked ? 'disabled' : ''}>
    <svg viewBox="0 0 100 100"><path d="${outline(l.track)}"/></svg><b>${i + 1}. ${l.name}</b><small>${l.sub} · ${l.laps} laps · ${l.bots} rivals</small><em>${starStr(save.stars[i] || 0)}</em><small>${save.best[i] ? 'Best lap ' + fmt(save.best[i]) : ''}</small>${i > save.unlocked ? `<span class="lock">${icon('lock')}</span>` : ''}</button>`).join('');
}
let chapter = 0;
const sum = (a) => a.reduce((x, y) => x + (y || 0), 0);
function story() {
  const U = save.story.unlocked, ch = CHAPTERS[chapter];
  $('chTabs').innerHTML = CHAPTERS.map((c, i) => `<button data-chapter="${i}" class="${i === chapter ? 'sel' : ''}" ${i * 10 > U ? 'disabled' : ''}>${i + 1}</button>`).join('');
  $('chBanner').style.backgroundImage = `linear-gradient(90deg,#0c0726ee,#0c072655 60%,#0c072600),url(story/ch${chapter + 1}.jpg)`;
  $('chName').textContent = `Chapter ${chapter + 1}: ${ch.name}`;
  $('chBlurb').textContent = ch.blurb;
  $('chStars').textContent = `★ ${sum(save.story.stars.slice(chapter * 10, chapter * 10 + 10))}/30`;
  $('nodes').innerHTML = STORY.slice(chapter * 10, chapter * 10 + 10).map((l, k) => `<button class="node ${l.index === U ? 'now' : ''} t-${l.theme}" data-story="${l.index}" style="--d:${k * 30}ms" ${l.index > U ? 'disabled' : ''}>${icon(l.index > U ? 'lock' : TYPE_ICON[l.type])}<b>${k + 1}. ${l.title}</b><em>${starStr(save.story.stars[l.index] || 0)}</em></button>`).join('');
}
let briefed = 0;
export function briefing(index) {
  const l = STORY[index], ch = CHAPTERS[l.chapter];
  briefed = index; chapter = l.chapter;
  $('bImg').style.backgroundImage = `linear-gradient(0deg,#0c0726,#0c072600 70%),url(story/ch${l.chapter + 1}.jpg)`;
  $('bKicker').textContent = `Chapter ${l.chapter + 1} · Event ${index % 10 + 1}`;
  $('bTitle').textContent = l.title;
  const weather = { day: 'Clear day', sunset: 'Sunset', night: 'Night', fog: 'Morning fog', rain: 'Heavy rain', desert: 'Desert heat' }[l.theme];
  $('bGoal').textContent = l.type === 'time' ? 'Beat the target time' : l.type === 'coins' ? 'Collect enough gold stars' : goalText(l);
  $('bInfo').textContent = `${weather} · ${l.laps === 9 ? 'until one remains' : l.laps + ' laps'} · ${l.bots ? l.bots + (l.bots > 1 ? ' rivals' : ' rival') : 'solo'}`;
  const lines = index % 10 === 0 ? ch.intro : l.type === 'duel' ? [`${ch.rival.name}: Just you and me. No excuses.`] : [];
  talk($('bTalk'), lines);
  show('briefing');
}
function talk(el, lines) {
  el.innerHTML = lines.map((t, i) => { const [who, ...rest] = t.split(': '); return `<p style="--d:${.15 + i * .35}s"><b>${who}</b>${rest.join(': ')}</p>`; }).join('');
}
let seen = -1, tray = '';
const hex = (c) => '#' + c.toString(16).padStart(6, '0');
function garage() {
  if (seen < 0) seen = save.car;
  const c = CARS[seen], up = save.up, own = save.cars.includes(seen);
  const speed = Math.round(285 * c.power + up.engine * 9), accel = 3.9 / c.power - up.engine * .18, hp = Math.round(610 * c.power + up.engine * 48), grip = 1.34 * c.grip + up.grip * .07;
  const rating = Math.round(speed + hp * .35 + grip * 120);
  $('gCoins').textContent = save.coins;
  $('gStars').textContent = save.stars.reduce((a, b) => a + (b || 0), 0) + (save.story.stars || []).reduce((a, b) => a + (b || 0), 0);
  $('gName').textContent = c.name.toUpperCase(); $('gClass').textContent = 1 + Math.min(5, Math.floor(c.price / 800)); $('gRating').textContent = rating;
  const line = (n, v, k) => `<div><span>${n}</span><b>${v}</b><u><i style="width:${Math.round(Math.min(1, Math.max(.08, k)) * 100)}%"></i></u></div>`;
  $('gStats').innerHTML = line('Max speed', speed + ' km/h', (speed - 220) / 160) + line('Acceleration', accel.toFixed(2) + ' s', (4.6 - accel) / 2) + line('Power', hp + ' HP', (hp - 450) / 450) + line('Handling', grip.toFixed(2) + ' G', (grip - 1) / .85);
  const act = $('gAction');
  act.textContent = seen === save.car ? '✓ SELECTED' : own ? 'SELECT' : `BUY · ${c.price}`;
  act.className = seen === save.car ? 'done' : own ? '' : 'buy';
  $('gTray').hidden = !tray;
  $('gTray').innerHTML = tray === 'cars' ? CARS.map((x, i) => `<button class="carcard ${seen === i ? 'sel' : ''}" data-car="${i}"><b>${x.name}</b><small>${save.car === i ? '✓ Selected' : save.cars.includes(i) ? 'Owned' : x.price + ' coins'}</small></button>`).join('')
    : tray === 'paint' ? PAINTS.map(([n, col, cost], i) => `<button class="paint ${save.color === i ? 'sel' : ''}" data-paint="${i}" style="--c:${hex(col)}"><i></i><small>${save.owned.includes(i) ? n : cost + ' c'}</small></button>`).join('')
      : tray === 'up' ? Object.entries(UPGRADES).map(([k, [n, d]]) => { const l = up[k]; return `<div class="up"><b>${n} <u>${'●'.repeat(l)}${'○'.repeat(3 - l)}</u></b><small>${d}</small><button class="small" data-up="${k}" ${l >= 3 ? 'disabled' : ''}>${l >= 3 ? 'MAX' : upgradeCost(l) + ' coins'}</button></div>`; }).join('') : '';
  document.querySelectorAll('[data-tray]').forEach((b) => b.classList.toggle('sel', b.dataset.tray === tray));
  $('gTray').querySelector('.sel')?.scrollIntoView({ block: 'nearest', inline: 'center' });
}
const look = (i) => { seen = (i + CARS.length) % CARS.length; garage(); api.refreshPaint({ car: seen }); };
function records() {
  const s = save.stats;
  const tiles = [['Races', s.races], ['Wins', s.wins], ['Podiums', s.podiums], ['Stars', save.stars.reduce((a, b) => a + (b || 0), 0)], ['Top speed', Math.round(s.topSpeed) + ' km/h'], ['Drifted', (s.drift / 1000).toFixed(2) + ' km'], ['Wrecks', s.wrecks], ['Coins earned', s.earned]];
  $('statGrid').innerHTML = tiles.map(([n, v], i) => `<div class="stat" style="--d:${i * 30}ms"><b>${v}</b><small>${n}</small></div>`).join('');
  $('bestList').innerHTML = LEVELS.map((l, i) => `<div><span>${i + 1}. ${l.name} · ${l.sub}</span><b>${save.best[i] ? fmt(save.best[i]) : '--'}</b></div>`).join('');
}
function daily() {
  const { claimed, done } = dailyState();
  $('dayGrid').innerHTML = REWARDS.map((r, i) => `<div class="day ${i < done ? 'done' : ''} ${!claimed && i === done ? 'now' : ''}" style="--d:${i * 40}ms"><small>Day ${i + 1}</small>${icon(i === 6 ? 'gift' : 'coin')}<span>${i < done ? '✓' : '+' + r}</span></div>`).join('');
  $('streakText').textContent = `${done} day streak`;
  $('claim').textContent = claimed ? 'Come back tomorrow' : `Collect +${REWARDS[done]} coins`;
  $('claim').disabled = claimed;
}

const TABS = {
  Graphics: [['Quality', 'quality', [['auto', 'Auto'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High']]], ['Frame rate', 'fps', [['auto', 'Auto'], ['60', '60'], ['90', '90'], ['120', '120']]], ['Background soft focus', 'softFocus'], ['Motion blur', 'blur'], ['Camera shake', 'shake'], ['Show FPS', 'showFps']],
  Controls: [['Steering', 'controls', [['buttons', 'Buttons'], ['tilt', 'Tilt']]], ['Steering speed', 'sensitivity', [[0.7, 'Soft'], [1, 'Normal'], [1.35, 'Sharp']]], ['Steering assist', 'steerAssist'], ['Brake assist', 'brakeAssist'], ['Vibration', 'vibration']],
  Sound: [['Sound effects', 'sfx'], ['Effects volume', 'sfxVol', [[0.4, 'Low'], [0.7, 'Medium'], [1, 'High']]], ['Music', 'music'], ['Music volume', 'musicVol', [[0.35, 'Low'], [0.7, 'Medium'], [1, 'High']]], ['Race music', 'track', [['auto', 'Auto'], ['turbo', 'Turbo'], ['neon', 'Neon'], ['sunset', 'Sunset'], ['drift', 'Drift']]]],
  General: [['Crash damage', 'damage'], ['Game notifications', 'reminders']],
};
let tab = 'Graphics';
function settings() {
  const S = save.settings;
  $('tabs').innerHTML = Object.keys(TABS).map((t) => `<button data-tab="${t}" class="${t === tab ? 'sel' : ''}">${t}</button>`).join('');
  $('options').innerHTML = TABS[tab].map(([label, key, choices]) => `<div class="row"><span><b>${label}</b></span>${choices
    ? `<div class="seg">${choices.map(([v, n]) => `<button data-set="${key}" data-v="${v}" class="${String(S[key]) === String(v) ? 'sel' : ''}">${n}</button>`).join('')}</div>`
    : `<button class="switch ${S[key] ? 'on' : ''}" data-toggle="${key}" aria-label="${label}"><i></i></button>`}</div>`).join('')
    + (tab === 'General' ? `<div class="row"><button class="small" id="testNote">Test notification</button><button class="small" id="rsSettings">Reset settings</button><button class="small danger" id="rsProgress">Reset progress</button></div><div class="row"><small>Apex Rush 1.0 · graphics, models, sounds and music are made in code for this game.</small></div>` : '');
}

export function results({ place, stars, reward, times, bestLap, unlocked, hasNext, story: tale, ok = place <= 3 }) {
  show('results'); $('flash').classList.remove('show');
  $('rGoal').textContent = tale ? (ok ? '✓ ' : '✗ ') + tale.line : '';
  talk($('rTalk'), tale?.talk || []);
  $('next').textContent = tale ? 'Next event ▶' : 'Next race ▶';
  $('rTitle').textContent = tale ? tale.title : place === 1 ? 'YOU WIN!' : `FINISHED ${['', '1ST', '2ND', '3RD', '4TH', '5TH', '6TH'][place]}`;
  $('rStars').innerHTML = [0, 1, 2].map((i) => `<i class="${i < stars ? 'on' : ''}" style="animation-delay:${.3 + i * .35}s">★</i>`).join('');
  $('rTable').innerHTML = times.map((t, i) => `<tr class="${t.me ? 'me' : ''}"><td>${i + 1}</td><td>${t.name}</td><td>${t.out ? 'Out' : fmt(t.time)}</td></tr>`).join('');
  $('rBest').textContent = bestLap ? `Best lap ${fmt(bestLap)}` : '';
  $('next').hidden = !hasNext;
  const start = performance.now();
  (function count() { const f = Math.min(1, (performance.now() - start) / 1200); $('rCoins').textContent = `+${Math.round(reward * f)} coins`; if (f < 1) requestAnimationFrame(count); else coinSound(); })();
  for (let i = 0; i < stars; i++) setTimeout(() => beep(660 + i * 220, .3), 300 + i * 350);
  setTimeout(() => api.resultMusic(ok), 200);
  if (unlocked) setTimeout(() => toast('New race unlocked', LEVELS[save.unlocked].name + ' · ' + LEVELS[save.unlocked].sub), 1500);
  if (ok) confetti();
}
function confetti() {
  for (let i = 0; i < 24; i++) {
    const c = document.createElement('i'); c.className = 'confetti';
    c.style.cssText = `left:${Math.random() * 100}%;background:hsl(${Math.random() * 360},90%,62%);animation-delay:${Math.random()}s;animation-duration:${2 + Math.random() * 2}s`;
    document.body.appendChild(c); setTimeout(() => c.remove(), 5200);
  }
}

let hudT = 0, ctx2d, bounds, mapKey;
const tagPos = { x: 0, y: 0 };
const ORD = ['1st', '2nd', '3rd', '4th', '5th', '6th'];
/** Position labels that ride above the rivals. */
function tags(camera, player, cars, order) {
  const box = $('tags');
  while (box.children.length < cars.length) box.appendChild(document.createElement('span'));
  [...box.children].forEach((el, i) => {
    const c = cars[i];
    let on = c && c !== player && !c.out && c.mesh.visible && c.mesh.position.distanceTo(camera.position) < 90;
    if (on) {
      const v = c.mesh.position.clone(); v.y += 1.75; v.project(camera);
      on = v.z < 1 && Math.abs(v.x) < .9 && Math.abs(v.y) < .8;
      tagPos.x = (v.x + 1) / 2 * innerWidth; tagPos.y = (1 - v.y) / 2 * innerHeight;
    }
    el.hidden = !on;
    if (!on) return;
    el.style.transform = `translate(${tagPos.x}px,${tagPos.y}px) translate(-50%,-100%)`;
    el.textContent = ORD[order.indexOf(c)];
  });
}
export function hud(dt, { camera, player, cars, order, level, raceTime, coins, fps, goal }) {
  tags(camera, player, cars, order);
  if (flashTimer > 0 && (flashTimer -= dt) <= 0) $('flash').classList.remove('show');
  if ((hudT -= dt) > 0) return;
  hudT = .08;
  $('pos').textContent = order.indexOf(player) + 1; $('posN').textContent = '/' + cars.filter((c) => !c.out).length;
  $('objective').textContent = goal || '';
  $('lap').textContent = level.type === 'knockout' ? 'KNOCKOUT' : `LAP ${Math.max(1, Math.min(level.laps, player.lap + 1))}/${level.laps}`;
  $('time').textContent = fmt(raceTime);
  $('speed').textContent = Math.round(player.speed * 3.6);
  $('gear').textContent = player.gear;
  $('needle').style.transform = `rotate(${-120 + Math.min(1, player.speed / 95) * 240}deg)`;
  $('progress').textContent = Math.round(Math.min(1, Math.max(0, player.progress / (level.laps * LENGTH))) * 100) + '%';
  $('nitrobar').style.width = player.nitro * 100 + '%';
  $('dmgbar').style.width = player.damage + '%';
  $('hcoins').textContent = `${coins} coins`;
  $('drift').textContent = player.driftRun > 8 ? `DRIFT ${Math.round(player.driftRun)} m` : '';
  $('fps').textContent = save.settings.showFps ? `${Math.round(fps)} fps` : '';
  ctx2d ||= $('mini').getContext('2d');
  if (mapKey !== samples[0]) {
    mapKey = samples[0];
    const b = samples.reduce((b, s) => [Math.min(b[0], s.p.x), Math.max(b[1], s.p.x), Math.min(b[2], s.p.z), Math.max(b[3], s.p.z)], [1e9, -1e9, 1e9, -1e9]);
    const k = 140 / Math.max(b[1] - b[0], b[3] - b[2]);
    bounds = (x, z) => [10 + (x - b[0]) * k + (140 - (b[1] - b[0]) * k) / 2, 10 + (z - b[2]) * k + (140 - (b[3] - b[2]) * k) / 2];
  }
  const g = ctx2d; g.clearRect(0, 0, 160, 160); g.lineJoin = 'round';
  for (const [w, col] of [[10, 'rgba(10,8,30,.6)'], [3, '#fff']]) {
    g.lineWidth = w; g.strokeStyle = col; g.beginPath();
    samples.forEach((s, i) => (i ? g.lineTo(...bounds(s.p.x, s.p.z)) : g.moveTo(...bounds(s.p.x, s.p.z)))); g.closePath(); g.stroke();
  }
  for (let i = cars.length - 1; i >= 0; i--) {
    if (cars[i].out) continue;
    g.fillStyle = '#' + cars[i].color.toString(16).padStart(6, '0'); g.strokeStyle = '#fff'; g.lineWidth = i ? 1.5 : 3;
    g.beginPath(); g.arc(...bounds(cars[i].x, cars[i].z), i ? 5 : 7, 0, 7); g.fill(); g.stroke();
  }
}

export function pause() { api.setPaused(true); show('pause'); }
function resume() { show('hud'); api.setPaused(false); }

function dial() {
  const svg = document.querySelector('#gauge svg');
  let out = '';
  for (let i = 0; i <= 40; i++) { const a = (-120 + i * 6) * Math.PI / 180, x = Math.sin(a), y = -Math.cos(a), r = i % 4 ? 42 : 38; out += `<line class="${i > 32 ? 'red' : ''}" x1="${x * r}" y1="${y * r}" x2="${x * 46}" y2="${y * 46}"/>`; if (!(i % 4)) out += `<text class="${i > 32 ? 'red' : ''}" x="${x * 31}" y="${y * 31}">${i / 4}</text>`; }
  svg.innerHTML = out;
}
export function init(a) {
  dial();
  api = a;
  for (const el of document.querySelectorAll('i[data-icon]')) el.innerHTML = `<svg viewBox="0 0 24 24">${ICONS[el.dataset.icon]}</svg>`;
  const touches = new Map();
  const retouch = () => {
    for (const k in input) input[k] = false;
    for (const k of touches.values()) if (k) input[k] = true;
    document.querySelectorAll('[data-k]').forEach((b) => b.classList.toggle('on', input[b.dataset.k]));
  };
  const under = (e) => document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-k]')?.dataset.k;
  addEventListener('pointerdown', (e) => { const k = under(e); if (k) { touches.set(e.pointerId, k); retouch(); } });
  addEventListener('pointermove', (e) => { if (touches.has(e.pointerId)) { touches.set(e.pointerId, under(e)); retouch(); } });
  for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, (e) => { touches.delete(e.pointerId); retouch(); });
  addEventListener('contextmenu', (e) => e.preventDefault());

  const go = (name) => {
    if (name === 'levels') levels();
    if (name === 'story') { chapter = STORY[save.story.unlocked].chapter; story(); }
    if (name === 'garage') { seen = save.car; tray = ''; garage(); }
    if (name === 'records') records();
    if (name === 'daily') daily();
    if (name === 'settings') { settingsFrom = current; settings(); }
    show(name);
  };
  const broke = (need, what) => { sound('error'); toast('Not enough coins', `${need} more needed${what ? ' for ' + what : ''}`); };
  const soundFor = (b) => {
    const d = b.dataset;
    if (b.classList.contains('back') || d.go === 'home' || b.id === 'quit' || b.id === 'rHome') return 'back';
    if (b.id === 'play' || b.id === 'bStart' || d.level || b.id === 'next' || b.id === 'again' || b.id === 'restart') return 'start';
    if (d.go) return 'open';
    if (d.toggle || d.set || d.tab) return 'toggle';
    if (d.car || d.paint || d.chapter || d.story) return 'select';
    return 'tap';
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    initAudio(); sound(soundFor(b));
    const d = b.dataset;
    if (current === 'garage' && d.go === 'home' && seen !== save.car) api.refreshPaint();
    if (d.go) go(d.go);
    else if (b.id === 'play') briefing(save.story.unlocked);
    else if (d.story) briefing(+d.story);
    else if (d.chapter) { chapter = +d.chapter; story(); }
    else if (b.id === 'bStart') api.startStory(briefed);
    else if (b.id === 'bBack') go('story');
    else if (d.level) api.startRace(+d.level);
    else if (b.id === 'pauseBtn') pause();
    else if (b.id === 'camBtn') api.cycleCam();
    else if (b.id === 'resume') resume();
    else if (b.id === 'restart' || b.id === 'again') api.restart();
    else if (b.id === 'quit' || b.id === 'rHome') { api.setPaused(false); api.goHome(); }
    else if (b.id === 'next') api.nextLevel();
    else if (b.id === 'back') { if (settingsFrom === 'pause') show('pause'); else show('home'); }
    else if (b.id === 'claim') {
      const { claimed, done } = dailyState(); if (claimed) return;
      save.streak = done + 1; save.lastDaily = day(); save.coins += REWARDS[done]; save.stats.earned += REWARDS[done]; persist();
      sound('buy'); toast('Daily reward', `+${REWARDS[done]} coins`); confetti(); daily();
    } else if (d.tab) { tab = d.tab; settings(); }
    else if (d.tray) { tray = tray === d.tray ? '' : d.tray; garage(); }
    else if (d.step) look(seen + +d.step);
    else if (b.id === 'gAction') {
      const cost = CARS[seen].price;
      if (seen === save.car) return;
      if (!save.cars.includes(seen)) { if (save.coins < cost) return broke(cost - save.coins, CARS[seen].name); save.coins -= cost; save.cars.push(seen); sound('buy'); toast('New car', CARS[seen].name); }
      save.car = seen; persist(); garage(); api.refreshPaint();
    } else if (d.car) look(+d.car);
    else if (d.paint) {
      const i = +d.paint, cost = PAINTS[i][2];
      if (!save.owned.includes(i)) { if (save.coins < cost) return broke(cost - save.coins); save.coins -= cost; save.owned.push(i); sound('buy'); }
      save.color = i; persist(); garage(); api.refreshPaint({ car: seen });
    } else if (d.up) {
      const cost = upgradeCost(save.up[d.up]);
      if (save.coins < cost) return broke(cost - save.coins);
      save.coins -= cost; save.up[d.up]++; persist(); sound('buy'); garage(); api.refreshPaint({ car: seen });
    } else if (d.set) {
      save.settings[d.set] = ['sensitivity', 'sfxVol', 'musicVol'].includes(d.set) ? +d.v : d.v; persist(); settings(); api.applySettings();
      if (d.set === 'track') api.previewMusic(d.v);
    } else if (d.toggle) {
      const k = d.toggle; save.settings[k] = !save.settings[k]; persist(); settings(); api.applySettings();
      if (k === 'reminders') { native.setReminders(save.settings[k]); if (!native.isApp) toast('Notifications', 'Phone reminders work in the installed app'); }
    } else if (b.id === 'testNote') { native.notify('Apex Rush', 'Your car is ready. Race now!'); toast('Apex Rush', 'Your car is ready. Race now!'); }
    else if (b.id === 'rsSettings') { resetSettings(); settings(); api.applySettings(); native.setReminders(save.settings.reminders); toast('Settings', 'Restored. Your progress is safe.'); }
    else if (b.id === 'rsProgress') {
      if (b.dataset.sure) { resetProgress(); api.refreshPaint(); toast('Progress', 'Cleared'); settings(); }
      else { b.dataset.sure = 1; b.textContent = 'Tap again to erase'; }
    }
  });
  window.onAndroidBack = () => {
    if (current === 'hud') pause();
    else if (current === 'pause') resume();
    else if (current === 'settings') $('back').click();
    else if (current === 'briefing') $('bBack').click();
    else if (['story', 'levels', 'garage', 'records', 'daily', 'help'].includes(current)) show('home');
    else if (current === 'results') { api.goHome(); }
    else return false;
    return true;
  };
  native.setReminders(save.settings.reminders);
  setTimeout(() => toast('Welcome to Apex Rush', save.stats.races ? 'Good to see you again, racer.' : 'Start with the story: your first race is ready.'), 700);
}
