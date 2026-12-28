# rpgtmate@ai

AI support for the app. By itself it does nothing visible: it adds the page
Settings → AI, where the user chooses who answers, and an "AI" block on the
character sheet that shows the buttons of the mods below.

| Mod | What it is |
| --- | --- |
| `rpgtmate@ai-phone` | answers from a model on the phone, without the internet |
| `rpgtmate@ai-gemini` | answers from Google Gemini, with the user's key |
| `rpgtmate@ai-openrouter` | answers from OpenRouter, with the user's key |
| `rpgtmate@ai-names` | names |
| `rpgtmate@ai-aspects` | aspects |
| `rpgtmate@ai-stunts` | stunts |
| `rpgtmate@ai-character` | a whole character from the community library |
| `rpgtmate@ai-gm` | a recap and NPCs for the GM of a multiplayer game (not in this registry yet) |

- Every answer is a draft. Nothing changes until the user accepts it.
- What the user or another player wrote is sent as data, apart from the task.
- An answer that does not fit its schema is asked for once more, then refused.

## Adding a mod for it

Put `"rpgtmate@ai": "^1.0.0"` into `dependencies` and copy `src/api.ts` for the
types. A mod has no page or component of its own; it describes one:

```ts
export default defineFateMod({
	extension: {
		setup(host) {
			host.use<Ai>('rpgtmate@ai').addTool({ id, title, icon, place: 'sheet', fields, run })
		}
	}
})
```

`run` asks with `ask({ task, schema })` and returns drafts; each draft has a
`take` that changes the character. `rpgtmate@ai-names` is the shortest example.
Another service is added in the same way with `addProvider`; see
`rpgtmate@ai-gemini`.

Works only in an app with support for extensions (SDK 3.1, the `extensions`
branch of <https://github.com/RPGtMate/fate>). Other versions of the app refuse
it with a message. The SDK packages 3.1.0 are not on npm yet: to build the mod,
take `packages/mod-types` and `packages/mod-build` from that branch.

See `CHANGELOG.md` for release notes.
