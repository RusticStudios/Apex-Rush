// Story mode: 6 chapters of 10 events each.
export const CHAPTERS = [
  { name: 'Home Streets', blurb: 'Your first licence, your father\'s old keys.', themes: ['day', 'day', 'sunset'], tracks: ['coast', 'pines', 'speed'],
    rival: { name: 'Vikram', car: 2, color: 0x1283e0 },
    intro: ['Meera: Your dad won his first cup on these streets. Ready?', 'You: I have his keys. That is a start.', 'Meera: Keys are easy. Corners are not.'],
    outro: ['Vikram: Lucky. The hills will not be so kind.', 'Meera: That was not luck. Pack your bags.'] },
  { name: 'Hill Trials', blurb: 'Narrow bends, morning mist, longer slides.', themes: ['fog', 'day', 'fog'], tracks: ['pines', 'ridge', 'valley'],
    rival: { name: 'Tara', car: 6, color: 0xd8182c },
    intro: ['Meera: Up here you drift or you crawl.', 'Tara: City driver? Try to keep my tail lights in sight.'],
    outro: ['Tara: You slide like you mean it. Watch the desert. It eats tyres.'] },
  { name: 'Desert Run', blurb: 'Heat, dust and very long straights.', themes: ['desert', 'desert', 'sunset'], tracks: ['dune', 'speed', 'mesa'],
    rival: { name: 'Kabir', car: 9, color: 0xf5b800 },
    intro: ['Meera: Save your nitro for the straights.', 'Kabir: Out here nobody hears you crash.'],
    outro: ['Kabir: Fine. The monsoon circuit is yours to drown in.'] },
  { name: 'Monsoon Cup', blurb: 'Wet tarmac. Brake early, steer softly.', themes: ['rain', 'rain', 'fog'], tracks: ['harbour', 'coast', 'valley'],
    rival: { name: 'Ananya', car: 3, color: 0xe9edf2 },
    intro: ['Meera: Rain makes heroes and scrap metal. Choose one.', 'Ananya: I have never lost in the wet.'],
    outro: ['Ananya: Never say never. The night league is watching you now.'] },
  { name: 'Night League', blurb: 'City lights, faster rivals, no mercy.', themes: ['night', 'night', 'night'], tracks: ['harbour', 'loop', 'mesa'],
    rival: { name: 'Zed', car: 10, color: 0x5a10e0 },
    intro: ['Zed: Nobody invited you.', 'Meera: His car is faster. His patience is not. Make him push.'],
    outro: ['Zed: The champion will enjoy breaking you.', 'Meera: Let her try.'] },
  { name: 'Apex Final', blurb: 'Every track, every weather, one crown.', themes: ['sunset', 'rain', 'night'], tracks: ['summit', 'ridge', 'loop'],
    rival: { name: 'Rhea', car: 11, color: 0x15151c },
    intro: ['Rhea: I drove against your father. He was better than you.', 'You: Then this is for both of us.'],
    outro: ['Rhea: Take the crown. You earned every corner of it.', 'Meera: He would have loved that drive.'] },
];
const PLAN = ['race', 'drift', 'time', 'race', 'coins', 'knockout', 'clean', 'time', 'race', 'duel'];
const TITLES = { race: 'Grand Prix', drift: 'Drift Trial', time: 'Against the Clock', coins: 'Star Hunter', knockout: 'Knockout', clean: 'Clean Drive', duel: 'Rival Duel' };
export const TYPE_ICON = { race: 'flag', drift: 'drift', time: 'clock', coins: 'star', knockout: 'bolt', clean: 'shield', duel: 'trophy' };

export const STORY = CHAPTERS.flatMap((ch, c) => PLAN.map((type, i) => {
  const k = c * 10 + i, hard = k / 59;
  const mirrored = (c + i) % 3 === 2;
  return {
    story: true, index: k, chapter: c, type, title: TITLES[type],
    track: ch.tracks[i % 3] + (mirrored ? '~m' : ''), theme: ch.themes[(i + c) % 3],
    name: `${ch.name} ${i + 1}`, sub: TITLES[type],
    laps: type === 'knockout' ? 9 : type === 'duel' || (c > 2 && i % 3 === 0) ? 3 : 2,
    bots: type === 'duel' ? 1 : type === 'knockout' ? 3 + (c > 2 ? 1 : 0) : type === 'race' || type === 'clean' ? Math.min(5, 3 + (c >> 1)) : 0,
    aLat: 10.8 + hard * 5 + (type === 'duel' ? .6 : 0), vmax: 47 + hard * 15 + (type === 'duel' ? 1 : 0),
    need: type === 'race' ? (i === 8 ? (c < 2 ? 2 : 1) : 3) : type === 'clean' ? 3 : 1,
    maxDamage: Math.round(60 - hard * 30),
    driftGoal: Math.round((180 + hard * 270) / 10) * 10,
    starShare: .3 + hard * .2,
    timeSlack: 1.25 - hard * .15,
    interval: 24,
  };
}));

/** One line telling the player what counts as winning. */
export function goalText(L) {
  if (L.type === 'race') return L.need === 1 ? 'Win the race' : `Finish in the top ${L.need}`;
  if (L.type === 'clean') return `Top 3 with damage under ${L.maxDamage}%`;
  if (L.type === 'duel') return `Beat ${CHAPTERS[L.chapter].rival.name}`;
  if (L.type === 'knockout') return `Last place drops out every ${L.interval}s. Be the last one left`;
  if (L.type === 'drift') return `Drift ${L.driftGoal} m before the finish`;
  if (L.type === 'coins') return `Collect ${L.starGoal || '…'} stars in ${L.laps} laps`;
  return L.timeGoal ? `Finish in under ${Math.floor(L.timeGoal / 60)}:${String(Math.floor(L.timeGoal % 60)).padStart(2, '0')}` : 'Beat the target time';
}
