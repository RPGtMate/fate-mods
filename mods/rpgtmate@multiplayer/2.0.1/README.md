# rpgtmate@multiplayer

One game of Fate on several phones next to each other, without a server or an account:
over the same Wi-Fi or over Bluetooth.

- The GM creates a game, the players join it. Everybody can have several characters,
  and the ones from the character list of the app can be used as they are.
- Two chats, in the game and out of it, with whispers in both.
- Rolls with the skills of the chosen character, invokes, and changes to a roll afterwards.
- NPCs that the GM can hide, show, or give to a player with the full sheet.
- A phone that lost the connection comes back to the same characters.
- Fate Core, Accelerated and Condensed, and Core with approaches. 30 languages.

Works only in an app with support for extensions (SDK 3.1) **and** with the Android part
that talks to other phones: <https://github.com/RPGtMate/fate>
(`android/app/src/main/java/com/sonder/fate_core/nearby`, described in `docs/NEARBY.md`).
Without that part, for example in a browser, a game can only be played on one device.

The SDK packages 3.1.0 are not on npm yet: to build the mod, take `packages/mod-types` and
`packages/mod-build` from that repository.

See `CHANGELOG.md` for release notes.
