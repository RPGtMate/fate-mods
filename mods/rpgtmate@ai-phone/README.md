# rpgtmate@ai-phone

Lets the AI mods use a model on the phone itself. After the download it works
without the internet, and no text leaves the phone.

- Looks at the memory and the free space of the phone and recommends one of three
  models: Gemma 4 E2B (2.5 GB), Qwen3 1.7B (1.8 GB) or Qwen3 0.6B (0.6 GB).
- Tests the speed with a usual question.
- The files come from <https://huggingface.co/litert-community>, always the same
  revision, and are checked with SHA-256. All three models have the Apache 2.0
  licence.
- Needs the native part `LocalAi` in the app (Android 7 or newer, 64 bit). Without
  it the mod says so and does nothing.

Needs `rpgtmate@ai`.

Works only in an app with support for extensions (SDK 3.1, the `extensions`
branch of <https://github.com/RPGtMate/fate>). Other versions of the app refuse
it with a message. The SDK packages 3.1.0 are not on npm yet: to build the mod,
take `packages/mod-types` and `packages/mod-build` from that branch.

See `CHANGELOG.md` for release notes.
