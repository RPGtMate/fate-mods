# rpgtmate@ai-openrouter

Lets the AI mods use OpenRouter, a service with hundreds of models, some free.

- Needs the user's own key from <https://openrouter.ai/keys>. It is kept on this
  device only and goes only to OpenRouter.
- The questions, with the parts of the character they need, go to OpenRouter and
  to the company that runs the model. Companies that may keep them or train on
  them are left out unless the user allows them; most free models need that.
- Network access: `openrouter.ai`, only when the user asks for a suggestion or for
  the list of models.

Needs `rpgtmate@ai`.

Works only in an app with support for extensions (SDK 3.1, the `extensions`
branch of <https://github.com/RPGtMate/fate>). Other versions of the app refuse
it with a message. The SDK packages 3.1.0 are not on npm yet: to build the mod,
take `packages/mod-types` and `packages/mod-build` from that branch.

See `CHANGELOG.md` for release notes.
