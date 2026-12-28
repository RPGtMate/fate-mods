/** Which mods make which rules. Used by the multiplayer game and by the app's own form for a character. */
export const SKILLS_MOD = 'sonder@core-skills', STUNTS_MOD = 'sonder@core-stunts', APPROACHES_MOD = 'rpgtmate@approaches', LIBRARY_MOD = 'rpgtmate@community-library'
export const RULES = ['core', 'accelerated', 'condensed'] as const
export type Rules = (typeof RULES)[number]
const modOf = (rules: Rules) => `rpgtmate@${rules}`
/** The mods that the choice of rules puts on or takes off. All others are the user's business. */
export const RULE_MODS = [SKILLS_MOD, STUNTS_MOD, APPROACHES_MOD, ...RULES.map(modOf)]

/** Of the mods on this device, the ones for these rules: the core ones, the library, and what the rules add. Approaches take the place of skills. */
export function modsOf(rules: Rules, approaches: boolean, all: { id: string; core: boolean }[]): string[] {
	const added = [LIBRARY_MOD, modOf(rules), ...(approaches ? [APPROACHES_MOD] : [])], replaced = approaches ? [SKILLS_MOD, STUNTS_MOD] : []
	return all.filter(({ id, core }) => (core && !replaced.includes(id)) || added.includes(id)).map(({ id }) => id)
}
export const rulesOf = (mods: string[]): { rules: Rules; approaches: boolean } => ({
	rules: RULES.find(rules => mods.includes(modOf(rules))) ?? 'core',
	approaches: mods.includes(APPROACHES_MOD) && !mods.includes(SKILLS_MOD)
})
