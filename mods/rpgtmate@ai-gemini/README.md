# rpgtmate@ai-gemini

Lets the AI mods use Google Gemini.

- Needs the user's own key from <https://aistudio.google.com/apikey>. It is kept
  on this device only and goes only to Google.
- The questions, with the parts of the character they need, go to Google. With the
  free tier Google may use them to improve its products.
- Network access: `generativelanguage.googleapis.com`, only when the user asks for
  a suggestion.

Needs `rpgtmate@ai`.

Works only in an app with support for extensions (SDK 3.1, the `extensions`
branch of <https://github.com/RPGtMate/fate>). Other versions of the app refuse
it with a message. The SDK packages 3.1.0 are not on npm yet: to build the mod,
take `packages/mod-types` and `packages/mod-build` from that branch.

See `CHANGELOG.md` for release notes.
