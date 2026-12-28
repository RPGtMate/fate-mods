import aspects from './aspects.json'
import ru from './words/ru.json'
import sources from './sources.json'
import stunts from './stunts.json'

export type Kind = 'aspect' | 'stunt'
type Entry = { name: string; text?: string; type?: string; skill?: string; theme: string; source: string }
export type Idea = {
	name: string
	/** The name in the book: an entry taken in another language is still recognised. */
	original: string
	description: string
	/** Only for aspects. */
	type?: string
	/** Id of a skill of the app. */
	skillId?: string
	theme: string
	/** Name of the book; nothing for our own entries. */
	book?: string
}

const DATA: Record<Kind, Entry[]> = { aspect: aspects, stunt: stunts }
/** By the English name: [name] or [name, description]. A language that is not here shows English. */
const WORDS: Record<string, Record<string, string[]>> = { ru }

export function getIdeas(kind: Kind, locale: string): Idea[] {
	const words = WORDS[locale] ?? {}
	return DATA[kind].map(({ name, text = '', type, skill, theme, source }) => ({
		name: words[name]?.[0] ?? name,
		original: name,
		description: words[name]?.[1] ?? text,
		type,
		skillId: skill && `sonder@core-skills.${skill}`,
		theme,
		book: sources[source as keyof typeof sources]?.name
	}))
}

/** The licence asks for these notices word for word. */
export const NOTICES = [...new Set(Object.values(sources).map(one => one.notice))]
