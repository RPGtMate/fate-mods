import type { Character as _Character } from '@fate-app/mod-types'

/** What the prompts use of the built-in aspects, stunts and skills. Each of them can be missing on a character. */
declare module '@fate-app/mod-types' {
	interface Character {
		aspects?: { name: string; description: string; type: string }[]
		stunts?: { name: string; description: string; skillId?: string; priceInTokens: number }[]
		skills?: { [id: string]: number }
	}
}
