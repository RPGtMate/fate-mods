import type { FateExtensionHost } from '@fate-app/mod-types'
import { bulbOutline } from 'ionicons/icons'
import manifest from '../manifest.json'
import type { Ai } from './ai'
import './types'

const k = (key: string) => `${manifest.id}.${key}`
type Kind = {
	what: string
	/** What `reason` must say: written first, so that the phrase grows out of something definite. */
	reason: string
	says: string
	/** One for each suggestion. Without a direction a small model writes the same foggy phrase again and again. */
	directions: string[]
}
/** What each kind of aspect is for, in the words of the prompt. */
const TYPES = {
	'high-concept': {
		what: 'the high concept: the main motive of the character. It says who they are and names the goal behind everything they do, a goal that can be reached or lost.',
		reason: 'the goal of the character, very concretely: who or what, and why',
		says: 'It names the goal.',
		directions: ['find or save a certain person', 'win back something that was taken', 'clear a name or pay for an old guilt', 'protect a certain place or people', 'prove something to a certain person', 'break free from somebody', 'bring down a certain enemy', 'finish what somebody else began']
	},
	trouble: {
		what: 'the trouble: what stands between the character and their goal, and again and again keeps them from reaching it.',
		reason: 'who or what gets in the way, and how it keeps the character from the goal',
		says: 'It names the person, thing, duty or weakness that gets in the way, not the goal.',
		directions: ['a weakness that they cannot resist', 'a certain person who has power over them', 'a certain person they must look after', 'a debt or a promise to a certain person', 'a secret that must not come out', 'a rule of their own that they never break', 'an enemy who is after them', 'a fear with a cause']
	},
	other: {
		what: 'another aspect: it opens a side of the character that the high concept and the trouble do not show.',
		reason: 'the new side of the character, very concretely',
		says: '',
		directions: ['a bond with a certain person, with the name', 'a belief or a rule of life', 'an event of the past that left a mark', 'a habit that everybody notices', 'a treasured thing with a history', 'a place where they are known', 'a teacher and what was learned', 'a rival, with the name']
	}
} satisfies Record<string, Kind>
type Type = keyof typeof TYPES
/** `says` and not `name`: asked for a name, models answer with a title such as "Echo of the Past". */
type Idea = { reason: string; says: string; helps: string[]; hinders: string[] }
const COUNT = 3
/** The main rule of an aspect: so many uses for the character and as many against. */
const USES = 2
const text = { type: 'string' }
const uses = { type: 'array', items: text, minItems: USES, maxItems: USES }
const properties = { reason: text, says: text, helps: uses, hinders: uses }
const schema = {
	type: 'object',
	properties: { aspects: { type: 'array', items: { type: 'object', properties, required: Object.keys(properties), additionalProperties: false }, minItems: COUNT, maxItems: COUNT } },
	required: ['aspects'],
	additionalProperties: false
}

const data = (words: string) => `<data>${words.replaceAll('<', '‹')}</data>`
const plain = (words: string) => words.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
/** Chinese, Japanese and Thai have no spaces between the words to count. */
const isPhrase = (says: string) => plain(says).split(' ').length >= 3 || (says.length > 5 && /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Thai}]/u.test(says))
/** "Shadow, liar, trap" */
const isList = (says: string) => says.split(',').length > 2 && says.split(',').every(part => plain(part).split(' ').length <= 2)
const isTwice = (list: string[]) => new Set(list.map(plain)).size < list.length

/** Only what keeps to the form of an aspect. */
export function good(ideas: Idea[], known: string[]): Idea[] {
	const seen = known.map(plain)
	return ideas.filter(({ says, helps, hinders }) => {
		const words = plain(says)
		// Small models like to take the concept and hang something on it.
		if (!isPhrase(says) || isList(says) || isTwice([...helps, ...hinders]) || seen.some(one => words.includes(one) || one.includes(words))) return false
		seen.push(words)
		return true
	})
}

function drawn(from: string[]): string[] {
	const left = [...from]
	return Array.from({ length: COUNT }, () => left.splice(Math.floor(Math.random() * left.length), 1)[0]!)
}

export function setup(host: FateExtensionHost): void {
	host.use<Ai>('rpgtmate@ai').addTool({
		id: 'aspects',
		title: k('title'),
		icon: bulbOutline,
		place: 'sheet',
		fits: character => !!character.aspects,
		fields: ({ character, t }) => {
			// The first kind that is still missing comes first.
			const missing = (type: Type) => type !== 'other' && !character?.aspects?.some(one => one.type === type && one.name)
			const order = (Object.keys(TYPES) as Type[]).sort((a, b) => Number(missing(b)) - Number(missing(a)))
			return [
				{ id: 'aspectType', label: k('type'), options: order.map(value => ({ value, label: t(k(`types.${value}`)) })) },
				{ id: 'idea', label: k('idea'), hint: k('ideaHint') },
				{ id: 'setting', label: k('setting'), hint: k('settingHint') }
			]
		},
		async run({ character, values, t, ask }) {
			const type = values.aspectType as Type
			const { what, reason, says, directions }: Kind = TYPES[type]
			const known = (character?.aspects ?? []).filter(one => one.name)
			const concept = known.find(one => one.type === 'high-concept')?.name
			const examples = [1, 2, 3, 4].map(i => `"${t(k(`examples.${type}.${i}`))}"`).join('; ')
			const whole: Idea = { reason: t(k('whole.reason')), says: t(k('examples.high-concept.1')), helps: [1, 2].map(i => t(k(`whole.helps.${i}`))), hinders: [1, 2].map(i => t(k(`whole.hinders.${i}`))) }
			const goal = concept ? `The high concept and goal of the character: ${data(concept)} Every trouble must get in the way of exactly this and must not repeat its words.` : 'The high concept is not known yet: "reason" also says which goal is in danger.'
			// No skills here: with them every scene becomes "uses the skill".
			const about = [`Name: ${character?.name ?? ''}`, ...known.map(one => `Aspect (${one.type}): ${one.name}`)].join('\n').slice(0, 1200)
			const task = [
				`Write ${COUNT} different suggestions for ${what}`,
				'An aspect is one laconic sentence that states a definite fact with real people, things and places. No poetic titles, no lists of words.',
				'The main rule: every aspect must be useful in at least TWO situations and harmful in at least TWO others.',
				`Aspects of other characters, to show the form (do not reuse their stories): ${examples}.`,
				'What each suggestion is about:',
				...drawn(directions).map((direction, i) => `${i + 1}. ${direction}`),
				`"reason": ${reason}. One short sentence.`,
				`"says": the aspect itself. The character says the same about themselves in the first person: one short sentence with a verb, 4 to 12 words, clear without the reason. ${says}`,
				'"helps": 2 different scenes where the aspect helps the character. "hinders": 2 different scenes where it brings trouble. Say who does what because of this aspect, 3 to 9 words, in the present tense.',
				`One complete suggestion for another character: ${JSON.stringify(whole)}`,
				'No game numbers and no names of skills. Do not repeat an aspect the character already has.',
				`Setting: ${data(values.setting || 'any')}`,
				values.idea && `The player wants: ${data(values.idea)} Every suggestion must be about this.`,
				type === 'trouble' && goal,
				`The character:\n${data(about)}`
			]
				.filter(Boolean)
				.join('\n')
			const names = known.map(one => one.name)
			const found: Idea[] = []
			// What does not keep to the rule is not shown; then one more try.
			for (let i = 0; i < 2 && found.length < 2; i++) {
				const { aspects } = await ask<{ aspects: Idea[] }>({ schema, temperature: 0.7, maxTokens: 1200, task })
				found.push(...good(aspects, [...names, ...found.map(one => one.says)]))
			}
			if (!found.length) throw host.use<Ai>('rpgtmate@ai').error('answer')
			return found.slice(0, COUNT).map(one => ({
				title: one.says.trim().replace(/(?<!\.)\.$/, ''),
				note: one.reason,
				text: [...one.helps.map(use => `+ ${use}`), ...one.hinders.map(use => `− ${use}`)].join('\n'),
				editable: true,
				take(draft, live) {
					live?.aspects?.push({ name: draft.title.trim(), description: draft.text?.trim() ?? '', type })
				}
			}))
		}
	})
}
