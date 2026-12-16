# Lantern Harbor — Twin Dusk

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/muherilobak-web/spot-diff-lantern-harbor/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/muherilobak-web/spot-diff-lantern-harbor/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A spot-the-difference game about twin pictures that almost agree. Three
hand-painted procedural scenes — a lighthouse harbor at dusk, a lantern-lit
night market, and a mountain station at dawn — each hide **12 differences**
between the left and right twin. Find them all before the light runs out.

![Lantern Harbor mid-game](screenshots/1-play.jpg)

## How to play

- Click a difference in **either** picture. A glowing ring marks it in both
  twins, the big Remaining counter drops, and the progress dots fill in.
- A wrong click costs **5 seconds** and breaks your combo, so click only
  when you are sure.
- Finding differences in quick succession builds a **combo** worth bonus
  points. Finishing with time to spare adds a time bonus.
- You get **3 hints** per scene. A hint rings one hidden difference in the
  left picture for a few seconds and costs 150 points.
- The timer turns red under 30 seconds. Win a scene to earn 1–3 stars based
  on wrong clicks, hints used, and time left, then move on to the next scene
  with your score carried over.

## Scenes

1. **Lantern Harbor** (3:00) — lighthouse beam, sailboats, harbor houses, a
   dock cat, and a sun that cannot decide its size.
2. **Night Market Row** (2:45) — fruit, noodle and sweets stalls under paper
   lanterns, with balloons, a bicycle, and two shoppers.
3. **Mountain Station Dawn** (2:30) — snowy peaks, the Dawn Line train, a
   station clock, and a visitor waiting by the tracks.

## Controls

| Input | Action |
| --- | --- |
| Mouse / touch click | Mark a difference in either picture |
| `H` | Use a hint |
| `R` | Restart the current scene |
| `M` | Mute or unmute the chimes |
| `1` / `2` / `3` | Jump to scene 1, 2, or 3 |

## Features

- Fully procedural Canvas 2D art — no image files, no downloads, works
  offline in desktop Chrome straight from `game/index.html`.
- Pulsing found-rings with check badges in both panels, a blinking hint
  ring, a red cross and panel shake on wrong clicks, and a red pulsing
  timer under 30 seconds.
- Gentle WebAudio chimes that rise with your combo (starts after your first
  click; `M` mutes).
- Score with combo bonuses and a time bonus, 1–3 star scene ratings, and a
  12-dot progress tracker.
- Source split by job: one file per scene, plus separate state, input,
  audio, HUD, and marker modules under `game/src/`.

## Run locally

Open `game/index.html` in a browser, or serve the folder:

```sh
node serve.ts
# then visit localhost:8080 in your browser
```

To rebuild the submission output (game, screenshots, and `dossier.json`):

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
