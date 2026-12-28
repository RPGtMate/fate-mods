# rpgtmate@condensed

Sets a character sheet up for Fate Condensed:

- every stress box is worth 1 point: three are open, three more can be unlocked;
- the skill Academics is added to the built-in list.

It works on top of the built-in stress and skills mods. The boxes are set once;
what the player changes later stays. It also works with `rpgtmate@approaches`,
and cannot be on the same character as `rpgtmate@accelerated`.

Removing the mod brings the usual stress boxes back, unmarked, and takes Academics away.

## Developing

```bash
pnpm install
pnpm run dev
```

Then, in the app: Settings → Developer Mode → enable it → connect to the
URL `pnpm run dev` prints.

See `CHANGELOG.md` for release notes.
