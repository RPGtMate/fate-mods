# rpgtmate@ai-character

Puts a whole character together from a short wish. It writes nothing new: it picks
aspects and stunts from `rpgtmate@community-library` and says what the character is
good at. The ranks follow the rules: the usual pyramid for skills, 3-2-2-1-1-0 for
approaches. Each part is accepted on its own.

Needs `rpgtmate@ai` and one of the mods that answer: `rpgtmate@ai-phone`, `rpgtmate@ai-gemini` or
`rpgtmate@ai-openrouter`, and `rpgtmate@community-library` on the character.

Works only in an app with support for extensions (SDK 3.1, the `extensions`
branch of <https://github.com/RPGtMate/fate>). Other versions of the app refuse
it with a message. The SDK packages 3.1.0 are not on npm yet: to build the mod,
take `packages/mod-types` and `packages/mod-build` from that branch.

See `CHANGELOG.md` for release notes.
