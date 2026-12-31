const T = ['coast', 'pines', 'speed'], TH = ['day', 'sunset', 'night'], TN = ['Morning', 'Sunset', 'Night'], N = ['Castle Coast', 'Pine Hills', 'Sun Ring'];
export const LEVELS = TH.flatMap((theme, i) => T.map((track, j) => {
  const k = i * 3 + j;
  return { track, theme, name: `${N[j]}`, sub: TN[i], laps: k < 4 ? 2 : 3, bots: Math.min(5, 3 + Math.floor(k / 2)), aLat: 12 + k * .9, vmax: 53 + k * 1.9 };
}));
export const PAINTS = [['Race Red', 0xb8070d, 0], ['Sun Gold', 0xf5b800, 300], ['Ocean', 0x1283e0, 300], ['Pearl', 0xe9edf2, 500], ['Violet', 0x4a12b8, 700], ['Emerald', 0x14b877, 700], ['Obsidian', 0x15151c, 1200]];
export const UPGRADES = { engine: ['Engine', 'faster acceleration and top speed'], grip: ['Tyres', 'more grip in corners'], nitro: ['Nitro', 'stronger, longer boost'] };
export const upgradeCost = (lvl) => [250, 600, 1200][lvl];
