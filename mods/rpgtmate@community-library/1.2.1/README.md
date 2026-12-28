# rpgtmate@community-library

Ready aspects, traits and stunts for any Fate rules: 137 aspects and 192 stunts,
in English and Russian.

Adds a section to the character sheet with two buttons. Each opens a list with
a search field and a choice of setting (fantasy, space, horror…). Tap an entry to
add it to the character.

- Stunts can also be filtered by rules: Fate Core, Fate Accelerated or Fate
  Condensed. The list starts with the rules of the character; "Any rules" shows
  everything. Aspects fit any rules.
- The built-in stunts need the built-in skills. A character without them gets a
  stunt list here, with a mark for stunts that work once per session.
- A stunt of a skill that the character does not have is added without the skill.
- Other mods can use the ideas through `context.shared['rpgtmate@community-library']`:
  `ideas(kind, locale)` and `take(character, kind, idea, hasSkill)`.
- No network access.

## Where the texts come from

- Entries with a book name are from Fate SRDs that Evil Hat Productions released
  under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). The required
  notices are in `src/sources.json` and in the mod under "Sources and licence".
  Some texts are shortened; the translations are ours. These texts and their
  translations stay under CC BY 3.0.
- Entries marked "Our own", and the code, are under the MIT licence (`LICENSE`).

Evil Hat Productions does not endorse this mod.

## Adding entries or a language

- `src/aspects.json`, `src/stunts.json`: the English entries. `source` is a key of
  `src/sources.json`, or `own`.
- `src/words/<language>.json`: `{ "English name": ["name", "description"] }`, listed
  in `src/library.ts`. What is missing is shown in English.

## Developing

```bash
pnpm install
pnpm run dev
```

Then, in the app: Settings → Developer Mode → enable it → connect to the
URL `pnpm run dev` prints.

See `CHANGELOG.md` for release notes.
