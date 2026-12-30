# Spark Circuit: design

The live game, updated so that players can beat level 8. The game is `src/game`;
everything outside it is the protected Tokies kit and is unchanged. The publisher rebuilds from `src/game` and ignores this file and `dist/`.

## Overview

A 3D wiring puzzle on a workbench on a rainy night. Pikachu stands on a battery at the left edge of a
board of square wire tiles; the player turns tiles until the spark reaches every bulb at once. One look
runs through it: oak, slate, copper and brass under a warm lamp, with cold moonlight through a wet window.
Yellow glow means live, pale blue means "you are here", red means the spark is where it must not be. Pink
and green belong to the two switches.

The kit draws the title, pause, settings, controls and end screens, the read-outs and the touch buttons.
The game draws the scene, and one thing over it: a card that names a level as it opens and rates it when
it is lit (`overlay.ts`).

## Levels

Eight boards, laid out by hand in `levels.ts`, each with its solved picture and its moves beside it.
"Trail" is how many steps a search takes to try every route, a rough measure of how much there is to
think through.

| Level | Board | Fewest turns | Trail | New idea |
| --- | --- | --- | --- | --- |
| 1 First light | 4x4 | 9 | 37 | the rule |
| 2 Two ways out | 5x5 | 14 | 186 | splitter |
| 3 All together | 6x5 | 17 | 280 | switch: one press turns every tile with its mark |
| 4 Shared work | 6x6 | 21 | 2,652 | two switches that share tiles |
| 5 One way street | 7x6 | 23 | 2,768 before the update, not counted again | diode; four routes light it, two of them in 23 turns |
| 6 Turning point | 7x7 | 30 | 5,653 | diodes turned by a switch |
| 7 Let it sleep | 8x7 | 39 | 12,043 | caged bulb that must stay dark |
| 8 Spark circuit | 8x8 | 45 | 67,684 before the update, not counted again | everything together; the hint gives the switch setting, and sixteen routes light it in 45 to 51 turns |

Score: up to 1,000 a level, 500 for lighting it and 500 less 20 for each turn over the fewest. A turn
that was undone does not count. No timer, no move limit, no way to fail.

A lit board earns three marks on its card for the fewest turns, two for up to 6 over, otherwise one. The
end screen counts the boards done in the fewest turns. The board behind the title (`SHOWCASE`) is lit
already and is not one of the levels.

## Colors

Theme handed to the kit (`gameDefinition.theme`, `src/game/index.ts`):

| Token | Value | Used by the kit for |
| --- | --- | --- |
| `accent` | `#ffcf33` | dot by the tagline, bar by the objective, edge of the Turn button |
| `ink` | `#fbf3e4` | read-outs over the scene |
| `surface` | `#1b120b` | backing behind the menus |

Card over the scene (`overlay.ts`): backing `rgba(20, 13, 9, 0.88)`, title `#fbf3e4`, second line and lit
marks `#ffcf33`. Worst case, over pure white: 12.8:1 for the title and 9.6:1 for the gold.

Scene materials. Each is a lit standard material with its own roughness and a generated bump map; the
unlit ones are glows, beads of light and the dark patches under things.

| Role | Value | Source |
| --- | --- | --- |
| Dark wire | `0xc27a48` copper | `parts.ts` `copper` |
| Live wire | emissive `0xff9a0c`, intensity up to 1.25, more as a solved board hops | `parts.ts`, `board.ts` |
| Lit bulb | emissive `0xffc53d`, halo `0xffb93a`, point light `0xffb84a` | `parts.ts`, `bench.ts` |
| Caged bulb | smoked glass `0x4a3f63` in a steel cage; lit, emissive `0xff2410`, halo `0xff3018`, smoke | `parts.ts`, `air.ts` |
| Round switch and its marks | `0xe0447f`, round studs; arcs `PINK` | `parts.ts`, `effects.ts` |
| Square switch and its marks | `0x86cc4a`, square studs; arcs `GREEN` | `parts.ts`, `effects.ts` |
| Diode arrow | `0xf1e8d2`; `0xd8281a` while the spark is held at its wrong end | `parts.ts` `paint`, `board.ts` |
| Marker | `0x3f8ea8`, emissive `0x52cdf5`; `0xff4a2a` for a moment when a press is refused | `marker.ts` |
| Turning tile, bolted tile | blue slate, near-black steel with four screws | `textures.ts` `tileFace` |
| Frame | dark rail `0x33302f`, brass corner straps `0xc9a45a` | `parts.ts` `rail`, `strap` |
| Pikachu | `0xf6bb12`, brown `0x8a4a1c`, cheeks `0xd9301c` | `pikachu.ts` |
| Bench, board | oak planks with pores and knots, green etched board | `textures.ts` `wood`, `boardFace` |

No state is shown by color alone. Live wires carry beads of light, bulbs gain a halo and ring a note,
switches differ in shape as well as color, a caged bulb has its cage, a diode its arrow and bar. The
read-outs give the numbers.

## Typography

The kit sets its own text: Rubik 400 to 800 on its screens, the system sans for read-outs. The card uses
Rubik as the kit loads it, falling back to the system sans:

| Text on the card | Wide | Upright | Short |
| --- | --- | --- | --- |
| Title, weight 800 | 32 px | 26 px | 22 px |
| Second line, weight 600 | 15 px | 13 px | 13 px |

A title too wide for the free area is set smaller until it fits. Words are sentence case, plain, and name
the control in use ("Drag to pick a tile, then tap Turn.").

## Read-outs

| Piece | Text |
| --- | --- |
| Objective | `Level 7 of 8: light 5 bulbs, keep 4 dark`, always showing |
| Counters | Bulbs lit, Kept dark (only on boards with cages), Turns, Score, in that order |
| Notice | what is new as a level opens, and on level 8 how to set the switches, said again when that board is restarted; why a press was refused; that a cage is lit or a diode is blocked; that every bulb is lit |
| Card | `Level 3 of 8` and the level's name for 2.2 s; then `Perfect`, `Well wired` or `All lit` with three marks and the turns taken, for 2 s |

## Layout

`framing.ts` holds one camera angle (56 degrees down; 62 on an upright phone) with a 32 degree lens. Every
frame it reads `kit.hud.layout()`, backs off until the board and Pikachu fit `free`, and slides the
picture to the middle of it. Margin: 22 px wide view, 8 px on phones.

| Kit shape | In play | Behind a menu |
| --- | --- | --- |
| `wide` | centred between the objective and the notice line | in the right 46% |
| `upright` | full width, above the action buttons; the tools move above and below the board | in the top quarter, above the panel |
| `short` | centred beside the action buttons | in the right 46% |

The card stands at the top middle of `free`, 16 px in on a wide view and 10 px on phones. If it cannot fit
it is not drawn.

One tile is one world unit. A board of any size fits without layout code. The bench is 112 units wide,
so its edge stays out of the picture when the 8x8 board is shown small behind a menu.

## Elevation and shapes

Heights are in `parts.ts`: board 0.2, tile face 0.38, wire 0.4. Tiles have rounded edges and a pale worn
rim, and lift slightly while they turn. The card has a 14 px radius and no border or shadow.

## Light and air

| Piece | Source | What it does |
| --- | --- | --- |
| Lamp | `bench.ts` | warm spot, casts the shadows; its pool widens with the board and dips a little as bulbs come on |
| Moonlight | `window.ts` | cold spot with a window for a slide: 12 panes, rain running down them, redrawn 15 times a second; far lightning every 40 to 80 seconds |
| Bulbs | `bench.ts` | point lights at the first bulbs that burn, and a halo at every one |
| Reflections | `bench.ts` `room` | a small dark room, warm panel above and cold window beside, made into `scene.environment` |
| Fog | `bench.ts` `haze` | starts just past the board and moves with the camera |
| Contact | `bench.ts` `patch` | a dark patch under everything that stands on the bench |
| Dust, steam, smoke, moth | `air.ts` | drift in the lamplight; the moth rests on the mug and circles a lit bulb |

| Quality | Bulb lights | Shadow map | Bloom | Edges | Dust | Rain on the panes |
| --- | --- | --- | --- | --- | --- | --- |
| high | 6 | 2048 | yes | 4 samples | 190 | moves |
| medium | 4 | 1024 | yes | none | 120 | moves |
| low | 2 | off (kit); darker contact patches | no | none | 60 | still |

The setting is read every frame, so it can change in the middle of a run.

## Components

| Piece | Source | Notes |
| --- | --- | --- |
| Rules | `rules.ts` | `Circuit`: `turn`, `undo`, `restart`, `flow`. `WAYS_IN` and `WAYS_OUT` per piece. No rendering |
| Levels | `levels.ts` | plan of the starting board, a second grid saying what holds each tile, solution and moves in comments |
| Board | `board.ts` | shows a `Circuit`; tiles light in the order the spark reaches them |
| Marker, cursor | `marker.ts`, `controls.ts` | steps on move, glides on look |
| Pikachu | `pikachu.ts` | idles, watches the marker, `cheer()` |
| Bench | `bench.ts` | lights, battery, lead; `arrange(layout, upright)` per level |
| Tools | `tools.ts` | soldering iron, mug, sketchbook, spool, screwdriver, loose bits, and a meter whose needle shows the share of bulbs lit |
| Effects | `effects.ts` | pools of electric arcs and rings of light |
| Card | `overlay.ts` | the only drawing on `kit.hud.canvas` |
| Music | `music.ts` | key, chords and motif for each level, from a seed; parts join as bulbs light |
| Sound | `sound.ts` | rain, hum, 14 effects placed left to right, the rising note for each bulb, the cheer; one limiter before `kit.audio.out` |

| Action | Keyboard and mouse | Touch | Controller |
| --- | --- | --- | --- |
| Pick a tile | WASD, arrows, mouse | drag | either stick |
| Turn | left click, F, Space | Turn | right trigger, A |
| Undo | right click, G | Undo | left trigger |
| Restart level | E | Restart | X |

Restart is a move too, so Undo takes it back.

## Motion

| Moment | Answer |
| --- | --- |
| Turn | tile lifts and turns, its contacts blink, the marker swells, a click |
| Switch | the same on every linked tile, arcs in the switch's color jump to each, all their marks flash, a heavier clunk |
| On a switch or its tiles | the marks of that switch glow, so the player sees what belongs together |
| Refused press | tile and marker shake, marker goes red, the notice says why |
| Diode blocked | arrow turns red and flickers, red sparks at its wrong end, a buzz |
| Cage lit | bulb burns red and shakes, a sour chord, "Kept dark" drops |
| Bulb lit | swell, sparks, a ring of light, a note higher for each bulb |
| Board lit | arcs leap to every bulb, live tiles hop in the order the spark went, the lights surge, the camera leans in, fanfare and cheer |
| Level opens | tiles drop in and clack, then the spark sets off |

With Reduce motion on, the drops, hops, arcs, flicker, lightning, loose-end sparks, camera lean, dust, moth,
rain and marker pulse and shake stop. Turning, lighting, rings of light and all sound stay.

## Do and don't

- To add a level, write a plan in `levels.ts` and set its fewest turns. Check it has a solution first.
- To add a piece, give it a `Kind`, its `WAYS_IN`, `WAYS_OUT` and `GLYPHS` in `rules.ts`, and its wire in `parts.ts`.
- Keep yellow glow for live things and red for a spark in the wrong place.
- Bolt down (dark tile, four screws) whatever does not turn by hand; put studs over the screws if a switch turns it.
- Place anything drawn over the view from `kit.hud.layout()`.

## Validation record

### This update: level 8

What was found. The live board could be solved, but only just. An exact search of `rules.ts` finds one wiring that
lights it, at one of the sixteen settings of its two switches. At the other fifteen the board cannot be lit, and
nothing in the game said so, so a player could work at an impossible board without knowing it.

What changed, in `src/game/levels.ts` and `src/game/index.ts`:

- The hint of the level now gives the switch setting: "Turn the switches first, until the marked diode points right and
  the middle wire of both marked splitters points up." It is said as the board opens and again whenever that board
  is restarted.
- Three loose bends (e1, f7, g7) are now splitters, each beside a choice of way. With the switches set, sixteen
  routes light the board in 45 to 51 turns, which all earn two or three marks.
- Everything else on the board is as it was: both switches, all their linked tiles, both bolted diodes, six bulbs,
  four cages. The old solution still works move for move and 45 is still the fewest turns, so scores mean what they did.

Node 24, headless Chromium with software WebGL. The clock was stepped and 3D draw calls were made only for
screenshots, so the runs check play, read-outs and layout, not speed.

| Check | Result |
| --- | --- |
| `npm run build` | publisher's source check clean, 21 files; build succeeds |
| `npx tsc --noEmit` | no errors |
| Exact search of the live level 8, no limit on turns, all sixteen switch settings | one solution |
| The same search of the new level 8 | solutions only at the setting the hint gives; the fewest turns is 45 |
| Level 8 from 2,000 scrambled boards, switches set as the hint says, then each of the sixteen routes in turn | solved every time; undo walks back exactly, restart gives the opening board |
| Full run, 8 levels, keyboard, 1280x720 | won; level 8 in 47 turns, 7,960 points |
| Full run by simulated controller, 1280x720, then Play again and a second full run | won twice; level 8 by the old solution in 45, 8,000 points |
| Full run by touch, 390x844 and 320x568 | won; level 8 in 45 by another route, 8,000 points |
| Full run by touch, 844x390, Reduce motion | won; level 8 in 51, 7,880 points |
| Full run by mouse drag with capture refused, 800x600 | won; level 8 in 46, 7,980 points |
| On levels 1 and 8 in every run: undo, undo at the start, restart, undo of a restart, pause and resume | each does what it says |
| The hint of level 8 | inside the view and clear of the objective, counters and buttons in every run; comes back on restart there and on no other level |
| Sound | the kit's peak meter reads above zero in every run |
| Requests off the page, page errors | none |
| `design-critic` probe on the export at 320, 390 and 1440 wide | 14 of 16; the two failures are in protected files, below |
| `items.json`, title, saved data | `items.json` is the same file; the title is unchanged; the game itself saves nothing |

Viewed as screenshots: level 8 as it opens at 1280x720 and 844x390, with the switches set at 1280x720, 390x844 and
320x568, lit at 1280x720 and 844x390; the title at 390 wide.

Better Interface review, of what the update changes: three tiles and one notice.

| Domain | Coverage | Finding |
| --- | --- | --- |
| Accessibility | hint in the kit's status line; every input reaches the new tiles; nothing depends on color, as the hint names the pieces by shape and says "marked" | Medium, fixed: the hint fades after 8 seconds and could not be read again; restarting the board repeats it (`index.ts:377`) |
| Layout | notice, board and controls at 1280x720, 800x600, 844x390, 390x844 and 320x568 | none |
| Writing | hint against the game's own words for its pieces | Low, fixed: a first draft opened with "The last board.", which the objective already says (`levels.ts:131`) |
| Typography | hint wraps in the kit's notice; eleven lines at 320 wide, five or fewer from 800 up | none open; the notice's width is the kit's |
| Colors | the new tiles use the slate and copper of every other splitter; no new color | none |
| UI | the new tiles turn, light and hop like the rest | none |

Not checked: captured mouse; 30 frames a second on a real graphics card (the board has the same number of tiles); sound
by ear (no sound code changed); a physical phone or controller; screen readers; whether people now find the level fair.

Open, in protected files, so not changed: `index.html` has no favicon, description, `og:title` or `og:image`, and
its static title is "Game" (the kit sets "Spark Circuit" at run time); the kit's title panel has both a border and a
shadow.

### The update before: level 5

Carried over from that update's own record and not run again.

What was found. The live board could be solved, but by one wiring only. An exact search of `rules.ts` finds
many ways to light three of the four bulbs and a single way to light all four. The near way round, along
`a3 a4 b4`, reached the middle bulb, ran into a bolted diode from behind, and had no way on.

What changed. The tile at column b, row 2 of `One way street` (`src/game/levels.ts`) is a splitter instead of
a straight wire. The solution that was there still works, move for move, and 23 is still the fewest turns, so
scores and marks mean what they did. The near way now works as well, also in 23 turns:
`c1 d1x2 f1 c2x2 e2 f2x2 b3 c3x2 f3x2 b4x2 c4 f4 c5x2 e5 f5 g5`. Two longer routes take 24 and 29. Every
route still has to go through the bolted diode the way it points.

Node 25, headless Chromium with software WebGL. The clock was stepped and 3D draw calls were made only for
screenshots, so these runs check play, read-outs and layout, not speed.

| Check | Result |
| --- | --- |
| `npm run build` | publisher's source check clean, 21 files; build succeeds |
| `npx tsc --noEmit` | no errors |
| Moves written in `levels.ts`, replayed in the rules | all 8 levels light in exactly their fewest turns |
| Exact search for the fewest turns | levels 1 to 7 of the live version and the new level 5 agree with `levels.ts`; level 8 is too large to search in full |
| Level 5 from 2,000 scrambled boards, each of the two shortest routes | solved every time, through undo and restart |
| Full run, 8 levels, keyboard, 1280x720, then Play again and a second full run | won twice, 8,000 points, 198 turns; level 5 by the near route, then by the first one |
| Full run by simulated controller, 1280x720 | the same; level 5 by the first route |
| Full run by touch, 390x844; and 844x390 with Reduce motion | the same; level 5 by the near route |
| Full run by mouse drag with capture refused, 800x600 | the same; level 5 by the near route |
| On level 5 in every run: undo, restart, undo of a restart, pause and resume | each does what it says |
| Requests off the page, page errors | none |
| Title screen at 320, 390 and 1440 wide | Play is on the first screen, nothing overflows sideways |
| `items.json`, title, saved data | `items.json` is the same file; the title is unchanged; the game itself saves nothing |

Viewed as screenshots: level 5 as it opens at 1280x720 and 844x390, half done at 390x844, solved at 1280x720; the title at 390x844.

Better Interface review. The update adds no text, color, control or screen, so each domain was checked for what
the new tile could disturb.

| Domain | Coverage | Finding |
| --- | --- | --- |
| Accessibility | every input can reach and turn the tile; live state still shown by beads and the count as well as color | none |
| Layout | board, card and read-outs at 1280x720, 390x844 and 844x390 | none |
| Writing | the level's hint and notices are still true | none |
| Typography | no text changed | none |
| Colors | the tile uses the same slate and copper as every other splitter; contrast not measured again | none |
| UI | the tile turns, lights and hops like the rest | none |

Not checked: the `design-critic` probe, which needs a local web server that this machine does not allow; captured
mouse; 30 frames a second on a real graphics card (the board has the same number of tiles and draw calls); sound
by ear (no sound code changed); a physical phone or controller; screen readers.

Open, in protected files, so not changed: `index.html` has no favicon, description, `og:title` or `og:image`, and
its static title is "Game" (the kit sets "Spark Circuit" at run time).

### Before both updates

Carried over from the first version's own record and not run again.

Node 24, headless Chromium with software WebGL. In the play tests the clock was stepped and 3D draw calls
were made only for screenshots, so they check play, read-outs and layout, not speed.

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | no errors |
| `npm run build` | publisher's source check clean, 21 files; build succeeds |
| Full run, 8 levels, by simulated controller, 1280x720 | won, score 8,000, 198 turns, 0 failures |
| Full run by captured mouse, 1280x720 | the same; run before the card's wipe was changed |
| Full run by touch drag and Turn button, 390x844 | the same |
| Full run by touch, 844x390, Reduce motion on | the same; run before the card's wipe was changed |
| Full run by mouse drag where capture is refused, 800x600 | the same; run before the last changes to looks and to the card |
| Full run by keyboard, 1280x720, viewed on level 8 and the end screen | won, score 8,000 |
| In every scripted run but the keyboard one | the card is inside the view and clear of every kit piece, twice a level; gone on the end screen; Play again and Quit to title work |
| Undo, undo at the start, restart, undo of a restart, refused press | each does what it says |
| Quality changed low, medium, high, low, high in play; view turned 960x540, 390x844, 844x390, 320x568 | play goes on, no errors |
| Two minutes with no input | nothing is lost |
| Sound rendered offline, 64 seconds, every effect | never silent; peaks between -17 and -4 dB; no clipping |
| Requests off the page, console | none, apart from three's shadow-type warning |
| Scene, level 1 to 8, high | 134,000 to 253,000 triangles, 284 to 584 draw calls with the shadow pass; every lit surface textured and reflecting |
| `design-critic` probe | 15 of 17. Run on a copy of the export that stops drawing after its first frame, as software drawing timed the probe out. The two failures are in protected files, below |

Viewed as screenshots: title, card, solved board at 1280x720, 390x844 and 844x390; levels 1, 3, 4, 7 and 8 and the end
screen at 1280x720; level 3 at 390x844; low quality; Reduce motion.

Better Interface review, all six domains by their core principles:

| Domain | Coverage | Finding |
| --- | --- | --- |
| Accessibility | reduced motion, state without color, touch targets (probe), notices in the kit's status line | Medium, fixed: a shaking hand could lose the tile after a click; the pointer now rests mid-tile (`controls.ts`, `presses`) |
| Layout | the three shapes, 320 and 960 wide | Medium, fixed: tools sat under the board's sides on upright phones, out of view (`tools.ts`, `stacked`). Low, fixed: a screw lay behind the score (`tools.ts`, `underReadouts`) |
| Writing | all strings | Low, fixed: the briefing ran to six lines on a phone and said two things twice (`index.ts`) |
| Typography | card in three shapes, probe | none open |
| Colors | states viewed, card contrast computed, probe on the title | Medium, fixed: glow washed out the marks near a cluster of bulbs (`picture.ts`, `board.ts`) |
| UI | states viewed | Medium, fixed: an old card could reappear on the end screen, because Chromium brought back an old canvas after a full clear; the card now wipes only what it covered (`overlay.ts`, `box`). Medium, fixed: bulbs lit while their tiles were still in the air (`board.ts`, `update`). Medium, fixed: smoke hung over the board on the first frame (`air.ts`) |

Open, in protected files, so not changed:

- `index.html` has no favicon, description, `og:title` or `og:image`, and its static title is "Game" (the
  kit sets "Spark Circuit" at run time).
- The kit's title panel has both a border and a shadow, which the probe counts as a fault.

Not checked: 30 frames a second on a real graphics card. There was none here. In software at 640x360 a
high-quality frame of level 1 took 1.7 times as long as in stage 2, and a low-quality one about as long
as stage 2 at high; the kit also lowers the resolution when frames run slow. Also not checked: a physical
phone or controller, screen readers, browser zoom, whether people find each level harder than the last, and
how the sound is heard.
