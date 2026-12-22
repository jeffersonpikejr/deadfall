# Deadfall art

Every sprite in the game is baked from a 3D model. The models are 3D Builds (Partdown) files; the game itself stays one self-contained `index.html`.

| Path | What |
|---|---|
| `models/<group>/NAME.part.txt` | One solid each, in the Partdown language. Names are unique across all groups. |
| `scenes/*.mjs` | Which parts make each sprite, with their colors, patterns, places and poses. |
| `build.mjs` | Exports changed models to `mesh/NAME.stl` (git-ignored). Needs `CAD`, the 3D Builds command. |
| `bake.mjs`, `bake.html`, `baker.js`, `rig.js` | Renders the scenes in headless Chrome to `out/` (git-ignored). No packages to install. |
| `embed.mjs` | Writes the baked sheets into `index.html`, between the `ART` markers. |
| `assembly.mjs` | Sets out one or more sprites in rows as a 3D Builds assembly, to open, turn or change them there. |

## Changing a sprite

1. Edit the part or the scene.
2. `CAD=<cad> node art/build.mjs <group>` rebuilds the changed parts. Skip it if only the scene changed. `<cad>` is the command that a 3D Builds design comes with.
3. `node art/bake.mjs <job> --preview --out <folder>` draws a labeled sheet to look at.
4. `node art/bake.mjs <job>` bakes the final sheet to `out/`, and `node art/embed.mjs` puts everything in `out/` into the game. After a fresh clone, build and bake every group first, since `mesh/` and `out/` are not in git.

The game looks sprites up by name and frame, so keep both. A missing sprite is drawn in code instead.

## Opening sprites in 3D Builds

`node art/assembly.mjs OUT_DIR NAME WIDTH SCENE/SPRITE[:FRAME] ...` writes `NAME.asm.txt` and every part it uses to `OUT_DIR`, with the sprites in rows up to `WIDTH` mm long. For example:

    node art/assembly.mjs /tmp/set main 900 furniture/furn.sofa furniture/furn.counter:2

- It spaces the rows by the real size of each mesh, so build the group first.
- A figure's `.torso` or `.w` sprite gives the whole standing figure.
- Resized or recolored copies become `<part>_vN.part.txt`. A sculpted part takes only an even scale, so one stretched a lot is written as `<part>_vN.stl.txt` instead.
- `OUT_DIR.variants.json`, beside the folder, says which copy came from what. It is not part of the design.

## Conventions

- Models are in mm, z up, floor at z 0, **front toward -y**.
- **World props**: one 32 px tile is 128 mm, so `s: .25`. Real things are about 1:10. The view is from above with a slight lean, so tops show fully and fronts a little. The sun is in the north-west. `ground: true` bakes the shadow. Keep the footprint inside its tile (at most 112 mm wide) unless it spans several.
- **Figures** are chunky, about 117 mm tall, at `s: .4`. Each body part is its own solid with its origin at its joint: head at the neck, arm at the shoulder, forearm at the elbow, thigh at the hip, shin and shoe at the knee. Draw the left one; the right is its mirror image. `rig.js` holds the bones and poses. They are seen from straight above, so heads, hair, hats, shoulders, backs and hands carry the look.
- **Items** are icons: `view: 'item', fit: true, cell: [32, 32]`. They must read at 24 px, so use bold shapes and few parts.
- Paint keys on a placed part: `c`, `c2` colors; `pat` one of plain, wood (grain along x), cloth, plaid, camo, paint (chips to rust with `rust` 0 to 1), stripes, hair, skin, leather, hazard, leaf, tile; `grime` 0 to 1; `gloss`, `metal` 0 to 1; `blood` 0 to 1; `stain: [[x, y, z, radius]]` blood in the part's own mm; `emit: true` glows.
- Place keys: `at: [x, y, z]`, `rot: [x, y, z]` in degrees, `sc` scale, `mir` mirror.
- `wrap: [W, H, M]` makes a seamless tile; `raw: true` keeps the whole cell untrimmed.
- **People** are baked in layers (`humans.js`), so any jacket goes with any hat, bag and pose.
- Palette: weathered and muted, mid-tone rather than dark, since night and fog darken everything in play.

## What is not modeled

Firearms, ammunition, explosives, blades made as weapons (household knives and tools are fine), traps, and any part or replica of them are never modeled here, at any scale or in any style. The game draws those few in code, as before. Figures are modeled with empty hands.
