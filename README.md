[![make.fun bounty](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/Mrpotatooo-L/potato-valley-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/Mrpotatooo-L/potato-valley-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

Entered in the make.fun bounty [Make the best open world game](https://make.fun/bounty/best-open-world-game-20261224-0000).

# 🥔 Potato Valley

### A complete open-world adventure in one HTML file — no downloads, no server, no network.

![Potato Town and the Giant Potato statue](screenshots/1-potato-town.jpg)

> 🌇 The Harvest Festival starts at sundown — but the Golden Potato is still
> out at Sunfield Farm, the windmill has no flour, and the lighthouse lens is
> dark. Mayor Mabel needs a runner. **That's you.**

**Your first task is 20 metres away.** Follow the glowing golden route, grab
the ⭐ Festival Stars on your way, hop in the pickup truck, and light the
beacon before the party starts.

| 🗺️ 9 landmarks | 🚚 Drivable pickup | 🎯 6-step story quest | ⭐ 12 hidden stars | 🌇 Full day/night cycle |
|---|---|---|---|---|

## 📸 The valley

| | |
|---|---|
| ![Potato Town](screenshots/1-potato-town.jpg) **Potato Town** — bunting, market stalls and the crowned Giant Potato statue | ![The whole valley](screenshots/2-valley-map.jpg) **One seamless valley** — mountains, river, bridge, Mirror Lake and every landmark joined by roads |
| ![Coast road drive](screenshots/3-coast-road-drive.jpg) **Floor it** — 103 km/h down the coast road, dust flying, lighthouse ahead | ![Lighthouse at dusk](screenshots/4-lighthouse-dusk.jpg) **Festival saved** — the beam sweeps Mirror Lake under fireworks at dusk |

## 🎮 How to play

Open `game/index.html` in any desktop browser and click **Start exploring**.
Everything — art, music-box sound effects, the whole valley — is drawn and
synthesised in code on a canvas. Fully offline.

1. 🎩 **See Mayor Mabel** by the Giant Potato statue (20 m from spawn)
2. 🥔 **Collect the Golden Potato** at Sunfield Farm
3. 🌾 **Deliver it to Windmill Hill** for festival flour
4. 💎 **Gather a Glow Crystal** from Crystal Cave, across the river bridge
5. 🔭 **Take it to the Observatory** to be cut into a lens
6. 🗼 **Light the Beacon Point Lighthouse** — confetti, fireworks, free roam!

The HUD always shows your current task, its distance, a **compass arrow**
pointing at it, your ⭐ star count, and a live minimap. A pulsing beacon
pillar marks the objective from anywhere in the valley.

## 🕹️ Controls

| Input | Action |
|---|---|
| `W A S D` / arrow keys | Walk · drive & steer the truck |
| `Shift` | Run |
| `E` | Enter / exit the pickup truck |
| Mouse wheel | Zoom the camera |
| Mouse click | Drop a pin (shows on the minimap) |
| `M` | Open the big valley map |
| `N` | Sound on / off |

## ✨ Features

- **A real open world** — a 3200×2400 valley with snow-capped mountains, a
  river and plank bridge, Mirror Lake, forests, striped crop fields and a
  harbour. Potato Town, Windmill Hill, Sunfield Farm, Castle Ruin, Crystal
  Cave, the Observatory, the Old Watermill, Gull Harbor and Beacon Point
  Lighthouse are all reachable on foot and by vehicle, with collision for
  water, buildings and trees.
- **Two ways to travel** — walk/run with an animated character, footstep
  sounds and run-dust, or drive the potato-crate pickup: steering, reverse,
  dust trails, speed streaks, camera look-ahead, and faster driving on roads
  than cross-country.
- **Instant rewards** — 12 spinning ⭐ Festival Stars are sprinkled along the
  quest route; every pickup and completed task bursts with particles, a
  floating counter and a synthesized chime.
- **A guided quest chain** — six story tasks with dialogue banners, a glowing
  dashed golden route, a beacon pillar, distance readout, compass arrow,
  progress pips and a confetti-and-fireworks finale at the lighthouse.
- **A living world** — ten named villagers stroll their home turf, sheep
  graze, ducks circle the lake, butterflies flutter by day and fireflies
  glow at dusk, chimney smoke drifts, the windmill and watermill turn, and a
  sailboat bobs at the dock.
- **Day cycle** — dawn, noon, golden dusk and starry night; windows, plaza
  lamps and the lighthouse beam light up after dark.
- **Map & minimap** — landmarks, roads, river, lake, uncollected stars, quest
  target, your pin and a heading arrow; press `M` for the full labelled map.
- **Deterministic photo mode** — `game/index.html?shot=1..4` stages four
  fixed scenes (whole valley, Potato Town, coast-road drive, dusk finale)
  used for the entry screenshots above.

## 🗂️ Repository layout

- `game/index.html` — the entire game, self-contained and offline.
- `main.ts` — Node 22 entry builder: copies `game/` and `screenshots/` to
  `$MAKEFUN_OUTPUT_DIR` (or `/output`), verifies the game has no network
  references, and writes `dossier.json`.
- `vendor/makefun-game.ts` — the make.fun kit helper, unmodified.
- `screenshots/` — four real renders of the game (see `shots.json`).

## License

MIT — see [LICENSE](LICENSE).
