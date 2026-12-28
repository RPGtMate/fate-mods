# rpgtmate@accelerated

Sets a character sheet up for Fate Accelerated: one stress track with three boxes
worth 1, 2 and 3.

- Works on top of the built-in stress mod and changes its boxes once; what the
  player changes later stays.
- Goes well with `rpgtmate@approaches` (approaches in place of skills) and
  `rpgtmate@community-library` (stunts for approaches), but needs neither.
- Cannot be on the same character as `rpgtmate@condensed`.
- Removing the mod brings the usual stress boxes back, unmarked.

## Developing

```bash
pnpm install
pnpm run dev
```

Then, in the app: Settings → Developer Mode → enable it → connect to the
URL `pnpm run dev` prints.

See `CHANGELOG.md` for release notes.
