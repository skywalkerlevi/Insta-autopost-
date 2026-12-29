# Oncoming Me

A browser racing game. Drive eight laps from dawn to night; every lap you finish turns around
and drives back at you on the exact line you took. Open `index.html` in a browser to play. No
build step or server is needed.

- Steer: arrow keys or A/D. Slide: down, S or Shift. Boost: Space.
- P pauses, R restarts, M mutes. Touch controls and gamepads also work.

## Files

- `game.js`: track, handling, rules, sound and HUD.
- `world.js`: the scene. Road, town, trees, sea, sky, lighting, cars and camera effects.
- `assets.js`: generated pack of textures and packed models.
- `three.iife.js`: a bundled subset of three.js r188 and its Sky and post-processing add-ons (MIT).

## Credits

- Car: "Car Concept" by Eric Chadwick / Darmstadt Graphics Group, from the Khronos glTF Sample
  Assets, after a public-domain model by Unity Fan.
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changed here: simplified, parts and
  logos removed, repainted.
- Trees, leaf, bark, grass and dirt textures: [EZ-Tree](https://github.com/dgreenheck/ez-tree)
  by Daniel Greenheck (MIT). Water normals: three.js examples (MIT).
- All other textures are generated, and all sound is synthesised.
