import type { FateExtensionHost } from '@fate-app/mod-types'
import { bookOutline, personOutline } from 'ionicons/icons'
import manifest from '../manifest.json'
import type { Ai } from './ai'
import type { Multiplayer } from './multiplayer'
import Panel from './Panel.vue'

const k = (key: string) => `${manifest.id}.${key}`
export let ai: Ai
/** The newest lines matter most; more would not fit into the memory of a small model. */
const LOG_MAX = 4000
/** From nameless to important, by the rules: the ranks of the best skills. */
const STRENGTHS = { average: [1], fair: [2, 1], good: [3, 2, 1], great: [4, 3, 2, 1] }
type Strength = keyof typeof STRENGTHS

const recap = { type: 'object', properties: { text: { type: 'string' }, open: { type: 'array', items: { type: 'string' }, maxItems: 4 } }, required: ['text', 'open'], additionalProperties: false }
type Person = { name: string; concept: string; trouble: string; manner: string; wants: string; best: number[] }
const personOf = (skills: number, best: number) => {
	const text = { type: 'string' }
	const properties = { name: text, concept: text, trouble: text, manner: text, wants: text, best: { type: 'array', items: { type: 'integer', enum: Array.from({ length: skills }, (_, i) => i + 1) }, minItems: 1, maxItems: best } }
	return {
		type: 'object',
		properties: { people: { type: 'array', items: { type: 'object', properties, required: Object.keys(properties), additionalProperties: false }, minItems: 2, maxItems: 3 } },
		required: ['people'],
		additionalProperties: false
	}
}

export function setup(host: FateExtensionHost): void {
	ai = host.use<Ai>('rpgtmate@ai')
	const game = host.use<Multiplayer>('rpgtmate@multiplayer')
	/** Only what everybody at the table has seen: no whispers and no hidden rolls. */
	const story = () => {
		const lines = game.lines().filter(line => line.channel === 'ic' && !line.secret).map(line => `${line.name}: ${line.text}`)
		return lines.join('\n').slice(-LOG_MAX).replaceAll('<', '‹')
	}

	ai.addTool({
		id: 'recap',
		title: k('recap'),
		icon: bookOutline,
		place: 'game',
		async run({ t, ask }) {
			const log = story()
			if (!log) throw new Error(t(k('nothing')))
			const { text, open } = await ask<{ text: string; open: string[] }>({
				schema: recap,
				temperature: 0.3,
				maxTokens: 900,
				task: [
					'Retell this part of a game for the players, for the start of the next session. Use only what is in the lines and invent nothing.',
					'"text": 3 to 6 sentences in the past tense. "open": what is still unanswered or unfinished, up to 4 short lines; an empty list if nothing is.',
					`<data>${log}</data>`
				].join('\n')
			})
			return [
				{
					title: t(k('recapTitle')),
					text: [text, ...open.map(line => `• ${line}`)].join('\n'),
					editable: true,
					note: t(k('recapNote')),
					take: draft => game.say(draft.text ?? '')
				}
			]
		}
	})

	ai.addTool({
		id: 'npc',
		title: k('npc'),
		icon: personOutline,
		place: 'game',
		fields: ({ t }) => [
			{ id: 'npc', label: k('npcWho'), hint: k('npcHint') },
			{ id: 'strength', label: k('strength'), options: Object.keys(STRENGTHS).map(value => ({ value, label: t(k(`strengths.${value}`)) })) }
		],
		async run({ values, ask }) {
			const skills = await game.skills()
			const strength = STRENGTHS[values.strength as Strength] ?? STRENGTHS.average
			const { people } = await ask<{ people: Person[] }>({
				schema: personOf(skills.length, strength.length),
				temperature: 0.9,
				maxTokens: 900,
				task: [
					'Suggest 3 different non-player characters for the game master. No game numbers.',
					'"concept" and "trouble" are aspects: each is one laconic sentence of 4 to 12 words that the person says about themselves, a definite fact and no poetic title. Each must be able to help the person in at least two situations and to harm in at least two others.',
					'"concept": who the person is and the goal behind everything they do. "trouble": who or what keeps them from reaching exactly this goal.',
					'"manner": how the person speaks or behaves, one short sentence. "wants": what the person wants right now, one short sentence.',
					`"best": the numbers of what the person is good at, the best first, up to ${strength.length}: ${skills.map((one, i) => `${i + 1} ${one.name}`).join(', ')}.`,
					`Wanted: <data>${(values.npc || 'anybody who fits the scene').replaceAll('<', '‹')}</data>`,
					`The latest events:\n<data>${story().slice(-1500) || 'nothing yet'}</data>`
				].join('\n')
			})
			return people.map(({ name, concept, trouble, manner, wants, best }) => {
				// The model says what the person is good at; how good follows the rules.
				const chosen = [...new Set(best)].map(n => skills[n - 1]).filter(one => one !== undefined).slice(0, strength.length)
				const about = `${manner} ${wants}`
				return {
					title: name,
					text: `${concept}\n${trouble}`,
					note: `${about}\n${chosen.map((one, i) => `${one.name} +${strength[i]}`).join(', ')}`,
					editable: true,
					async take(draft) {
						const [first = '', second = ''] = (draft.text ?? '').split('\n').map(line => line.trim())
						await game.addNpc({ name: draft.title.trim(), concept: first, trouble: second, note: about, ranks: Object.fromEntries(chosen.map((one, i) => [one.id, strength[i]!])) })
					}
				}
			})
		}
	})
	game.addPanel(Panel)
}
