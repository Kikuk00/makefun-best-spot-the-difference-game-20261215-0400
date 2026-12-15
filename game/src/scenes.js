// scenes.js — twenty-four postcards: twelve solved by day, then the same twelve
// returning at dusk with lit windows, glowing lamps, rearranged objects and a fresh
// set of changes. Every scene hides exactly 15 differences (24 x 15 = 360), picked
// deterministically from the hero objects by the seeded picker below. The right
// panel applies the diff mutations to a copy of the heroes, so the two pictures are
// guaranteed near-identical except for the listed differences.
export const PANEL_W = 600;
export const PANEL_H = 500;
export const DIFFS_PER_SCENE = 15;

const h = (kind, x, y, s = 1, c = '#c65b4e', v = 0, flip = 0) => ({ kind, x, y, s, c, v, flip });

// The twelve morning postcards, as data: palette + hero objects.
const BASE_SCENES = [
  {
    name: 'Harbor Dawn', sub: 'Fishing boats waking up', biome: 'harbor', seed: 1103,
    sky: ['#ffd9a0', '#fff3d6'], far: '#e8a37c', mid: '#7fb6c9', ground: '#4e93ad', path: '#f2d49b',
    sun: { x: 492, y: 92, r: 34, c: '#ffb347' }, horizon: 318, water: true,
    heroes: [
      h('house', 92, 322, 0.95, '#f4e3c2', 1), h('house', 205, 318, 0.8, '#e8b4a0', 0),
      h('lighthouse', 538, 330, 0.78, '#d94f4f', 0), h('boat', 150, 402, 1.05, '#c65b4e', 1),
      h('boat', 372, 428, 1.25, '#3e7cb1', 0), h('boat', 505, 392, 0.8, '#e9c46a', 1, 1),
      h('lamp', 300, 356, 0.9, '#37505c', 1), h('barrel', 262, 368, 0.9, '#9a6a44'),
      h('barrel', 292, 372, 0.75, '#7d5636'), h('bird', 120, 110, 0.9, '#ffffff'),
      h('bird', 250, 78, 0.7, '#ffe8d6', 0, 1), h('bird', 400, 130, 0.8, '#ffffff'),
      h('sign', 62, 392, 0.9, '#8a5a3b', 1), h('cat', 330, 372, 0.85, '#e08a4c'),
      h('fence', 430, 356, 0.9, '#a9744f'), h('flowers', 180, 366, 0.9, '#e56b8c'),
      h('rock', 70, 452, 1, '#8d99ae'), h('duck', 455, 452, 0.9, '#ffffff'),
      h('bird', 185, 155, 0.75, '#ffe8d6', 0, 1), h('barrel', 478, 368, 0.75, '#8a5a3b'),
      h('rock', 210, 472, 0.8, '#7d8fa3'), h('fish', 330, 478, 0.8, '#e56b8c', 1),
    ],
  },
  {
    name: 'Forest Camp', sub: 'Tents under tall pines', biome: 'forest', seed: 2207,
    sky: ['#a8d8ea', '#eaf7ee'], far: '#7fb069', mid: '#5a9367', ground: '#3f7a4e', path: '#d9c08a',
    sun: { x: 88, y: 80, r: 30, c: '#ffd93d' }, horizon: 330,
    heroes: [
      h('pine', 70, 360, 1.25, '#2d6a4f'), h('pine', 150, 345, 1, '#40916c'),
      h('pine', 520, 355, 1.3, '#2d6a4f'), h('pine', 448, 340, 0.95, '#52b788'),
      h('tent', 215, 420, 1.15, '#e76f51', 1), h('tent', 405, 435, 1, '#f4a261', 0),
      h('mushroom', 110, 448, 1, '#d94f4f'), h('mushroom', 478, 462, 0.8, '#e9c46a'),
      h('lamp', 315, 430, 0.85, '#5a4632', 1), h('bird', 300, 105, 0.85, '#4a90d9'),
      h('bird', 385, 140, 0.7, '#e56b8c', 0, 1), h('bush', 70, 452, 1, '#40916c', 1),
      h('bush', 545, 448, 0.9, '#2d6a4f', 0), h('sign', 330, 368, 0.85, '#8a5a3b', 0),
      h('cat', 150, 470, 0.8, '#6c757d'), h('flowers', 255, 472, 0.95, '#ffd93d'),
      h('rock', 520, 405, 0.85, '#95a5a6'), h('tree', 300, 350, 0.9, '#74c69d', 1),
      h('bird', 205, 160, 0.7, '#ffd93d'), h('mushroom', 360, 478, 0.85, '#7209b7'),
      h('flowers', 470, 420, 0.8, '#e56b8c'), h('balloon', 455, 105, 0.8, '#e63946'),
    ],
  },
  {
    name: 'Farm Morning', sub: 'Barn, hay and early sheep', biome: 'farm', seed: 3311,
    sky: ['#ffe5b4', '#fff8e7'], far: '#a7c957', mid: '#8fbc5a', ground: '#6a994e', path: '#e6cc9a',
    sun: { x: 515, y: 78, r: 32, c: '#ffb703' }, horizon: 325,
    heroes: [
      h('house', 140, 360, 1.35, '#bc4749', 1), h('windmill', 475, 365, 1.15, '#e9e4d8', 0),
      h('tree', 320, 365, 1.1, '#588157', 1), h('haystack', 255, 445, 1, '#e9c46a'),
      h('haystack', 520, 452, 0.85, '#dda448'), h('sheep', 390, 452, 1, '#ffffff'),
      h('sheep', 455, 478, 0.85, '#f1fa8c', 0, 1), h('fence', 95, 452, 1, '#a9744f'),
      h('fence', 205, 458, 0.9, '#8a5a3b'), h('cart', 110, 478, 0.9, '#9a6a44', 1),
      h('bird', 230, 95, 0.8, '#ffffff'), h('bird', 360, 70, 0.65, '#ffe8d6', 0, 1),
      h('flowers', 330, 478, 0.9, '#e56b8c'), h('bush', 545, 400, 0.9, '#588157', 1),
      h('pumpkin', 285, 478, 0.9, '#e76f51'), h('lamp', 420, 405, 0.8, '#5a4632', 0),
      h('duck', 175, 425, 0.8, '#ffffff'), h('sign', 62, 405, 0.85, '#8a5a3b', 1),
      h('bird', 440, 140, 0.7, '#ffffff'), h('balloon', 150, 140, 0.85, '#e63946'),
      h('mushroom', 480, 420, 0.75, '#d94f4f'), h('flowers', 60, 480, 0.85, '#ffd93d'),
    ],
  },
  {
    name: 'Autumn Park', sub: 'Maple leaves and a kite', biome: 'park', seed: 4417,
    sky: ['#ffd6a5', '#fff1e0'], far: '#e5989b', mid: '#d98e6a', ground: '#b5654d', path: '#ecd3ac',
    sun: { x: 95, y: 85, r: 30, c: '#ff9e5e' }, horizon: 335,
    heroes: [
      h('tree', 95, 385, 1.3, '#e76f51', 1), h('tree', 250, 370, 1.05, '#f4a261', 0),
      h('tree', 505, 380, 1.25, '#d94f4f', 1), h('tree', 395, 360, 0.9, '#e9c46a', 0),
      h('kite', 330, 120, 1, '#e63946', 1), h('lamp', 175, 445, 0.95, '#37505c', 1),
      h('lamp', 455, 450, 0.9, '#37505c', 0), h('bench', 300, 462, 1, '#8a5a3b'),
      h('cat', 210, 478, 0.85, '#3d405b'), h('bush', 60, 462, 0.95, '#bc6c25', 1),
      h('bush', 550, 458, 0.9, '#9c6644', 0), h('bird', 150, 130, 0.75, '#6c757d'),
      h('bird', 470, 95, 0.7, '#495057', 0, 1), h('flowers', 390, 482, 0.85, '#ffd93d'),
      h('sign', 520, 425, 0.8, '#8a5a3b', 0), h('pumpkin', 120, 482, 0.85, '#e76f51'),
      h('fence', 300, 405, 0.85, '#a9744f'), h('mushroom', 430, 485, 0.75, '#d94f4f'),
      h('bird', 250, 185, 0.7, '#e56b8c'), h('balloon', 90, 195, 0.8, '#2a9d8f'),
      h('flowers', 140, 452, 0.85, '#e56b8c'), h('duck', 350, 486, 0.8, '#ffffff'),
    ],
  },
  {
    name: 'Market Street', sub: 'Stalls, awnings and bunting', biome: 'market', seed: 5521,
    sky: ['#a8dadc', '#fdf6e3'], far: '#e8b4a0', mid: '#d9a05b', ground: '#c98f5f', path: '#ecd3ac',
    sun: { x: 530, y: 72, r: 30, c: '#ffd93d' }, horizon: 345,
    heroes: [
      h('house', 88, 350, 1.05, '#f4e3c2', 1), h('house', 240, 342, 0.95, '#f2c6c2', 0),
      h('house', 398, 348, 1, '#cfe8d8', 1), h('house', 530, 340, 0.9, '#f9dcb8', 0),
      h('stall', 120, 452, 1.1, '#e63946', 1), h('stall', 300, 462, 1.15, '#2a9d8f', 0),
      h('stall', 478, 452, 1.05, '#f4a261', 1), h('lamp', 205, 438, 0.9, '#37505c', 1),
      h('lamp', 392, 440, 0.9, '#37505c', 0), h('barrel', 215, 478, 0.85, '#9a6a44'),
      h('barrel', 388, 480, 0.8, '#7d5636'), h('cat', 335, 398, 0.8, '#e08a4c'),
      h('bird', 160, 92, 0.8, '#ffffff'), h('bird', 330, 70, 0.65, '#ffe8d6', 0, 1),
      h('sign', 545, 415, 0.85, '#8a5a3b', 1), h('flowers', 55, 478, 0.9, '#e56b8c'),
      h('cart', 545, 478, 0.85, '#9a6a44', 0), h('balloon', 452, 140, 0.85, '#e63946'),
      h('bird', 455, 78, 0.7, '#ffffff'), h('balloon', 70, 150, 0.8, '#7209b7'),
      h('flowers', 455, 484, 0.85, '#ffd93d'), h('duck', 205, 398, 0.75, '#ffffff'),
    ],
  },
  {
    name: 'Desert Oasis', sub: 'Palms around still water', biome: 'desert', seed: 6637,
    sky: ['#ffd166', '#fff3d6'], far: '#e9b872', mid: '#e0aa6e', ground: '#d9a05b', path: '#7fc8bc',
    sun: { x: 100, y: 88, r: 36, c: '#ff8c42' }, horizon: 330, water: true,
    heroes: [
      h('palm', 105, 400, 1.25, '#2a9d8f'), h('palm', 500, 395, 1.2, '#21867a', 0, 1),
      h('palm', 405, 365, 0.9, '#2a9d8f'), h('cactus', 205, 445, 1.05, '#40916c', 1),
      h('cactus', 545, 455, 0.9, '#2d6a4f', 0), h('tent', 295, 405, 1, '#e76f51', 1),
      h('camel', 150, 478, 1, '#c68b59'), h('rock', 70, 470, 0.9, '#b08968'),
      h('rock', 470, 478, 0.85, '#9c6644'), h('bird', 285, 95, 0.8, '#ffffff'),
      h('bird', 390, 130, 0.65, '#ffe8d6', 0, 1), h('bush', 245, 475, 0.85, '#74a57f', 1),
      h('flowers', 350, 482, 0.85, '#e56b8c'), h('barrel', 345, 425, 0.8, '#9a6a44'),
      h('sign', 65, 415, 0.8, '#8a5a3b', 0), h('duck', 430, 445, 0.8, '#ffffff'),
      h('lamp', 215, 395, 0.8, '#5a4632', 1), h('mushroom', 520, 415, 0.7, '#e9c46a'),
      h('bird', 180, 150, 0.7, '#ffffff'), h('flowers', 110, 442, 0.85, '#ffd93d'),
      h('balloon', 480, 118, 0.8, '#e63946'), h('fish', 300, 478, 0.8, '#f4a261', 1),
    ],
  },
  {
    name: 'Snowy Village', sub: 'Warm windows, cold rooftops', biome: 'snow', seed: 7741,
    sky: ['#b8d4e8', '#eef6fb'], far: '#dbe9f4', mid: '#e8f1f8', ground: '#f4f9fc', path: '#cfe0ee',
    sun: { x: 520, y: 78, r: 28, c: '#fff3b0' }, horizon: 340,
    heroes: [
      h('house', 105, 375, 1.1, '#e8dcc8', 1), h('house', 275, 362, 0.95, '#d9c7e7', 1),
      h('house', 445, 372, 1.05, '#f2c6c2', 0), h('pine', 185, 400, 1.1, '#2d6a4f'),
      h('pine', 365, 395, 1, '#40916c'), h('pine', 545, 405, 1.15, '#2d6a4f'),
      h('snowman', 150, 472, 1.05, '#ffffff', 1), h('snowman', 480, 478, 0.85, '#ffffff', 0),
      h('lamp', 255, 452, 0.9, '#37505c', 1), h('lamp', 395, 455, 0.9, '#37505c', 1),
      h('cat', 320, 478, 0.8, '#3d405b'), h('bird', 140, 105, 0.75, '#e63946'),
      h('bird', 330, 80, 0.65, '#4a90d9', 0, 1), h('fence', 70, 455, 0.85, '#a9744f'),
      h('sign', 530, 452, 0.8, '#8a5a3b', 1), h('bush', 220, 478, 0.8, '#74a57f', 0),
      h('barrel', 415, 482, 0.8, '#9a6a44'), h('duck', 95, 488, 0.75, '#ffffff'),
      h('bird', 445, 120, 0.7, '#e9c46a'), h('barrel', 182, 452, 0.75, '#7d5636'),
      h('rock', 345, 472, 0.8, '#a8c0d8'), h('balloon', 240, 140, 0.8, '#7209b7'),
    ],
  },
  {
    name: 'Garden Tea Party', sub: 'Cake, teapots and roses', biome: 'garden', seed: 8843,
    sky: ['#cdeac0', '#fdf6e3'], far: '#95d5b2', mid: '#74c69d', ground: '#52b788', path: '#f2e3c6',
    sun: { x: 85, y: 78, r: 30, c: '#ffd93d' }, horizon: 335,
    heroes: [
      h('tree', 90, 385, 1.25, '#40916c', 1), h('tree', 515, 380, 1.2, '#2d6a4f', 1),
      h('tree', 300, 360, 0.95, '#74c69d', 0), h('table', 200, 462, 1.1, '#ffffff', 1),
      h('table', 405, 468, 1, '#f9dcb8', 0), h('umbrella', 200, 405, 1.05, '#e56b8c', 1),
      h('umbrella', 405, 412, 0.95, '#4a90d9', 0), h('flowers', 95, 475, 1, '#e63946'),
      h('flowers', 310, 485, 0.95, '#ffd93d'), h('flowers', 510, 478, 0.95, '#7209b7'),
      h('cat', 300, 440, 0.85, '#e08a4c'), h('bird', 190, 105, 0.8, '#4a90d9'),
      h('bird', 420, 85, 0.7, '#e56b8c', 0, 1), h('bush', 145, 430, 0.9, '#40916c', 1),
      h('bush', 465, 435, 0.85, '#2d6a4f', 0), h('lamp', 545, 455, 0.85, '#37505c', 0),
      h('fence', 300, 405, 0.85, '#e9e4d8'), h('mushroom', 60, 445, 0.8, '#d94f4f'),
      h('bird', 300, 152, 0.7, '#e63946'), h('balloon', 112, 152, 0.8, '#ffd93d'),
      h('mushroom', 472, 482, 0.8, '#7209b7'), h('bush', 58, 482, 0.8, '#52b788', 1),
    ],
  },
  {
    name: 'Mountain Cabin', sub: 'Pines, peaks and a porch', biome: 'mountain', seed: 9949,
    sky: ['#a8c8e8', '#eef6fb'], far: '#8fa8c8', mid: '#6a994e', ground: '#527a45', path: '#d9c08a',
    sun: { x: 520, y: 80, r: 30, c: '#ffd93d' }, horizon: 345,
    heroes: [
      h('house', 210, 400, 1.25, '#a9744f', 1), h('pine', 80, 420, 1.3, '#2d6a4f'),
      h('pine', 360, 405, 1.1, '#40916c'), h('pine', 480, 415, 1.25, '#2d6a4f'),
      h('pine', 555, 395, 0.95, '#52b788'), h('rock', 110, 478, 1, '#8d99ae'),
      h('rock', 440, 478, 0.9, '#95a5a6'), h('lamp', 310, 462, 0.9, '#5a4632', 1),
      h('barrel', 300, 425, 0.85, '#9a6a44'), h('barrel', 335, 430, 0.75, '#7d5636'),
      h('bird', 150, 95, 0.8, '#ffffff'), h('bird', 300, 70, 0.65, '#ffe8d6', 0, 1),
      h('bird', 430, 120, 0.7, '#ffffff'), h('cat', 255, 478, 0.85, '#6c757d'),
      h('flowers', 170, 485, 0.9, '#e56b8c'), h('sign', 390, 455, 0.85, '#8a5a3b', 1),
      h('fence', 520, 462, 0.85, '#a9744f'), h('mushroom', 70, 455, 0.8, '#d94f4f'),
      h('bush', 545, 478, 0.85, '#40916c', 1), h('duck', 365, 488, 0.8, '#ffffff'),
      h('bird', 520, 165, 0.7, '#ffe8d6', 0, 1), h('balloon', 215, 140, 0.8, '#e63946'),
      h('mushroom', 140, 442, 0.75, '#7209b7'), h('flowers', 468, 488, 0.85, '#ffd93d'),
    ],
  },
  {
    name: 'Coral Reef', sub: 'Fish drifting over coral', biome: 'reef', seed: 1051,
    sky: ['#1d7a9e', '#7fd1c8'], far: '#2a9d8f', mid: '#57b8a2', ground: '#f2d49b', path: '#e9c46a',
    sun: { x: 300, y: 40, r: 60, c: '#fff3b0' }, horizon: 415, water: true,
    heroes: [
      h('coral', 85, 472, 1.15, '#e56b8c', 1), h('coral', 240, 482, 1, '#f4845f', 0),
      h('coral', 430, 475, 1.1, '#7209b7', 1), h('coral', 545, 485, 0.9, '#e63946', 0),
      h('fish', 150, 150, 1.05, '#ffd93d', 1), h('fish', 320, 110, 0.9, '#f4845f', 0, 1),
      h('fish', 470, 180, 1, '#4a90d9', 1), h('fish', 230, 260, 0.85, '#e56b8c', 0),
      h('fish', 420, 300, 0.8, '#ffd93d', 1, 1), h('turtle', 330, 385, 1.05, '#40916c'),
      h('seaweed', 160, 480, 1.1, '#2d6a4f'), h('seaweed', 360, 485, 1, '#40916c'),
      h('seaweed', 510, 478, 0.9, '#2d6a4f'), h('starfish', 175, 488, 0.9, '#f4a261'),
      h('shell', 320, 490, 0.9, '#f9dcb8', 1), h('crab', 480, 488, 0.9, '#e63946'),
      h('rock', 65, 420, 0.9, '#5a7d8a'), h('rock', 555, 415, 0.85, '#527a8a'),
      h('fish', 90, 300, 0.75, '#7209b7', 0), h('fish', 540, 95, 0.7, '#e56b8c', 1, 1),
      h('fish', 160, 352, 0.8, '#06d6a0', 1), h('fish', 522, 252, 0.75, '#ffd93d', 0),
      h('seaweed', 298, 488, 0.9, '#2d6a4f'), h('shell', 92, 492, 0.8, '#f2c6c2', 0),
    ],
  },
  {
    name: 'City Night', sub: 'Lit windows and street lamps', biome: 'city', seed: 1153,
    sky: ['#1b2a4a', '#3d5a80'], far: '#2c3e63', mid: '#3a4a6b', ground: '#4a5568', path: '#ffd93d',
    sun: { x: 512, y: 82, r: 30, c: '#f4f1de', moon: true }, horizon: 390,
    heroes: [
      h('building', 85, 400, 1.2, '#5a6b8c', 1), h('building', 215, 405, 1.05, '#6b7fa3', 0),
      h('building', 345, 398, 1.25, '#4a5a7d', 1), h('building', 475, 402, 1, '#7d8fb3', 0),
      h('building', 555, 395, 0.85, '#5a6b8c', 1), h('lamp', 145, 468, 0.95, '#2b2d42', 1),
      h('lamp', 300, 472, 0.95, '#2b2d42', 1), h('lamp', 455, 468, 0.9, '#2b2d42', 0),
      h('cat', 215, 482, 0.85, '#e08a4c'), h('sign', 380, 460, 0.9, '#e63946', 1),
      h('tree', 60, 462, 0.9, '#2d6a4f', 0), h('tree', 540, 465, 0.85, '#40916c', 0),
      h('barrel', 330, 485, 0.8, '#7d5636'), h('bird', 150, 95, 0.7, '#a8c8e8'),
      h('bird', 300, 70, 0.6, '#8fa8c8', 0, 1), h('flowers', 120, 488, 0.85, '#e56b8c'),
      h('bench', 430, 488, 0.9, '#5a4632'), h('cart', 255, 488, 0.85, '#9a6a44', 1),
      h('bush', 500, 488, 0.8, '#2d6a4f', 1), h('balloon', 410, 150, 0.8, '#e63946'),
      h('bird', 455, 92, 0.65, '#a8c8e8'), h('balloon', 215, 138, 0.8, '#7209b7'),
      h('flowers', 368, 490, 0.8, '#ffd93d'), h('tree', 180, 468, 0.8, '#2d6a4f', 1),
    ],
  },
  {
    name: 'Lighthouse Cove', sub: 'Last light over the cove', biome: 'cove', seed: 1259,
    sky: ['#f7a072', '#fde2c8'], far: '#c97b6a', mid: '#7fb6c9', ground: '#4e93ad', path: '#f2d49b',
    sun: { x: 105, y: 105, r: 34, c: '#ff8c42' }, horizon: 325, water: true,
    heroes: [
      h('lighthouse', 490, 385, 1.25, '#d94f4f', 1), h('house', 120, 365, 1, '#f4e3c2', 1),
      h('house', 245, 355, 0.85, '#f2c6c2', 0), h('boat', 165, 445, 1.1, '#3e7cb1', 1),
      h('boat', 370, 465, 1.2, '#c65b4e', 0, 1), h('pine', 345, 375, 1, '#2d6a4f'),
      h('pine', 70, 395, 1.1, '#40916c'), h('lamp', 300, 410, 0.9, '#37505c', 1),
      h('rock', 545, 455, 1, '#8d99ae'), h('rock', 75, 472, 0.9, '#95a5a6'),
      h('bird', 220, 95, 0.85, '#ffffff'), h('bird', 350, 130, 0.7, '#ffe8d6', 0, 1),
      h('bird', 455, 80, 0.65, '#ffffff'), h('cat', 205, 400, 0.8, '#3d405b'),
      h('flowers', 150, 405, 0.9, '#e56b8c'), h('fence', 405, 400, 0.85, '#a9744f'),
      h('barrel', 265, 400, 0.8, '#9a6a44'), h('duck', 285, 475, 0.85, '#ffffff'),
      h('sign', 55, 430, 0.8, '#8a5a3b', 1), h('shell', 480, 488, 0.85, '#f9dcb8', 0),
      h('bird', 132, 162, 0.7, '#ffe8d6'), h('balloon', 300, 182, 0.8, '#e63946'),
      h('fish', 150, 486, 0.8, '#ffd93d', 1), h('shell', 342, 492, 0.8, '#f2c6c2', 1),
    ],
  },
];

// Dusk-return configuration per morning scene: new name, twilight palette, low sun
// (or moon). Heroes are repositioned/recoloured by seed and windows/lamps light up.
const DUSK = [
  { name: 'Harbor at Dusk', sub: 'The same harbour, lamps lit', seed: 7103,
    sky: ['#3b4371', '#f7a072'], far: '#8a5a6b', mid: '#4a6b8a', ground: '#33566e', path: '#e8b07c',
    sun: { x: 300, y: 272, r: 42, c: '#ff7b3f' } },
  { name: 'Forest Camp at Dusk', sub: 'Tent lights under dark pines', seed: 8207,
    sky: ['#2e3a67', '#e88ca0'], far: '#3f5a4a', mid: '#33503f', ground: '#274434', path: '#b89a6a',
    sun: { x: 468, y: 248, r: 36, c: '#ff9e5e' } },
  { name: 'Farm at Dusk', sub: 'Barn windows glowing', seed: 9311,
    sky: ['#4a3a6b', '#f2a65a'], far: '#5a6b4a', mid: '#4a5d3a', ground: '#3d4f30', path: '#c9a86a',
    sun: { x: 92, y: 258, r: 38, c: '#ff8c42' } },
  { name: 'Autumn Park at Dusk', sub: 'Lamps on, kite coming down', seed: 10417,
    sky: ['#3a2e5c', '#e87a5d'], far: '#7a4a5c', mid: '#6b4038', ground: '#54302a', path: '#c9a37c',
    sun: { x: 505, y: 255, r: 36, c: '#ff7b3f' } },
  { name: 'Market Street at Dusk', sub: 'Stalls closing, lamps lit', seed: 11521,
    sky: ['#2e3a67', '#f2a65a'], far: '#7a5a6b', mid: '#8a6a4a', ground: '#6e5138', path: '#d9b98a',
    sun: { x: 88, y: 262, r: 38, c: '#ff8c42' } },
  { name: 'Desert Oasis at Dusk', sub: 'Purple sky over still water', seed: 12637,
    sky: ['#3b2e63', '#ff8c69'], far: '#a86a4a', mid: '#96603e', ground: '#7d5233', path: '#4a8a8a',
    sun: { x: 300, y: 262, r: 44, c: '#ff6b35' } },
  { name: 'Snowy Village at Dusk', sub: 'Blue twilight, warm windows', seed: 13741,
    sky: ['#2e4470', '#c97b8a'], far: '#8fa8c8', mid: '#b8cce0', ground: '#d7e6f2', path: '#a8c0d8',
    sun: { x: 92, y: 252, r: 34, c: '#f4e3c2' } },
  { name: 'Garden Party at Dusk', sub: 'Cake by lamplight', seed: 14843,
    sky: ['#33406e', '#e88ca0'], far: '#3f6b52', mid: '#35604a', ground: '#2a4f3c', path: '#cbb083',
    sun: { x: 508, y: 250, r: 36, c: '#ff9e5e' } },
  { name: 'Mountain Cabin at Dusk', sub: 'Porch light in the pines', seed: 15949,
    sky: ['#2e3a67', '#f2a65a'], far: '#5c6b8f', mid: '#3f5d3a', ground: '#33502e', path: '#b89a6a',
    sun: { x: 96, y: 260, r: 38, c: '#ff8c42' } },
  { name: 'Coral Reef at Dusk', sub: 'Deeper blue, fish heading home', seed: 16051,
    sky: ['#0d3a56', '#2a7a8c'], far: '#1d6b63', mid: '#2a7a6b', ground: '#c9a86a', path: '#b89a5a',
    sun: { x: 300, y: 40, r: 60, c: '#e8d9a0' } },
  { name: 'City After Midnight', sub: 'More windows lit, moon up', seed: 17153,
    sky: ['#0d1526', '#24365c'], far: '#1d2a47', mid: '#26334f', ground: '#333f52', path: '#ffd93d',
    sun: { x: 105, y: 88, r: 36, c: '#f4f1de', moon: true } },
  { name: 'Lighthouse Cove After Dark', sub: 'The beam sweeps the cove', seed: 18259,
    sky: ['#1d2a52', '#7a4a6b'], far: '#6b4258', mid: '#3d5a75', ground: '#2c4a63', path: '#e8b07c',
    sun: { x: 105, y: 92, r: 28, c: '#f4f1de', moon: true } },
];

const FLYING = new Set(['bird', 'fish', 'balloon', 'kite']);
export function objectCenter(o) {
  return { x: o.x, y: FLYING.has(o.kind) ? o.y : o.y - 34 * o.s };
}

function seededRand(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// --- Difference picker -------------------------------------------------------
// Which mutation kinds visibly change pixels for which hero kinds (checked against
// painters.js): pattern toggles the painter's v variant (lit windows, sail stripes,
// awning swap, lamp glow, scarf colour...); flip needs an asymmetric silhouette;
// colour needs the painter to actually fill with o.c (the lamp painter does not).
const PATTERN_KINDS = new Set(['house', 'building', 'boat', 'lamp', 'stall', 'tent',
  'umbrella', 'table', 'lighthouse', 'windmill', 'fish', 'coral', 'snowman', 'cactus',
  'flowers', 'sign', 'cart']);
const FLIP_KINDS = new Set(['boat', 'bird', 'cat', 'duck', 'sheep', 'camel', 'turtle',
  'fish', 'palm', 'cactus', 'snowman', 'cart', 'house']);
const NO_COLOR_KINDS = new Set(['lamp']);
const VIVID = ['#e63946', '#7209b7', '#2a9d8f', '#ffd93d', '#ff7b00', '#4a90d9',
  '#e56b8c', '#06d6a0', '#f15bb5', '#00bbf9', '#ffffff', '#2b2d42'];
// 15 slots: 2 missing, 3 colour, 2 pattern, 2 move, 2 extra, 2 resize, 2 flip.
const QUOTA = ['missing', 'color', 'pattern', 'move', 'extra', 'resize', 'flip', 'color',
  'missing', 'pattern', 'move', 'color', 'resize', 'extra', 'flip'];

function rgb(hex) {
  return [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
}
function colorDist(a, b) {
  const [r1, g1, b1] = rgb(a), [r2, g2, b2] = rgb(b);
  return Math.hypot(r1 - r2, g1 - g2, b1 - b2);
}
function contrastColor(current, rand) {
  const far = VIVID.filter((c) => colorDist(c, current) >= 170);
  const pool = far.length ? far : VIVID;
  return pool[Math.floor(rand() * pool.length)];
}

function extraPool(scene) {
  if (scene.biome === 'reef') return ['fish', 'fish', 'starfish', 'shell', 'crab'];
  if (scene.water) return ['fish', 'duck', 'bird', 'balloon'];
  if (scene.biome === 'city' || scene.biome === 'snow') return ['balloon', 'bird', 'cat'];
  return ['bird', 'balloon', 'duck', 'cat', 'flowers', 'mushroom'];
}

function pickDiffs(scene, seed) {
  for (const minDist of [66, 58, 50, 42]) {
    for (let attempt = 0; attempt < 24; attempt++) {
      const rand = seededRand(seed + attempt * 7919 + minDist);
      const used = new Set();
      const centers = [];
      const diffs = [];
      const clearOf = (x, y, d) => centers.every((c) => Math.hypot(c.x - x, c.y - y) >= d);
      let ok = true;
      for (const type of QUOTA) {
        if (type === 'extra') {
          const pool = extraPool(scene);
          let placed = null;
          for (let t = 0; t < 60 && !placed; t++) {
            const kind = pool[Math.floor(rand() * pool.length)];
            const flying = FLYING.has(kind);
            const x = 58 + rand() * 484;
            const y = scene.biome === 'reef' && flying ? 80 + rand() * 250
              : flying ? 72 + rand() * 118 : 448 + rand() * 40;
            const c = objectCenter({ kind, x, y, s: 0.88 });
            const heroClear = scene.heroes.every((o) => {
              const hc = objectCenter(o);
              return Math.hypot(hc.x - c.x, hc.y - c.y) >= minDist - 6;
            });
            if (heroClear && clearOf(c.x, c.y, minDist)) {
              placed = h(kind, Math.round(x), Math.round(y), 0.88,
                contrastColor(scene.ground, rand), kind === 'fish' || kind === 'shell' ? 1 : 0,
                rand() < 0.5 ? 1 : 0);
            }
          }
          if (!placed) { ok = false; break; }
          const c = objectCenter(placed);
          centers.push(c);
          diffs.push({ type: 'extra', o: placed });
          continue;
        }
        // Hero-targeted mutation: shuffled candidates, first eligible + spaced wins.
        const order = scene.heroes.map((_, i) => i);
        for (let i = order.length - 1; i > 0; i--) {
          const j = Math.floor(rand() * (i + 1));
          [order[i], order[j]] = [order[j], order[i]];
        }
        let picked = null;
        for (const i of order) {
          if (used.has(i)) continue;
          const o = scene.heroes[i];
          if (type === 'pattern' && !PATTERN_KINDS.has(o.kind)) continue;
          if (type === 'flip' && (o.s < 0.8 || (!FLIP_KINDS.has(o.kind) && !(o.kind === 'sign' && o.v === 1)))) continue;
          if (type === 'color' && NO_COLOR_KINDS.has(o.kind)) continue;
          if (type === 'missing' && (o.s < 0.75 || o.kind === 'bird')) continue;
          const c = objectCenter(o);
          if (!clearOf(c.x, c.y, minDist)) continue;
          let d = null;
          if (type === 'missing') d = { type, i };
          else if (type === 'color') d = { type, i, c: contrastColor(o.c, rand) };
          else if (type === 'pattern') d = { type, i, v: o.kind === 'flowers' ? (o.v === 2 ? 0 : 2) : (o.v ? 0 : 1) };
          else if (type === 'flip') d = { type, i };
          else if (type === 'resize') d = { type, i, f: o.s >= 1.05 ? 0.62 : 1.5 };
          else if (type === 'move') {
            const dx = (o.x < 300 ? 1 : -1) * Math.round(38 + rand() * 10);
            const dy = Math.round((rand() * 2 - 1) * 16);
            if (o.x + dx < 42 || o.x + dx > 558) continue;
            d = { type, i, dx, dy };
          }
          if (d) { picked = { d, i, c }; break; }
        }
        if (!picked) { ok = false; break; }
        used.add(picked.i);
        centers.push(picked.c);
        diffs.push(picked.d);
      }
      if (ok && diffs.length === DIFFS_PER_SCENE) return diffs;
    }
  }
  throw new Error(`could not pick ${DIFFS_PER_SCENE} fair differences for ${scene.name}`);
}

// --- Dusk variants -----------------------------------------------------------
const LIT_AT_DUSK = new Set(['house', 'building', 'lamp', 'lighthouse', 'tent', 'sign', 'table', 'snowman']);
function duskShift(hex) {
  const [r, g, b] = rgb(hex);
  const f = (v, m) => clamp(Math.round(v * m), 0, 255).toString(16).padStart(2, '0');
  return `#${f(r, 0.98)}${f(g, 0.82)}${f(b, 0.7)}`;
}
function duskVariant(base, cfg) {
  const rand = seededRand(cfg.seed);
  const heroes = base.heroes.map((o) => {
    const flying = FLYING.has(o.kind);
    const m = { ...o };
    m.x = Math.round(clamp(o.x + (rand() * 2 - 1) * 17, 42, 558));
    m.y = Math.round(clamp(o.y + (rand() * 2 - 1) * (flying ? 15 : 5), flying ? 56 : 300, 492));
    if (rand() < 0.55) m.c = duskShift(o.c);
    if (FLIP_KINDS.has(o.kind) && rand() < 0.25) m.flip = m.flip ? 0 : 1;
    if (LIT_AT_DUSK.has(o.kind)) m.v = 1; // windows lit, lamps glowing, beam on
    return m;
  });
  return {
    ...base, name: cfg.name, sub: cfg.sub, seed: cfg.seed, dusk: true,
    sky: cfg.sky, far: cfg.far, mid: cfg.mid, ground: cfg.ground, path: cfg.path,
    sun: cfg.sun, heroes,
  };
}

const DAWN = BASE_SCENES.map((s) => ({ ...s, dusk: false, diffs: pickDiffs(s, s.seed * 7 + 1) }));
export const SCENES = [
  ...DAWN,
  ...BASE_SCENES.map((s, i) => {
    const v = duskVariant(s, DUSK[i]);
    // The dusk return must hide a genuinely fresh set: re-seed until at most 6 of
    // the 15 type:target pairs coincide with the morning original.
    const dawnKeys = new Set(DAWN[i].diffs.map((d) => d.type + ':' + (d.i ?? 'extra')));
    let diffs = pickDiffs(v, DUSK[i].seed * 13 + 5);
    for (let k = 1; diffs.filter((d) => dawnKeys.has(d.type + ':' + (d.i ?? 'extra'))).length > 6; k++) {
      diffs = pickDiffs(v, DUSK[i].seed * 13 + 5 + k * 104729);
    }
    return { ...v, diffs };
  }),
];
export const TOTAL_DIFFS = SCENES.reduce((sum, s) => sum + s.diffs.length, 0);

// Resolve each difference to a click target (centre + radius) for marking and hints.
export function resolveDiffs(scene) {
  return scene.diffs.map((d, idx) => {
    if (d.type === 'extra') {
      const c = objectCenter(d.o);
      return { ...d, idx, cx: c.x, cy: c.y, r: 40 };
    }
    const o = scene.heroes[d.i];
    const c = objectCenter(o);
    if (d.type === 'move') {
      return { ...d, idx, cx: c.x + d.dx / 2, cy: c.y + d.dy / 2, r: 52, ax: c.x, ay: c.y, bx: c.x + d.dx, by: c.y + d.dy };
    }
    return { ...d, idx, cx: c.x, cy: c.y, r: Math.max(36, 42 * o.s) };
  });
}

// Morning scenes get a little longer; dusk returns tighten as the set goes on.
const TIMES = [210, 210, 210, 210, 190, 190, 190, 190, 170, 170, 170, 170,
  190, 190, 190, 190, 170, 170, 170, 170, 150, 150, 150, 150];
export function sceneTime(index) { return TIMES[index]; }
export function sceneStars(index) { return Math.min(3, Math.floor(index / 6) + 1); }
export function diffLabel(d) {
  return { missing: 'Something vanished', extra: 'Something appeared', color: 'A colour changed',
    move: 'Something moved', resize: 'Something changed size', flip: 'Something flipped',
    pattern: 'A pattern changed' }[d.type] || 'A difference';
}
