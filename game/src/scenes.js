// scenes.js — the twelve postcard scenes as data: palette, hero objects, differences.
// Every scene is drawn from this data twice; the right panel applies the diff mutations,
// so the two pictures are guaranteed near-identical except for the listed differences.
export const PANEL_W = 600;
export const PANEL_H = 500;

const h = (kind, x, y, s = 1, c = '#c65b4e', v = 0, flip = 0) => ({ kind, x, y, s, c, v, flip });
const miss = (i) => ({ type: 'missing', i });
const col = (i, c) => ({ type: 'color', i, c });
const move = (i, dx, dy) => ({ type: 'move', i, dx, dy });
const grow = (i, f) => ({ type: 'resize', i, f });
const flipD = (i) => ({ type: 'flip', i });
const pat = (i, v) => ({ type: 'pattern', i, v });
const extra = (o) => ({ type: 'extra', o });

export const SCENES = [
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
    ],
    diffs: [col(3, '#2a9d8f'), miss(13), pat(0, 0), move(11, -38, 18), extra(h('fish', 255, 462, 0.9, '#f4a261'))],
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
    ],
    diffs: [pat(4, 0), miss(6), col(9, '#e63946'), grow(7, 1.55), extra(h('duck', 360, 478, 0.85, '#ffffff'))],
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
    ],
    diffs: [pat(1, 1), col(5, '#f4a7c3'), miss(14), move(10, 42, 14), grow(4, 0.62)],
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
    ],
    diffs: [col(4, '#2a9d8f'), miss(8), pat(6, 1), flipD(12), extra(h('balloon', 205, 150, 0.9, '#7209b7'))],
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
    ],
    diffs: [pat(4, 0), col(5, '#7209b7'), miss(11), move(17, -44, 22), pat(2, 0),
      extra(h('duck', 262, 405, 0.8, '#ffffff')), grow(9, 1.5)],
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
    ],
    diffs: [col(3, '#e63946'), miss(15), pat(5, 0), flipD(6), move(9, 40, 16),
      extra(h('fish', 315, 462, 0.85, '#f4a261')), grow(4, 1.5)],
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
    ],
    diffs: [pat(0, 0), col(6, '#2a9d8f'), miss(10), pat(8, 0), move(12, -42, 18),
      extra(h('balloon', 455, 150, 0.85, '#e63946')), grow(7, 1.45)],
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
    ],
    diffs: [pat(5, 0), col(6, '#e9c46a'), miss(10), col(13, '#e9c46a'), flipD(12),
      extra(h('duck', 230, 488, 0.8, '#ffffff')), grow(9, 1.5)],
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
    ],
    diffs: [pat(0, 0), miss(13), col(10, '#e63946'), grow(17, 1.6), move(12, -40, 20),
      extra(h('balloon', 460, 175, 0.85, '#7209b7')), pat(7, 0), flipD(19), col(14, '#4a90d9')],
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
    ],
    diffs: [col(4, '#e63946'), miss(15), pat(6, 0), flipD(5), grow(13, 1.6),
      move(18, 42, -24), extra(h('fish', 255, 345, 0.8, '#2a9d8f', 1)), pat(0, 0), col(9, '#e9c46a')],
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
    ],
    diffs: [pat(0, 0), pat(7, 1), col(9, '#2a9d8f'), miss(8), move(19, -44, 24),
      grow(10, 1.5), extra(h('balloon', 118, 175, 0.85, '#2a9d8f')), flipD(13), col(2, '#8a5a7d')],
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
    ],
    diffs: [pat(0, 0), col(3, '#2a9d8f'), miss(15), pat(1, 0), move(10, 42, 18),
      grow(19, 1.6), extra(h('fish', 255, 425, 0.85, '#f4a261', 1)), flipD(11), pat(7, 0)],
  },
];

const FLYING = new Set(['bird', 'fish', 'balloon', 'kite']);
export function objectCenter(o) {
  return { x: o.x, y: FLYING.has(o.kind) ? o.y : o.y - 34 * o.s };
}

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

export function sceneTime(index) { return index < 4 ? 120 : index < 8 ? 90 : 75; }
export function sceneStars(index) { return index < 4 ? 1 : index < 8 ? 2 : 3; }
export function diffLabel(d) {
  return { missing: 'Something vanished', extra: 'Something appeared', color: 'A colour changed',
    move: 'Something moved', resize: 'Something changed size', flip: 'Something flipped',
    pattern: 'A pattern changed' }[d.type] || 'A difference';
}
