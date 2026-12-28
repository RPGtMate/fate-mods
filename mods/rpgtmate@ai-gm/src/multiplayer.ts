import type { Component } from 'vue'

/** What this mod uses of `rpgtmate@multiplayer`. */
export type Multiplayer = {
	/** The lines of the open game that this phone may see. */
	lines(): { channel: 'ic' | 'ooc'; name: string; text: string; secret: boolean }[]
	/** Says it in the game as the GM. */
	say(text: string): Promise<void>
	/** What can be rolled on an NPC of this game. */
	skills(): Promise<{ id: string; name: string }[]>
	/** A hidden NPC by the rules of the game. `ranks`: by the ids of `skills`. */
	addNpc(npc: { name: string; concept: string; trouble: string; note: string; ranks: Record<string, number> }): Promise<void>
	/** Shown to the GM on the page of the scene. */
	addPanel(panel: Component): void
}
