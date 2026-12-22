# DEADFALL

A single-file, top-down survival-horror roguelite. The town of Deadfall fell in a single night. Every run builds a different town from a seed, hides a different way out of it, and writes down how you did.

**▶ Play in your browser: https://jeffersonpikejr.github.io/deadfall/**

## The run

1. **Choose who you were.** Fourteen origins (three open, eleven earned) set your starting kit, skills and first perk.
2. **Wake up, search the house.** A note tells you which of five ways out this town has:
   - **The Signal** — power the radio tower, broadcast, and hold the school field for the helicopter.
   - **The Long Road** — find a battery, fuel and the keys for the tow truck at the garage (the keys are on a man who didn't make it).
   - **The Line** — three people each held one digit of the checkpoint gate code. Find all three.
   - **The Last Bus** — a school bus needs fuel and its keys, and it will not leave empty: bring at least two survivors, following you or settled at your safehouse.
   - **The Sweep** — an army column clears the highway at first light on day 4 (and every second day after). Build a signal pyre at the pile-up, stay alive until then, and light it when the engines come.
3. **Cross town for what the route needs**, come back, start it, and **hold out** while everything in Deadfall comes for the noise.
4. **Get out** — or don't. Either way the end screen reads your run back to you, scores it, and unlocks what you earned.

The town gets worse the longer you stay: tougher dead, elite variants, Howlers that drive the pack faster from day 3, the power failing, and bosses that hunt you by night — the Alpha first, then the Brood Mother, taking turns.

You are not the only one left. Survivors are hiding in the town, a trader works out of an armoured van, and one building belongs to people who will shoot you for your pack.

## Controls

The game **auto-detects your device** and swaps controls + UI to match, live.

### 🖥 Desktop (keyboard + mouse)
| Input | Action |
|---|---|
| `W` `A` `S` `D` / arrows | Move |
| Mouse | Aim (you face the cursor; the camera leans toward it) |
| Left click (hold) / `Enter` | Attack / fire |
| `Space` | **Dodge roll** — brief invulnerability, costs stamina |
| `E` / right click | Search · pick up · doors · climb windows · vault fences · use fixtures |
| `Q` | Build — barricade · re-board a broken opening · salvage furniture · claim safehouse |
| `R` | Reload |
| `1` `2` / `X` / mouse wheel | Weapon slots / swap |
| `H` | Quick heal — treats your worst wound with what you carry |
| `G` | Throw (lands at the cursor) |
| `F` | Flashlight on/off (off = harder to see, and to be seen) |
| `T` | Orders for whoever is with you — follow · hold · guard · search this building |
| `Shift` | Sprint (loud) |
| `Tab` / `I` / `B` · `C` · `J` | Pack · Craft · Journal |
| `M` | Map — click it to drop a waypoint |
| `Esc` / `P` | Pause — volume, screen shake, damage numbers, lessons, copy play record, save & quit |

### 📱 Mobile (touch, landscape)
Left thumb drives a floating stick. Right pad: **Attack** (hold to keep swinging, **drag to aim**; otherwise it auto-faces the nearest threat) · **💨 Dodge** · **✋ Search/Use** · **🏃 Sprint** · **🎒 Pack**, with a quick row for **swap · heal · throw · reload · light**, **📣 orders** when someone is with you, and a contextual **🔨 Build** button. Tap the minimap for the full map.

### 🎮 Gamepad
Left stick move · right stick aim · `RT` attack · `A` use · `B` dodge · `X` reload · `Y` pack · `LB` heal · `RB` swap · `LT` sprint · d-pad: map / build / throw / light · right stick click: orders · `Start` pause. Menus are fully navigable (d-pad + `A`/`B`, bumpers switch tabs).

## Systems

- **Lessons.** A first run teaches itself: ten steps in the real town, each waiting until you have done it, then a short card the first time something new happens to you. On by default only if you have never played; skip them on the card, or switch them on and off in the main and pause menus.
- **Procedural towns.** A ring road and a recursively split street grid, an optional river with bridges, districts (Downtown, Suburbs, Industrial Row, the Rural Fringe), and landmarks — police station, hospital, supermarket, school, church, fire station, garage, gas station, radio tower, army checkpoint, park. Buildings have furnished multi-room interiors. A final pass guarantees everything the story needs is reachable. Enter a seed to replay a town.
- **Line of sight.** You only see what you could actually see. Light doesn't pass through walls, and whatever is behind a closed door stays hidden until you open it. Night is dark: a flashlight cone, streetlights (until the grid dies), fire and muzzle flash are all you get.
- **Combat.** Melee arcs with knockdown, crits, cleave and hit-stop; firearms with magazines, reloads, spread and noise (pistol, revolver, SMG, shotgun, rifle, crossbow). Dodge through lunges and charges. Brutes charge and stun themselves on walls; spitters lob acid; screamers call the horde; bloaters burst into gas; Howlers speed up everything near them until you put them down.
- **Weight.** Heavy armor costs a little speed, stamina and quiet; Fitness and the Pack Mule perk carry part of it. A broken leg slows you until it is splinted and mends. The pack shows your pace and what is slowing you.
- **Loot.** Five quality tiers (Worn → Legendary), rolled affixes (*Serrated*, *Suppressed*, *Bite-proof*…) and ten named uniques. Better tiers in more dangerous places; safes need a lockpick, a crowbar or a sledge. The dead drop things. Supply drops fall from day 2.
- **Crafting.** Rags, tape, scrap, nails, powder and parts become bandages, molotovs, pipe bombs, noisemakers, spike traps, ammunition and repair kits. Some recipes need a workbench (hardware stores, garages, or your own).
- **Progression.** Skills grow with use; character levels grant a **perk draft** (pick 1 of 3, 25 perks). Meta-progression unlocks new origins across runs.
- **Survivors.** Three or four people are hiding in every town — some call out as you pass, some fire a distress flare. Help them (a few need water, food or a bandage first), then take one along as a fighting companion or settle them at your safehouse, where each role earns its keep: the **medic** patches you up, the **mechanic** repairs your weapon and counts as a workbench, the **lookout** weakens sieges, the **cook**, **hunter** and **scavenger** stock the stash every morning. Settled survivors fight for the house when the dead get in. Survivors who are with you or at home when you escape leave with you.
- **Companions.** Tell whoever is with you to follow, **hold** (stay put and quiet), **guard** (keep a spot clear; the dead they meet turn on them) or **search the building** and bring back what they find — keys and notes are left for you. Give them weapons, armor and ammunition; it shows on them and wears out. They learn from fights, searches and every morning they survive: up to five times, you choose one of three things they have picked up. If they go down you have 45 seconds to help them up.
- **The Peddler.** An armoured van parked somewhere in town buys almost anything and sells ammunition, medicine, gear, a town map and tips. His stock changes every morning.
- **Marauders.** One building is held by armed people. They aim before they fire — break line of sight, or roll when the line turns white — and they are sitting on military-grade loot. Leave them alone for long enough and they send a party looking for you.
- **Town events.** Herds migrate along the main roads (tracked on your map), buildings catch fire and pull the dead toward the smoke, and survivors send up flares.
- **Run modifiers & the Daily Run.** Five optional modifiers (*The Swarm*, *Lean Times*, *The Long Dark*, *Glass Bones*, *Hunted*) stack for a higher score multiplier. The **Daily Run** gives everyone the same town and modifier for the day and keeps your best score.
- **Safehouse.** Claim a building, barricade it, stash gear, rest until dawn — and survive the siege. Build stations: workbench, cot, rain collector, tripwire alarm. Optional **safehouse respawn** (off by default; permadeath is the default).
- **Story.** Lore threads scattered through the right buildings; finish one and a hidden cache appears on your map. The journal tracks objectives, notes and a chronicle of the run.
- **Play record.** Your last twenty runs keep what hurt you, how each hold-out went and where you stood at each dawn. It stays on your device; *Copy play record* puts it on the clipboard.
- Your run auto-saves; **Continue** resumes it from the menu. See [ROADMAP.md](ROADMAP.md) for what's next.

## Tech

Zero dependencies — one self-contained `index.html` (canvas rendering with cached tile chunks and a ray-cast visibility polygon, Web Audio synth SFX, `localStorage` saves). Deployed via GitHub Pages.

**Art.** Every character, prop, building piece, ground surface and most item icons are 3D models, built in 3D Builds and rendered to sprite sheets that are embedded in `index.html`. The models, scenes and tools are in [`art/`](art/README.md). Firearms, ammunition, bladed weapons, traps and explosives are the exception: they are drawn in code.

## Local development

Any static server works, e.g.:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```
