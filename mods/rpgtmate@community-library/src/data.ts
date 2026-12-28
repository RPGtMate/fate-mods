import { deleteModData, getModData, setModData, type Character } from '@fate-app/mod-types'
import manifest from '../manifest.json'
import type { Approach, Idea, Kind } from './library'
import './types'

export const MOD_ID = manifest.id
/** Full translation key: the id lives only in manifest.json. */
export const k = (key: string) => `${MOD_ID}.${key}`

export const KINDS = ['bonus', 'session', 'other'] as const
export type OwnStunt = { id: string; name: string; approach: Approach | ''; kind: (typeof KINDS)[number]; text: string; used: boolean }

/** The stunts of a character without the built-in list, which needs skills. */
export const readStunts = (character: Character) => getModData<OwnStunt[]>(character, MOD_ID, 'stunts') ?? []
export const writeStunts = (character: Character, stunts: OwnStunt[]) => setModData(character, MOD_ID, 'stunts', stunts)
export const clear = (character: Character) => deleteModData(character, MOD_ID)

export function freeStunts(character: Character): number {
	const value = Number(character._modules[MOD_ID]?.config?.['free-stunts'] ?? 3)
	return Number.isFinite(value) ? value : 3
}

/** An entry of the character that came from this idea, in whichever language it was taken. */
const isFrom = (idea: Idea) => (one: { name: string }) => one.name === idea.name || one.name === idea.original

/** Whether the player has rewritten the text since: then it is asked before it is removed. */
export function isChanged(character: Character, kind: Kind, idea: Idea): boolean {
	const listed = kind === 'aspect' ? (character.aspects ?? []) : (character.stunts ?? [])
	const texts = [...listed.filter(isFrom(idea)).map(one => one.description), ...(kind === 'stunt' ? readStunts(character).filter(isFrom(idea)).map(one => one.text) : [])]
	return texts.some(text => text !== idea.description)
}

/** The opposite of `take`. */
export function drop(character: Character, kind: Kind, idea: Idea): void {
	const others = (one: { name: string }) => !isFrom(idea)(one)
	if (kind === 'aspect') {
		if (character.aspects) character.aspects = character.aspects.filter(others)
		return
	}
	if (character.stunts) character.stunts = character.stunts.filter(others)
	const own = readStunts(character)
	if (own.some(isFrom(idea))) writeStunts(character, own.filter(others))
}

export const takenNames = (character: Character, kind: Kind) =>
	new Set((kind === 'aspect' ? (character.aspects ?? []) : [...(character.stunts ?? []), ...readStunts(character)]).map(one => one.name))

/** `hasSkill`: whether the character's list has this skill. The built-in stunts cannot show one that is missing. */
export function take(character: Character, kind: Kind, { name, description, type = 'other', skillId, approach, oncePerSession }: Idea, hasSkill: (id: string) => boolean): void {
	if (kind === 'aspect') character.aspects?.push({ name, description, type })
	else if (character.stunts) character.stunts.push({ name, description, skillId: skillId && hasSkill(skillId) ? skillId : undefined, priceInTokens: 0 })
	else writeStunts(character, [...readStunts(character), { id: crypto.randomUUID(), name, text: description, approach: approach ?? '', kind: oncePerSession ? 'session' : 'bonus', used: false }])
}
