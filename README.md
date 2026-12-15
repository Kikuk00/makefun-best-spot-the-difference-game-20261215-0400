[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Kikuk00/makefun-best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Kikuk00/makefun-best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

# SECOND LOOK: solve each postcard by day, then it returns at dusk — windows lit, lamps glowing, and a fresh set of changes hiding in the twilight. 24 postcards, 360 differences, 7 kinds of change, 3 hints a scene

Twelve postcards arrive from the same trip — a harbour at dawn, a market street, a coral
reef, a lighthouse cove. Solve each one by day, and it comes back at dusk: the same
place under a twilight sky, windows lit, lamps glowing, objects rearranged — and a
completely fresh set of changes hiding between the two pictures.

## How to play

- **24 postcards**: 12 morning scenes (Harbor Dawn, Forest Camp, Farm Morning, Autumn
  Park, Market Street, Desert Oasis, Snowy Village, Garden Tea Party, Mountain Cabin,
  Coral Reef, City Night, Lighthouse Cove), then the same 12 **returning at dusk**
  (Harbor at Dusk … Lighthouse Cove After Dark) with dusk palettes, lit windows and
  lamps, seeded repositioning/recolouring, and different difference sets. Every scene
  is drawn procedurally on canvas — no image files.
- Every postcard hides exactly **15 differences — 360 in all** — in 7 kinds: missing
  and extra objects, colour changes, moves, resizes, flips and pattern changes (lit
  windows, sail stripes, awning swaps, lamp glow, scarf colours). Each scene mixes
  2 missing, 3 colour, 2 pattern, 2 move, 2 extra, 2 resize and 2 flip, picked
  deterministically with spacing and contrast rules so every change is fair and visible.
- Timers tighten as you go: morning scenes run **210s → 190s → 170s**, dusk returns
  **190s → 170s → 150s**.
- **Click either postcard** to mark a difference: gold ring + check badge on both
  panels, particle burst, chime and floating points. Chain finds to grow the **combo**
  (100, 150, 200… points). A wrong click shakes the panel, buzzes and costs **5 seconds**.
- **3 hints** per scene (−75 pts) ring the neighbourhood of a hidden difference.
- Finish for 1–3 stars (72 in all) and a time bonus; run out of time and the remaining
  differences are revealed with dashed rings. Best stars persist between visits.
- Keyboard play: arrows/WASD move the reticle across both panels, Enter/Space marks,
  `H` hint, `P` pause, `R` restart, `M` mute, `?` help.
- Synthesized WebAudio sound (chimes, buzz, hint shimmer, fanfare, countdown ticks),
  fully offline, no network, no external assets.

## Run

Open `game/index.html` in a browser, or serve the folder statically.
Screenshot modes: `?shot=cover`, `?shot=dusk`, `?shot=menu`, `?shot=complete`;
`?scene=N` (1–24) starts scene N directly.

## Layout

- `game/src/scenes.js` — the 24 postcards as data (12 morning scenes, 12 dusk-return
  variants) plus the seeded 15-differences-per-scene picker
- `game/src/painters.js` — one procedural painter per object kind
- `game/src/renderer.js` — panel drawing, dusk wash, markers, particles, reticle
- `game/src/state.js` — marking, combo scoring, hints, stars
- `game/src/input.js` — pointer + keyboard reticle
- `game/src/audio.js` — synthesized sound bank
- `game/src/main.js` — HUD, menu, overlays, screenshot modes
