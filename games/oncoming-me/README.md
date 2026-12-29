# Oncoming Me

A browser racing game. Drive eight laps from dawn to night; every lap you finish turns around
and drives back at you on the exact line you took. Open `index.html` in a browser to play. No
build step or server is needed.

- Steer: arrow keys or A/D. Slide: down, S or Shift. Boost: Space.
- P pauses, R restarts, M mutes. Touch controls and gamepads also work.

`game.js` holds the whole game. `three.iife.js` is a bundled subset of three.js r188 (MIT).
Models are built in code and sound is synthesised; the Overpass font loads from Google Fonts,
with a system fallback offline.
