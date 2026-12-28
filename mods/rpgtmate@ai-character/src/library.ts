import type { Character, FateContext } from '@fate-app/mod-types'

/** What this mod uses of `rpgtmate@community-library`: a ready idea and the way to put it on a character. */
export type Idea = { name: string; original: string; description: string; type?: string; skillId?: string; skillName?: string; approach?: string; oncePerSession: boolean; rules: string[]; theme: string; book?: string }
export type Library = { ideas(kind: 'aspect' | 'stunt', locale: string): Idea[]; take(character: Character, kind: 'aspect' | 'stunt', idea: Idea, hasSkill: (id: string) => boolean): void }

const ID = 'rpgtmate@community-library'
const SKILLS = 'sonder@core-skills'
export const APPROACHES = 'rpgtmate@approaches'

/** Missing when the library is not switched on for this character. */
export const libraryOf = (context?: FateContext) => context?.shared[ID] as Library | undefined
export const usesLibrary = (character: Character) => ID in character._modules
export const skillsOf = (context?: FateContext) => [...((context?.shared[SKILLS] as { skills?: Map<string, { id: string; name: string }> } | undefined)?.skills?.values() ?? [])]
export const APPROACH_IDS = ['careful', 'clever', 'flashy', 'forceful', 'quick', 'sneaky']
export const hasApproaches = (character: Character) => APPROACHES in character._modules
