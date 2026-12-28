import type { Character as _Character, FateShared as _FateShared } from '@fate-app/mod-types'

/** What this mod uses of the built-in aspects, stunts and skills. Each of them can be missing on a character. */
declare module '@fate-app/mod-types' {
	interface Character {
		aspects?: { name: string; description: string; type: string }[]
		stunts?: { name: string; description: string; skillId?: string; priceInTokens: number }[]
		skills?: { [id: string]: number }
	}
	interface FateShared {
		'sonder@core-skills'?: { skills: Map<string, { name: string }> }
	}
}
