# Forest Drive: off-road adventure

A free-roaming 4x4 driving game for the browser. One and a half kilometres square of forest,
mountain, river, bog and meadow, with no loading screens and nothing you have to do.

**The idea to play with:** weather is the difficulty setting. Rain raises the river, deepens the
mud and fills the ruts. Sun dries them out again. The same trail is a different drive an hour later.

## Play

Open `index.html`. It needs no server and no network connection. A browser with WebGL 2 is required.

To rebuild after changing anything in `src/`:

```sh
npm install
npm run build        # or: node tools/build.mjs --serve   (rebuilds and serves on port 5173)
```

| Action | Keyboard | Touch |
|---|---|---|
| Accelerate | W / Up | Drive |
| Brake, then reverse | S / Down | Brake |
| Steer | A D / Left Right | Arrows |
| Handbrake | Space | Hand brake |
| Camera (chase, close, dashboard) | C | Camera button |
| Reset to the trail | R | Reset button |
| Headlights | H | Headlight button |
| Pause | Esc | Pause button |

Gamepads work too. Three optional timed trials start when you drive through their gates, and eight
places are waiting to be found. Stop at the cabin or the camp to repair and rinse the car.

## How it is put together

| File | What it does |
|---|---|
| `src/main.js`, `game.js` | Start-up, the frame loop, trials, exploration, saving |
| `src/map.js` | The world as data: heights, trails, river, ground types, zones, places |
| `src/terrain.js` | Terrain chunks with levels of detail, layered ground material, wetness, puddles |
| `src/forest.js` | Trees, undergrowth and rocks: instancing, three mesh levels plus billboards |
| `src/vehicle.js`, `vehiclePhysics.js` | The SUV model, and its rigid body, suspension, tyres and gearbox |
| `src/mudPhysics.js` | Grip, drag, sinkage and roughness for each surface and wetness |
| `src/weather.js`, `dayNight.js` | Weather that wets and dries the world; sun, moon, sky and light |
| `src/reflections.js`, `effects.js`, `postProcessing.js`, `shading.js` | Water and planar reflections, spray, tracks and rain, bloom and grading, fog |
| `src/camera.js`, `controls.js`, `mobileControls.js`, `ui.js`, `audio.js` | View, input, interface, and sound synthesised with Web Audio |
| `src/structures.js` | Bridge, cabin, camp, signs and gates |
| `src/lite.js`, `undergrowth.js` | The phone renderer: light materials, shadows, merged car, plants placed as you drive |
| `src/performance.js` | Presets, device guess, adaptive quality |
| `tools/` | `build.mjs` bundles the game; `pack-assets.mjs` prepares textures and meshes |

`game.js` and `assets.js` are generated. The vehicle physics is written for this game rather than taken
from an engine: four spring-and-damper wheels on a rigid body, with a slip-based tyre model, at a fixed step.

## Graphics

Low, Medium and High can be changed at any time, and every effect has its own setting.

There are two renderers. **Desktop** uses full PBR materials, float targets and a post-processing chain.
**Phone** draws straight to the screen in one pass: grading happens inside each material, fog and headlights
are worked out per vertex, shadows come from small maps of tree cut-outs, static parts are merged, and
undergrowth is only sent to the GPU where the camera can see it. Phones and weak graphics chips get it
automatically and start on High. Switch under Graphics > Renderer, or add `#light` or `#full` to the address.

On the phone renderer the frame rate is held at an even 30 (60 is a setting). When frames run late it
lowers resolution first, then distant plants and trees, and brings them back when there is room.
Graphics > Show frame rate puts the live figure under the zone name.

Measured on a software renderer with a 780x360 phone screen, four driving scenes (not a real phone):

| | Median frame | Draw calls | Triangles |
|---|---|---|---|
| Desktop renderer, Low | 466 to 730 ms | 174 to 210 | 385k to 518k |
| Desktop renderer, High (forest scene only) | 8477 ms | 277 | 4.8M |
| Phone renderer, Low | 109 to 131 ms | 49 to 80 | 154k to 183k |
| Phone renderer, High | 276 to 335 ms | 61 to 89 | 270k to 348k |

These compare the renderers with each other. They do not predict frame rate on a given phone.

## Credits

- Plants, rocks, wood and ground scans: [Poly Haven](https://polyhaven.com) (CC0). Fir Tree 01,
  Tree Small 02, Fern 02, Grass Medium 01 and 02, Shrub 02, Nettle Plant, Dandelion 01, Tree Stump 01,
  Dead Tree Trunk, Dry Branches Medium 01, Boulder 01, Leafy Grass, Forest Ground 04, Rocky Trail 02,
  Sand 01, Mossy Rock, River Small Rocks, Grass Ground. By Rob Tuytel, Rico Cilliers, Charlotte Baglioni,
  Dario Barresi and others. Taken from the prepared copies in the
  [ThreeNative engine](https://github.com/ThreeNativeHQ/threenative-engine) (MIT) and reduced further here.
- [three.js](https://threejs.org) and its water normal map (MIT).
- [Saira Condensed](https://fonts.google.com/specimen/Saira+Condensed) by Omnibus-Type (SIL Open Font License).
- The SUV, structures and all sound are made in code for this game.
