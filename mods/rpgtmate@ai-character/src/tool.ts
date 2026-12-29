import type { Character, FateExtensionHost } from '@fate-app/mod-types'
import { personAddOutline } from 'ionicons/icons'
import manifest from '../manifest.json'
import type { Ai, AiDraft } from './ai'
import { APPROACH_IDS, APPROACHES, hasApproaches, libraryOf, skillsOf, usesLibrary, type Idea } from './library'
import './types'

const k = (key: string) => `${manifest.id}.${key}`
/** So many options fit into the memory of a small model together with the question. */
const SHOWN = 24
const STUNTS = 3
/** Ranks from the top, by the usual pyramid and by the usual approaches. */
const PYRAMID = [4, 3, 3, 2, 2, 2, 1, 1, 1, 1]
const LEVELS = [3, 2, 2, 1, 1, 0]

const shuffled = <T>(list: T[]) => {
	const all = [...list]
	for (let i = all.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1))
		;[all[i], all[j]] = [all[j]!, all[i]!]
	}
	return all
}
/** The words of the wish that stand in an option: a cheap way to show the model the ones that fit. */
const score = (idea: Idea, words: string[]) => words.filter(word => `${idea.name} ${idea.description} ${idea.original}`.toLocaleLowerCase().includes(word)).length
const listed = (ideas: Idea[], more: (idea: Idea) => string = () => '') => ideas.map((idea, i) => `${i + 1}. ${idea.name}${more(idea)}`).join('\n')
const number = (count: number) => ({ type: 'integer', enum: Array.from({ length: count }, (_, i) => i + 1) })
/** What the model has picked, each once. */
const picked = <T>(from: T[], numbers: number[]) => [...new Set(numbers)].map(n => from[n - 1]).filter((one): one is T => one !== undefined)

export function setup(host: FateExtensionHost): void {
	host.use<Ai>('rpgtmate@ai').addTool({
		id: 'character',
		title: k('title'),
		icon: personAddOutline,
		place: 'sheet',
		fits: usesLibrary,
		fields: ({ t }) => [
			{ id: 'who', label: k('who'), hint: k('whoHint') },
			{ id: 'theme', label: k('setting'), options: ['any', 'fantasy', 'space', 'modern', 'horror', 'pirates'].map(value => ({ value, label: t(k(`themes.${value}`)) })) }
		],
		async run({ character, context, values, locale, about, t, ask }) {
			const library = libraryOf(context)
			if (!library || !character) return []
			const who = `Wish of the player: <data>${values.who || 'none, surprise me'}</data>\n${about}`
			const words = (values.who ?? '').toLocaleLowerCase().split(/[^\p{L}]+/u).filter(word => word.length > 3).map(word => word.slice(0, 5))
			const fitting = (kind: 'aspect' | 'stunt') => library.ideas(kind, locale).filter(idea => values.theme === 'any' || idea.theme === 'any' || idea.theme === values.theme)
			const some = (ideas: Idea[], count: number) => shuffled(ideas).sort((a, b) => score(b, words) + Number(b.theme === values.theme) - score(a, words) - Number(a.theme === values.theme)).slice(0, count)
			const drafts: AiDraft[] = []

			if (character.aspects) {
				const of = (type: string, count: number) => some(fitting('aspect').filter(idea => (idea.type ?? 'other') === type), count)
				const concepts = of('high-concept', 14)
				const troubles = of('trouble', 14)
				const others = of('other', 16)
				const answer = await ask<{ concept: number; trouble: number; others: number[] }>({
					temperature: 0.6,
					maxTokens: 120,
					schema: {
						type: 'object',
						properties: { concept: number(concepts.length), trouble: number(troubles.length), others: { type: 'array', items: number(others.length), minItems: 2, maxItems: 2 } },
						required: ['concept', 'trouble', 'others'],
						additionalProperties: false
					},
					task: ['Choose what fits this character best and fits together. Answer with the numbers from the lists.', who, `"concept", who the character is and what drives them:\n${listed(concepts)}`, `"trouble", what gets in the way of this concept:\n${listed(troubles)}`, `"others", 2 more that show other sides of the character than the concept and the trouble:\n${listed(others)}`].join('\n\n')
				})
				for (const [type, ideas] of [
					['high-concept', picked(concepts, [answer.concept])],
					['trouble', picked(troubles, [answer.trouble])],
					['other', picked(others, answer.others)]
				] as const) {
					for (const idea of ideas) drafts.push(draftOf(idea, 'aspect', t(k(`types.${type}`))))
				}
			}

			const skills = skillsOf(context)
			const approaches = hasApproaches(character)
			const ranked = skills.length ? skills.map(skill => ({ id: skill.id, name: t(skill.name) })) : approaches ? APPROACH_IDS.map(id => ({ id, name: t(k(`approaches.${id}`)) })) : []
			const usable = fitting('stunt').filter(idea => (idea.skillId ? skills.some(skill => skill.id === idea.skillId) : idea.approach ? approaches : true))
			const stunts = some(usable, SHOWN)
			const top = Math.min(skills.length ? PYRAMID.length : LEVELS.length, ranked.length)
			const chosen = drafts.map(draft => draft.title).join('; ')
			const answer = await ask<{ stunts: number[]; best?: number[] }>({
				temperature: 0.6,
				maxTokens: 160,
				schema: {
					type: 'object',
					properties: { stunts: { type: 'array', items: number(stunts.length), minItems: STUNTS, maxItems: STUNTS }, ...(ranked.length ? { best: { type: 'array', items: number(ranked.length), minItems: Math.min(6, top), maxItems: top } } : {}) },
					required: ['stunts', ...(ranked.length ? ['best'] : [])],
					additionalProperties: false
				},
				task: [
					'Choose what fits this character best. Answer with the numbers from the lists.',
					who,
					chosen && `Chosen so far: ${chosen}`,
					`"stunts", ${STUNTS} different ones:\n${listed(stunts, idea => `: ${idea.description.slice(0, 90)}`)}`,
					ranked.length && `"best", what the character is good at, the best first, each once:\n${ranked.map((one, i) => `${i + 1}. ${one.name}`).join('\n')}`
				]
					.filter(Boolean)
					.join('\n\n')
			})
			for (const idea of picked(stunts, answer.stunts)) drafts.push(draftOf(idea, 'stunt', idea.skillName ? t(idea.skillName) : t(k('stunt'))))
			if (ranked.length) {
				// The model only puts them in order; the ranks are the ones of the rules.
				const best = [...new Set([...picked(ranked, answer.best ?? []), ...(skills.length ? [] : ranked)])].slice(0, top)
				const ranks = best.map((one, i) => [one, (skills.length ? PYRAMID : LEVELS)[i]!] as const)
				drafts.push({
					title: t(k(skills.length ? 'skills' : 'levels')),
					text: ranks.map(([one, rank]) => `${one.name} +${rank}`).join(', '),
					note: t(k('replaces')),
					take(_draft, live) {
						if (!live) return
						const given = Object.fromEntries(ranks.map(([one, rank]) => [one.id, rank]))
						if (skills.length) live.skills = given
						else live[`${APPROACHES}.levels`] = given
					}
				})
			}
			return drafts

			function draftOf(idea: Idea, kind: 'aspect' | 'stunt', note: string): AiDraft {
				return {
					title: idea.name,
					text: idea.description || undefined,
					note: idea.book ? `${note} · ${idea.book}` : note,
					take(_draft, live?: Character) {
						if (live) library!.take(live, kind, idea, id => skills.some(skill => skill.id === id))
					}
				}
			}
		}
	})
}
