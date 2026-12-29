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
| `src/performance.js` | Presets, device guess, adaptive resolution |
| `tools/` | `build.mjs` bundles the game; `pack-assets.mjs` prepares textures and meshes |

`game.js` and `assets.js` are generated. The vehicle physics is written for this game rather than taken
from an engine: four spring-and-damper wheels on a rigid body, with a slip-based tyre model, at a fixed step.

## Graphics

Low, Medium and High can be changed at any time, and every effect has its own setting. The game picks a
preset from the device on the first run, and adaptive resolution lowers the render size when frames run
late. Triangles drawn per frame were measured at about 0.3 to 0.6 million on Low.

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
