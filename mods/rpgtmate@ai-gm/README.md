# rpgtmate@ai-gm

Two buttons for the GM of a game in `rpgtmate@multiplayer`:

- **Recap** of what happened, made from the in-game chat. Whispers and hidden rolls
  are never sent to the AI.
- **NPC ideas**: a name, two aspects, a manner and a wish. The strength is chosen by
  the GM and follows the rules. The NPC is hidden from the players at first.

Needs `rpgtmate@multiplayer`, `rpgtmate@ai` and one of the mods that answer: `rpgtmate@ai-phone`, `rpgtmate@ai-gemini` or
`rpgtmate@ai-openrouter`.

Works only in an app with support for extensions (SDK 3.1, the `extensions`
branch of <https://github.com/RPGtMate/fate>). Other versions of the app refuse
it with a message. The SDK packages 3.1.0 are not on npm yet: to build the mod,
take `packages/mod-types` and `packages/mod-build` from that branch.

See `CHANGELOG.md` for release notes.
