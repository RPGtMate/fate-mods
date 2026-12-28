import aspects from './aspects.json'
import ru from './words/ru.json'
import sources from './sources.json'
import stunts from './stunts.json'

export type Kind = 'aspect' | 'stunt'
export const RULES = { core: 'Fate Core', accelerated: 'Fate Accelerated', condensed: 'Fate Condensed' } as const
export type Rules = keyof typeof RULES
export const APPROACHES = ['careful', 'clever', 'flashy', 'forceful', 'quick', 'sneaky'] as const
export type Approach = (typeof APPROACHES)[number]

type Entry = { name: string; text?: string; type?: string; skill?: string; approach?: string; theme: string; source: string }
export type Idea = {
	name: string
	/** The name in the book: an entry taken in another language is still recognised. */
	original: string
	description: string
	/** Only for aspects. */
	type?: string
	/** Id of a skill of the app, and the translation key of its name. */
	skillId?: string
	skillName?: string
	approach?: Approach
	oncePerSession: boolean
	/** The rules it is written for. An aspect, and a stunt without a skill or an approach, fits all of them. */
	rules: Rules[]
	theme: string
	/** Name of the book; nothing for our own entries. */
	book?: string
}

const DATA: Record<Kind, Entry[]> = { aspect: aspects, stunt: stunts }
/** By the English name: [name] or [name, description]. A language that is not here shows English. */
const WORDS: Record<string, Record<string, string[]>> = { ru }

/** Academics is a skill of Fate Condensed only; the app has it as an added one. */
const ACADEMICS = 'academics'
function rulesOf({ skill, approach }: Entry): Rules[] {
	if (approach) return ['accelerated']
	if (skill) return skill === ACADEMICS ? ['condensed'] : ['core', 'condensed']
	return ['core', 'accelerated', 'condensed']
}

export function getIdeas(kind: Kind, locale: string): Idea[] {
	const words = WORDS[locale] ?? {}
	return DATA[kind].map(entry => {
		const { name, text = '', type, skill, approach, theme, source } = entry
		const own = skill === ACADEMICS
		return {
			name: words[name]?.[0] ?? name,
			original: name,
			description: words[name]?.[1] ?? text,
			type,
			skillId: skill && (own ? `custom-${skill}` : `sonder@core-skills.${skill}`),
			skillName: skill && (own ? `rpgtmate@community-library.${skill}` : `sonder@core-skills.skills.${skill}.name`),
			approach: approach as Approach | undefined,
			oncePerSession: /once per (game )?session/i.test(text),
			rules: rulesOf(entry),
			theme,
			book: sources[source as keyof typeof sources]?.name
		}
	})
}

/** The licence asks for these notices word for word. */
export const NOTICES = [...new Set(Object.values(sources).map(one => one.notice))]
