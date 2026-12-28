import type { Character } from '@fate-app/mod-types'

type Box = { count: number; checked: boolean; disabled: boolean }
type Track = { id: string; name: string; boxes: Box[]; /** The rules mod that has set the boxes. */ rules?: string }
type Skill = { id: string; name: string; description: string; usage: Record<'overcome' | 'advantage' | 'attack' | 'defend', boolean> }

/** What this mod uses of the built-in stress, skills and stunts. Each of them can be missing on a character. */
declare module '@fate-app/mod-types' {
	interface Character {
		stress?: Track[]
		skills?: { [id: string]: number }
		stunts?: { skillId?: string }[]
	}
	interface FateShared {
		'sonder@core-skills'?: { skills: Map<string, Skill> }
	}
}

/** Gives every track the boxes of these rules, once: later changes by the player stay. */
export function setStress(character: Character, rules: string, { open, locked }: { open: number[]; locked: number[] }): void {
	const box = (disabled: boolean) => (count: number): Box => ({ count, checked: false, disabled })
	for (const track of character.stress ?? []) {
		if (track.rules === rules) continue
		track.boxes = [...open.map(box(false)), ...locked.map(box(true))]
		track.rules = rules
	}
}

/** The built-in stress mod then puts the usual boxes back. */
export function dropStress(character: Character): void {
	delete character.stress
}
