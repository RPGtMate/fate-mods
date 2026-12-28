import type { FateExtensionHost } from '@fate-app/mod-types'
import { bulbOutline } from 'ionicons/icons'
import manifest from '../manifest.json'
import type { Ai } from './ai'
import './types'

const k = (key: string) => `${manifest.id}.${key}`
/** What each kind of aspect is for, in the words of the prompt. */
const TYPES = {
	'high-concept': 'a high concept: who the character is, in one phrase, such as "Last Knight of a Fallen Order"',
	trouble: 'a trouble: what makes the life of the character hard again and again, such as "Never Leaves a Debt Unpaid"',
	other: 'an aspect: a belief, a bond, a past event, a thing or a habit, such as "My Brother Is the Harbour Master"'
}
type Type = keyof typeof TYPES
const COUNT = 5
const schema = {
	type: 'object',
	properties: { aspects: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, use: { type: 'string' } }, required: ['name', 'use'], additionalProperties: false }, minItems: 3, maxItems: COUNT } },
	required: ['aspects'],
	additionalProperties: false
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
		async run({ values, about, ask }) {
			const type = values.aspectType as Type
			const { aspects } = await ask<{ aspects: { name: string; use: string }[] }>({
				schema,
				temperature: 0.9,
				task: [
					`Suggest ${COUNT} different versions of ${TYPES[type]}.`,
					'Each is a short vivid phrase of 2 to 8 words, true about this character, that can help and also get in the way. No game numbers. It must not repeat an aspect the character already has.',
					'"name" is the phrase. "use" is one short sentence: when it helps and when it hinders.',
					`Idea of the player: <data>${values.idea || 'none, use the character below'}</data>`,
					`Setting: <data>${values.setting || 'any'}</data>`,
					about
				].join('\n')
			})
			return aspects.map(({ name, use }) => ({
				title: name,
				text: use,
				editable: true,
				take(draft, character) {
					character?.aspects?.push({ name: draft.title.trim(), description: draft.text?.trim() ?? '', type })
				}
			}))
		}
	})
}
