// The 12 cars: one real concept-car model, each with its own proportions, aero kit, livery and wheels.
export const CARS = [
  { id: 'comet', name: 'Comet GT', price: 0, power: 1, grip: 1, wing: 'gt', rims: 0xc7ccd3, calipers: 0xc8141c },
  { id: 'pebble', name: 'Vesper S', price: 500, power: .95, grip: 1.06, size: [.96, 1.02, .95], rims: 0xd8dbe0, calipers: 0x33363c },
  { id: 'brawler', name: 'Brawler V8', price: 900, power: 1.12, grip: .94, size: [1.03, 1.03, 1.05], wing: 'duck', stripes: true, rims: 0x23252a, calipers: 0xd8a200 },
  { id: 'regent', name: 'Regent Grand', price: 1100, power: 1.02, grip: 1.03, size: [1, 1.04, 1.06], wing: 'duck', two: 0x101216, rims: 0xe8ecf2, calipers: 0x33363c },
  { id: 'dumpling', name: 'Kestrel R', price: 1300, power: .93, grip: 1.12, size: [.95, .96, .97], wing: 'gt', two: 0xe9edf2, rims: 0xf0f0ea, calipers: 0x1283e0 },
  { id: 'breeze', name: 'Breeze Coupe', price: 1600, power: 1.04, grip: 1.08, two: 0xd5d8de, rims: 0x9aa1aa, calipers: 0x1283e0 },
  { id: 'fox', name: 'Gravel Fox', price: 1900, power: 1.07, grip: 1.12, size: [1.01, 1.08, .98], lift: .05, wing: 'gt', stripes: true, scoop: true, rims: 0xd8a84a, calipers: 0xc8141c },
  { id: 'ridge', name: 'Highway Patrol', price: 2200, power: 1.08, grip: 1.04, police: true, wing: 'duck', rims: 0x565a62, calipers: 0x33363c },
  { id: 'mule', name: 'Bison GTR', price: 2500, power: 1.14, grip: .98, size: [1.08, 1.03, 1.03], wing: 'big', two: 0x0c0c0f, rims: 0x3a3d44, calipers: 0xc8141c },
  { id: 'hopper', name: 'Dune Hopper', price: 2900, power: 1.09, grip: 1.14, size: [1.02, 1.1, .97], lift: .1, scoop: true, two: 0xc06a12, rims: 0x1d1f24, calipers: 0xf0b000 },
  { id: 'phantom', name: 'Phantom X', price: 3500, power: 1.18, grip: 1.08, size: [1.06, .93, 1.03], wing: 'gt', rims: 0x2a2c31, calipers: 0x39d0ff },
  { id: 'needle', name: 'Needle RS', price: 4500, power: 1.24, grip: 1.18, size: [1.09, .92, 1.05], wing: 'big', stripes: true, rims: 0xd8a84a, calipers: 0xc8141c },
];
