# Auric Labyrinth

[![make.fun bounty](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/mayrenakaryaid-hue/auric-labyrinth/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/mayrenakaryaid-hue/auric-labyrinth/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)

A polished, self-contained maze game for the desktop browser. You are a
lantern-bearer lost in a navy-and-gold labyrinth: chart the dark as you go,
gather the golden shards hidden in dead-ends, and reach the glowing gate —
against the clock, with every step counted.

## Play

Open `game/index.html` in any desktop browser. That's it — no build step,
no network, no assets to download. Or validate, stage and serve it with
Node 22:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # validate + dossier
node main.ts --serve                                  # http://localhost:4173
```

## How to play

| Input | Action |
|---|---|
| `W A S D` / arrow keys | Move (smooth, with wall collision) |
| Mouse click | Walk to that corridor (pathfinding) |
| `Shift` | Sprint |
| `R` | Restart the run |
| `P` | Pause |

- **The maze** is procedurally generated (recursive backtracker with braided
  loops) from a displayed seed — every run is a new labyrinth.
- **The gate** glows at the far corner, pulses on the chart, and throws a
  beacon when you are near (or when you press *Reveal gate*).
- **The chart** (minimap) fills in as you explore; unexplored halls stay dark
  under fog-of-war lit only by your lantern.
- **The run is timed and counted**: live timer, step counter, shard tally and
  mapped percentage in the HUD; a win screen grades you ★–★★★ and remembers
  your best time per depth.
- **Three depths**: Apprentice 15×11, Adept 23×15, Master 33×21.
- **Sound** is synthesized live with WebAudio (shard chimes, footsteps, win
  arpeggio) — mutable, no audio files.

## Screenshots

Real captures of the running game live in `screenshots/`: a mid-run with
the chart filling in (the cover), a deep Master-depth run, an Adept run,
and the victory screen.

## Structure

```
main.ts               Node 22 entry: validates, stages game/ + screenshots/,
                      writes dossier.json
vendor/makefun-game.ts  make.fun's dossier library, copied from the kit unchanged
game/index.html       the entire game (HTML/CSS/JS, offline, zero dependencies)
screenshots/          real captures of the running game
LICENSE               MIT
```

Preview states used for the screenshots are built in:
`game/index.html?demo=mid|late|win&seed=12345&diff=0|1|2`.

## License

MIT — see [LICENSE](LICENSE). All art is drawn in code; all names and
visuals are original.
