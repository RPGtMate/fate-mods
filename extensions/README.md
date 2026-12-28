# extensions/

Mods that add to the app itself: new pages, new abilities, and an interface that other mods can use
(the capability `extension`, SDK 3.1). The same rules as in [`../mods`](../mods/README.md): one
self-contained folder per extension, named exactly like the `id` in its `manifest.json`. The Mod Store
shows them in a list of their own, above the mods.

| Extension | What it adds |
| --- | --- |
| `rpgtmate@multiplayer` | One game on several phones, over Wi-Fi or Bluetooth, without a server |
| `rpgtmate@ai` | Support for an AI. The AI itself and what it helps with are mods: `mods/rpgtmate@ai-*` |

A mod that needs one of them says so in `dependencies`; the app offers to install it as well.
