// Progress and settings, stored on the device.
export const DEFAULT_SETTINGS = { quality: 'auto', fps: 'auto', sfx: true, music: true, vibration: true, controls: 'buttons', sensitivity: 1, steerAssist: true, brakeAssist: true, blur: false, shake: true, damage: true, showFps: false, reminders: true, sfxVol: 1, musicVol: 0.7, track: 'auto', softFocus: true };
const fresh = () => ({ coins: 0, unlocked: 0, stars: [], best: [], car: 0, cars: [0], color: 0, owned: [0], up: { engine: 0, grip: 0, nitro: 0 }, lastDaily: '', story: { unlocked: 0, stars: [] }, streak: 0, stats: { races: 0, wins: 0, podiums: 0, wrecks: 0, topSpeed: 0, drift: 0, earned: 0 }, settings: { ...DEFAULT_SETTINGS } });
export let save = fresh();
try { const s = JSON.parse(localStorage.getItem('apexrush.save')); if (s) save = { ...fresh(), ...s, settings: { ...DEFAULT_SETTINGS, ...s.settings } }; } catch { /* first run */ }
export function persist() { try { localStorage.setItem('apexrush.save', JSON.stringify(save)); } catch { /* storage off */ } }
export function resetSettings() { save.settings = { ...DEFAULT_SETTINGS }; persist(); }
export function resetProgress() { const settings = save.settings; save = fresh(); save.settings = settings; persist(); }
