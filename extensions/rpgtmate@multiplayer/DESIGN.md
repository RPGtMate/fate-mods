# How it works

The multiplayer game is an extension (`docs/MOD_API.md` of the app, 2c). Without it, or with it turned off, the app is the plain character sheet and dice.

- There is no server. The GM's phone holds the game (`src/core/game.ts`): every action is a command that it checks, applies, saves and only then shows to the others. Each phone gets only what its player may know. A game with nobody else in it works the same.
- A character travels as a `Doc` (`src/core/doc.ts`): all its data but its number on this phone and its picture. The game knows only what `src/core/sheet.ts` reads, so any sheet mod works. Changes are found by comparing and each says what was there before, so an outdated one is refused instead of overwriting somebody's work.
- `src/own.ts` keeps the player's own characters in the app and in the game in step, both ways. Characters lent by the GM exist only in the game's view, so leaving the game takes them away.
- `src/net/`: long messages in parts, proof of who is who (HMAC over a per-game secret and the four digits of the connection), 30 seconds of reconnecting, commands that are done once even if sent twice.
- Rule sets (`src/rules.ts`) are sets of sheet mods: Fate Core, Accelerated, Condensed, Core or Condensed with approaches.
