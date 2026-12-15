[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Kikuk00/makefun-best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Kikuk00/makefun-best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

# Twin Postcards — 12 Scenes, 5–9 Differences Each, 3 Hints, 75–120s Timer, Combo Scoring, Wrong-Click −5s

Two postcards arrive from the same trip — almost twins. Somewhere between the original
and its copy, a cat vanished, a boat changed colour, a window went dark. Find every
difference before the clock runs out.

## How to play

- Pick one of **12 hand-built postcard scenes** (Harbor Dawn, Market Street, Coral Reef,
  City Night, Lighthouse Cove and more), each drawn procedurally on canvas — no image files.
- Scenes 1–4 hide **5 differences in 120s**, scenes 5–8 hide **7 in 90s**, scenes 9–12
  hide **9 in 75s**. Differences are missing/extra objects, colour changes, moves,
  resizes, flips and pattern changes (lit windows, sail stripes, awning swaps, lamp glow).
- **Click either postcard** to mark a difference: gold ring + check badge on both panels,
  particle burst, chime and floating points. Chain finds to grow the **combo**
  (100, 150, 200… points). A wrong click shakes the panel, buzzes and costs **5 seconds**.
- **3 hints** per scene (−75 pts) ring the neighbourhood of a hidden difference.
- Finish for 1–3 stars and a time bonus; run out of time and the remaining differences
  are revealed with dashed rings. Best stars persist between visits.
- Keyboard play: arrows/WASD move the reticle across both panels, Enter/Space marks,
  `H` hint, `P` pause, `R` restart, `M` mute, `?` help.
- Synthesized WebAudio sound (chimes, buzz, hint shimmer, fanfare, countdown ticks),
  fully offline, no network, no external assets.

## Run

Open `game/index.html` in a browser, or serve the folder statically.
Screenshot modes: `?shot=cover`, `?shot=reef`, `?shot=menu`, `?shot=complete`;
`?scene=N` starts scene N directly.

## Layout

- `game/src/scenes.js` — the 12 scenes as data (palette, objects, difference mutations)
- `game/src/painters.js` — one procedural painter per object kind
- `game/src/renderer.js` — panel drawing, markers, particles, reticle
- `game/src/state.js` — marking, combo scoring, hints, stars
- `game/src/input.js` — pointer + keyboard reticle
- `game/src/audio.js` — synthesized sound bank
- `game/src/main.js` — HUD, menu, overlays, screenshot modes
