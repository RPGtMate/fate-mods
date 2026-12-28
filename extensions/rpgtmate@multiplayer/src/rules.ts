import type { Character, FateExtensionHost } from '@fate-app/mod-types'
import { docOf, type Doc } from './core/doc'
import { APPROACHES, APPROACHES_MOD, approachId, has, SKILLS_MOD } from './core/sheet'
import { modsOf, type Rules } from './core/rulesets'
import { nameKey, t, tr } from './text'

/** A rule set by the name that a game keeps. */
const PRESETS: Record<string, [Rules, approaches: boolean]> = {
	core: ['core', false],
	'core-approaches': ['core', true],
	accelerated: ['accelerated', true],
	condensed: ['condensed', false],
	'condensed-approaches': ['condensed', true]
}
export const LADDER: Record<number, Parameters<typeof tr>[0]> = {
	8: 'legendary', 7: 'epic', 6: 'fantastic', 5: 'superb', 4: 'great', 3: 'good', 2: 'fair', 1: 'average', 0: 'mediocre', [-1]: 'poor', [-2]: 'terrible', [-3]: 'catastrophic', [-4]: 'horrifying'
}
const id = (preset: string) => (preset in PRESETS ? preset : 'core')
export function presetName(preset: string): string {
	switch (id(preset)) {
		case 'core-approaches': return tr('fate_core_approaches')
		case 'accelerated': return `Fate Accelerated (${t('rules_accelerated')})`
		case 'condensed': return `Fate Condensed (${t('rules_condensed')})`
		case 'condensed-approaches': return tr('fate_condensed_approaches')
		default: return `Fate Core (${t('rules_core')})`
	}
}
/** Only those whose mods are on this phone. */
export function presets(host: FateExtensionHost): string[] {
	const here = host.sheetMods().map(mod => mod.id)
	return Object.entries(PRESETS).filter(([, [rules, approaches]]) => (rules === 'core' || here.includes(`rpgtmate@${rules}`)) && (!approaches || here.includes(APPROACHES_MOD))).map(([key]) => key)
}

/** A sheet by these rules. What an old one already says stays, also the data of mods that go: with the old rules it comes back. Only the stress boxes start afresh. */
export async function withRules(host: FateExtensionHost, preset: string, old: Partial<Doc> & { name: string }): Promise<Doc> {
	const [rules, approaches] = PRESETS[id(preset)]!, all = host.sheetMods(), wanted = modsOf(rules, approaches, all)
	const modules: Doc['_modules'] = Object.fromEntries(all.filter(mod => wanted.includes(mod.id)).map(mod => [mod.id, { version: mod.version, config: {} }]))
	const { stress: _stress, ...rest } = old
	const { character, context } = await host.install({ ...rest, _modules: modules, id: 0, avatar: '' } as unknown as Character)
	const doc = docOf(character)
	// A stunt of a skill that these rules do not have must not point to it: the app's stunt list would break.
	const skills = (context.shared[SKILLS_MOD] as { skills?: Map<string, unknown> } | undefined)?.skills
	if (skills) for (const stunt of Array.isArray(doc.stunts) ? (doc.stunts as { skillId?: string }[]) : []) if (stunt.skillId && !skills.has(stunt.skillId)) delete stunt.skillId
	return doc
}

export type Skill = { id: string; label: string }
/** What can be rolled on this sheet, as its mods see it. */
export async function skillsOf(host: FateExtensionHost, doc: Doc): Promise<Skill[]> {
	const { context } = await host.install({ ...doc, id: 0, avatar: '' } as unknown as Character)
	const core = (context.shared[SKILLS_MOD] as { skills?: Map<string, { id: string; name: string }> } | undefined)?.skills
	return [
		...(has(doc, APPROACHES_MOD) ? APPROACHES.map(name => ({ id: approachId(name), label: nameKey(name) })) : []),
		...(has(doc, SKILLS_MOD) && core ? [...core.values()].map(skill => ({ id: skill.id, label: skill.name })) : [])
	]
}
