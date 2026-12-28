# rpgtmate@community-library

Ready aspects, traits and stunts for the Fate sheet: 137 aspects and 161 stunts,
in English and Russian.

Adds one section to the character sheet with two buttons. Each opens a list with
a search field and a choice of setting (fantasy, space, horror…). Tap an entry to
add it to the character; it then behaves like one typed in by hand.

- Works with the built-in aspects, stunts and skills. A button is shown only if
  the character has that section.
- Stunts are shown only for skills the character can have, the best skills first.
- No network access and no data of its own: removing the mod keeps what was added.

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
