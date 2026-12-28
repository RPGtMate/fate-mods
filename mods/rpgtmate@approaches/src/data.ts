import { deleteModData, getModData, setModData, type Character } from '@fate-app/mod-types'
import manifest from '../manifest.json'

export const MOD_ID = manifest.id
/** Full translation key: the id lives only in manifest.json. */
export const k = (key: string) => `${MOD_ID}.${key}`

export const APPROACHES = ['careful', 'clever', 'flashy', 'forceful', 'quick', 'sneaky'] as const
export type Approach = (typeof APPROACHES)[number]
export type Levels = Record<Approach, number>

export function readLevels(character: Character): Levels {
	const saved = getModData<Partial<Levels>>(character, MOD_ID, 'levels') ?? {}
	return Object.fromEntries(APPROACHES.map(id => [id, Number(saved[id] ?? 0)])) as Levels
}
export const writeLevels = (character: Character, levels: Levels) => setModData(character, MOD_ID, 'levels', levels)
export const clear = (character: Character) => deleteModData(character, MOD_ID)

export function maxLevel(character: Character): number {
	const value = Number(character._modules[MOD_ID]?.config?.['max-level'] ?? 8)
	return Number.isFinite(value) ? value : 8
}
