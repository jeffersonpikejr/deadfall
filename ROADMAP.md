# DEADFALL — Roadmap

A living plan. Phases ship one at a time; each is playable. Dates are ship dates.

---

## ✅ Phase 1 — Cross-platform foundation (2026-07-10)
- Repo + GitHub Pages deploy; play in-browser on any device.
- Automatic **desktop vs. mobile** detection with live re-detection.
- Desktop scheme: WASD + **mouse twin-stick aim**, click/Space attack, E/right-click interact, Shift/Tab/M/Esc.
- Fixed the portrait-pause that froze desktop play; hardened input handling against synthetic-mouse and focus-loss bugs.

## ✅ Phase 2 — Performance + survival depth (2026-07-10)
- **Perf:** fixed the unbounded blood-decal leak (hard cap + viewport culling) that dropped framerate over a session.
- **Flashlight cone:** directional light thrown along your facing/aim, plus a small always-on personal glow. Night is darker and more tactical; the mouse aims the beam.
- **Inventory management:** per-item **DROP** (items land on the ground, retrievable via ✋/E), and a **SORT** toggle (type → name → count).
- **Luggage:** equippable bags (Fanny Pack +2, School Backpack +5, Duffel +8) in a dedicated bag slot that raise carry capacity from the base 12. Found in closets; you start with a fanny pack.

## ✅ Phase 3 — Barricading & safehouses (2026-07-11)
- **Planks** material — found in hardware/tool loot and **salvaged by breaking down looted furniture** (🔨 / `Q`).
- **Barricade** doors & windows: spend planks to nail on boards (up to 5), sharply raising the HP zombies must chew through. **Carpentry** (previously an unused skill) makes each board tougher and levels with use. **Tear down** your own boards (via ✋/E) to recover planks and reopen.
- **Claim a safehouse**: designate a cleared building as yours — it gets a **persistent stash** (deposit/withdraw beyond your backpack, accessed from the bag while inside) and is your save anchor. Permadeath preserved (no respawn).
- Contextual 🔨 build button on mobile; `Q` on desktop.

## ✅ Phase 4 — Under Siege (deeper safehouses, 2026-07-11)
- **Siege events** — when you hole up in your safehouse at night, the horde converges on it and assaults your barricades (wave scales with the day count). An **⚠ UNDER SIEGE ⚠** banner flags it; dawn breaks the assault and rewards Carpentry. The payoff loop for barricading.
- **Rest** — a **REST UNTIL DAWN** action in the safehouse bag passes the hours, healing HP and stamina while draining food/water — but a siege jolts you awake mid-rest.
- **Opt-in respawn** — a **New Game toggle** (default OFF, preserving permadeath). When on, dying at a claimed safehouse wakes you there with 40 HP; everything you were carrying drops as a recoverable death-cache where you fell (a corpse run). No safehouse = death is still final.

---

## ✅ Phase 5 — The Overhaul: a roguelite with a way out (2026-11-10)
Ships the old candidates **B (crafting)** and **C (objectives & narrative)**, plus most of the backlog, on a rebuilt world and renderer.

- **Controls** — dodge roll with invulnerability frames (`Space` / 💨 / `B`), hold-to-attack, two weapon slots with swap, reloads, quick-heal, throw-to-cursor, flashlight toggle, a desktop hotbar; on touch the attack button doubles as an aim stick (with auto-facing when you don't aim) plus a quick-action row; **full gamepad support** including menus; a pause menu with volume / screen-shake / damage-number settings; a smoothed look-ahead camera that zooms in on large screens.
- **Graphics** — the town is painted into cached tile chunks (textured ground, brick/siding/metal walls, 25 kinds of furniture, per-table containers, vehicles, fixtures); animated procedural sprites for the player and every infected type; **ray-cast line of sight** (you see only what you could see, light stops at walls, rooms stay hidden until opened); coloured light from the flashlight, fires, flares, streetlights and muzzle flash; particles, hit-stop, damage numbers, swing trails, dusk/dawn grading, storms with lightning.
- **Procedural generation** — a jittered-BSP street grid inside a ring road, optional river and bridges, districts by distance and noise, landmark compounds, lots, and multi-room furnished interiors; a connectivity pass that guarantees every building and story item is reachable. Map grew to 128×128.
- **Roguelike story** — ten origins; three seeded escape routes (**The Signal / The Long Road / The Line**) built on a shared objective chain with hold-out finales; five lore threads whose last page reveals a hidden cache; a journal and a per-run chronicle; win and death screens with score, epitaph and unlocks.
- **Loot** — five quality tiers, 17 affixes, 10 legendary uniques, tiered containers, locks (lockpick / crowbar / sledge), search time, car trunks (and alarms), zombie drops, supply airdrops; 16 melee weapons and 6 firearms with their own ammunition.
- **Crafting** — eight materials, 17 recipes (some bench-only), weapon and armor repair, spike traps, pipe bombs, noisemakers; four safehouse stations.
- **Progression** — character levels with a 1-of-3 perk draft (23 perks), escalating threat by day (tougher dead, elite modifiers, new types, the power failing, the hunting Alpha), and meta-progression that unlocks origins across runs.
- **AI** — a shared flow field: hunters path around walls, pick an opening and break it; brutes charge, spitters shoot, the Alpha rallies.
- Also: broken doors/windows can be re-boarded, containers keep what your pack can't hold, storms, a waypoint map, safehouse claim from the pack. **Save schema is now v4 — earlier saves are not carried over.**

---

## ✅ Phase 6 — The Living Town (2026-11-11)
Ships candidate **D (living town)** and **G (run modifiers & daily seed)**. Everything new is generated on its own random stream, so existing seeds build the same streets, story and opening horde as before, and Phase 5 saves keep loading (schema stays v4).

- **Survivors** — three or four per town, each hiding in a different building with a name, a role and sometimes a need (water, food, a bandage, painkillers). They call out when you pass and send up distress flares. One can follow you as a companion: they path with the same flow field the dead use, open doors, fight what gets close (the hunter shoots — loudly) and catch up if they fall behind. Settle them at the safehouse for a standing bonus: **medic** (daily patch-up; resting stops bleeding and sets bones), **mechanic** (daily weapon repair; counts as a workbench), **lookout** (weaker sieges), **cook**, **hunter**, **scavenger** (daily deliveries to the stash). They can die. Those with you or at home when you escape count toward your score and the ending.
- **The Peddler** — an armoured van that buys anything in your pack and sells ammunition, medicine, quality gear, a town map and tips on where people are hiding. Stock is rolled per day from the seed; prices follow item quality and condition.
- **Marauders** — three armed humans hold one building over a military crate. They aim (a visible line), commit, then fire; breaking line of sight or dodging beats the shot. You are warned before you walk in. Clearing them is optional and pays.
- **Town events** — herds that march the length of a main road (shown on the map), building fires that draw the dead, and survivor flares.
- **Run modifiers** — five stackable toggles on the origin screen, each raising the score multiplier: The Swarm, Lean Times, The Long Dark, Glass Bones, Hunted.
- **Daily Run** — one seed and one modifier per calendar day, with your best score for the day kept on the menu.
- **Also** — two new origins (Dispatcher, Smuggler) and two perks (Shepherd, Silver Tongue) tied to the new systems; two new items (adrenaline shot, town map); a People section in the journal.

---

## ✅ Phase 6.5 — Modeled Art (2026-12-22)
Every sprite the game used to draw with canvas shapes is now rendered from a 3D model built in 3D Builds. Nothing about play, towns or saves changes.

- **The dead** — nine ordinary infected (six walkers, two runners, a crawler) and all seven specials, each with its own body, clothes and gait, plus strike, knocked-down and corpse poses.
- **The living** — the player is stacked from layers, so every jacket, helmet, trousers and bag you wear shows; six survivor roles and two marauders have their own look. Held tools are models too.
- **The town** — ground, floors, walls, doors, windows and boards; 18 kinds of furniture and 14 kinds of container (closed, searched, locked); fixtures, six cars, wrecks, the tow truck, the Peddler's van and the rescue helicopter; trees, fences, lamps, and small litter and plants scattered by a stateless hash.
- **Icons** — food, medicine, materials, clothing, bags and tools in the pack, crafting, trade and quick slots.
- **Still drawn in code** — firearms, ammunition, bladed weapons and spears, spike traps, pipe bombs and molotovs.
- **Under the hood** — `art/` holds the models and a baker with no dependencies; the sheets (2.7 MB) are embedded, so `index.html` grew from about 0.4 to 3.9 MB and still loads nothing else. If a sheet fails to load, the old drawings are used.

---

## ✅ Phase 7 — More Ways Out (built 2026-11-13, joined with the modeled art 2026-12-22)
Ships most of candidate **F (more ways out)** with pieces of **H** and **I**. The new routes are chosen on a third random stream: towns, people and the Peddler are unchanged for every seed, about two seeds in five now roll one of the new routes, and saves written before this phase keep the route they started with.

- **The Last Bus** — a school bus parked near the school needs fuel and its keys, and it will not leave empty: at least two survivors must be following you or settled at your safehouse. Sound the horn, hold while everyone boards, drive. The first route built on the people rather than on parts.
- **The Sweep** — an army column clears the highway at first light on day 4 and every second day after. Scout the pile-up, build a signal pyre from six planks, survive until the window (05:00–10:00), light it and hold until the column reaches you. Miss the window and you wait two more days. The first route built on the clock: three nights, including the first boss.
- **Marauder raids** — leave the holdout standing and, from day 3, a party comes looking for you in the evening.
- **Residents defend** — survivors settled at the safehouse fight whatever gets inside, and can be hurt doing it.
- **The Howler** — from day 3. Everything near it moves a third faster while it stands; killing it staggers the pack.
- **The Brood Mother** — a second boss that takes turns with the Alpha: slow, births crawlers and spits in threes.
- **Also** — two origins (Bus Driver, Sentry) unlocked by escaping on the new routes; the hold/siege banner no longer overlaps the clock.
- **Modeled** — the Howler, the Brood Mother, the school bus (parked, then running with its door open), the signal pyre (the ring, the stack, the fire) and the army column's cargo trucks are 3D models like the rest.

---

## ✅ Phase 7.1 — Lighter kit (2026-12-22)
A balance fix from play: late in a run, good armor made you slow enough for the dead to catch.

- **The cause** — armor, a broken leg and a reload each cut your speed, and the cuts multiplied. In full riot gear on a splinted leg you sprinted at two thirds of normal, no faster than a late-game runner; on an unsplinted one, slower.
- **Armor weighs about half as much**, and Fitness carries part of it (5% per level). Pack Mule carries a quarter per rank. Sprint drain and footstep noise from armor fall with it.
- **Slowdowns no longer multiply** — only the worse of a bad leg and a reload counts on top of armor, and nothing takes you below 75% of full speed.
- **Broken legs** — milder, easing to nothing as a splinted leg mends, healed in one day instead of two, and sleep counts. Leg armor makes a break less likely, and a leg that has just mended holds for a day.
- **You can see it** — armor lists its weight, and the pack shows your pace and what is taking from it.

---

## ✅ Phase 8 — Deeper Companions (2026-12-22)
Ships candidate **I**. Someone at your side is now a person you direct, equip and bring along, not an escort.

- **Orders** — `T`, 📣 or a click of the right stick; the world waits while you choose. **Follow. Hold** — stay put and quiet; the dead pass them by. **Guard** — keep the ground around a post clear, going out to meet what comes. **Search this building** — they work through it a container at a time and come back with up to six finds (ten for the scavenger); they leave keys and notes for you and mark the spot, and leave locks unless they have a crowbar or the knack. Orders to someone far off have to be shouted, which is heard. Anyone with a gun can be told to hold fire. With Shepherd, each of the two can have their own orders.
- **Gear** — hand them any weapon, armor or ammunition from your pack. It shows on them, wears out as yours does, and you can take it back. With an empty gun they fall back on what they had. Residents at the safehouse can be armed too.
- **What they learn** — fights, searches and each morning they live through bring up to five levels; each lets you choose one of three from ten companion perks (Knows Locks, Watches Your Back, Draws Them Off, Not Today…).
- **Down, not gone** — someone with you who falls has 45 seconds for you to reach them and help them up, better with a bandage or first aid kit. If you don't, what they carried is left where they fell. A guard or searcher losing badly breaks off and comes back to you.
- **The dead** — they can now turn on a companion who hits them, instead of always walking past to you.
- Seeds are unchanged and earlier saves still load; companions in them start with no orders, gear or levels.

---

## ✅ Phase 9 — First Night (2026-12-22)
Ships candidate **K**: a guided opening for new players, and a balance pass.

- **Lessons** — ten steps taught in the real town, each waiting until you have done it: walk, search, arm yourself, read the note, find your way out, doors, the first fight, shelter, boards, rest. A ring marks the thing in the world and the button it is talking about, in the wording of whatever is in your hands (keys, touch or gamepad).
- **And nineteen more the first time they matter** — bleeding, a crowd, a gun pointed at you, a charge, the dark, a hold-out, a siege… Each comes once, ever. They replace the nine timed hints.
- **Only for someone new** — on by default when there is no run on record, off for everyone else. *Skip lessons* on the card, and a switch in the main and pause menus that also replays them.
- **A gentler first night, once** — in a first-ever guided run one walker comes to you alone, the first two sieges are 40% smaller, and the modifiers stay out of the way.
- **Hold-outs** — waves stop piling onto a crowd you are still fighting, riot dead come one at a time instead of a whole wave of them, and the Line, the Sweep and the Signal's second hold are shorter (65–70 seconds).
- **Sieges** — nights one to three send fewer; from night four they are as before.
- **Marauders** — their first shot takes longer, their aim line turns white when it is time to roll, and a hit starts lighter and grows with the days. Raids of three come from day 5, not day 2.
- **Prices and levels** — antibiotics cost a third less, a stack sold together loses nothing to rounding, and levels past six need a little less experience.
- **Play record** — each run keeps what hurt you, how every hold went and where you stood at each dawn, on your device only. *Copy play record* puts it on the clipboard. The game sends nothing.
- **How it was tuned** — on simulated runs, about 300 before and 300 after, not on real play yet. The play record is there so the next pass can use the real thing.
- Seeds are unchanged and earlier saves still load.

---

## 🔜 Phase 10 — candidate directions (pick one to focus)

**E2. Safehouse network** — claim **multiple** safehouses and **fast-travel** between them when the coast is clear; sieges that probe your weakest wall; more stations (garden, radio, watch post).

**H. Factions with memory** — a second trader who competes with the Peddler, survivors with their own requests and grudges, reputation that changes prices and who will follow you; marauders you can pay off instead of fight.

**J. The river** — docks, a boat route in towns that have a river, and flooding in storms.

**L. Balance from real play** — a second pass on prices, waves and damage, using the play records of real runs.

## 🧊 Backlog / smaller polish
- Vehicles (risk/reward: fast + very loud).
- Save slots and multiple concurrent seeds.
- Key rebinding; a colour-blind-friendly rarity palette.
- Music: a quiet generative score that tightens when you are hunted.

---

_Steering: tell me which Phase 10 letter (or backlog item) to build next, and I'll spec + implement it as the next phase._
