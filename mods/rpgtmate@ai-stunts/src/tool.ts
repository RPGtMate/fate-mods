import type { FateExtensionHost } from '@fate-app/mod-types'
import { flashOutline } from 'ionicons/icons'
import manifest from '../manifest.json'
import type { Ai } from './ai'
import { APPROACH_IDS, hasApproaches, libraryOf, skillsOf, usesLibrary } from './library'
import './types'

const k = (key: string) => `${manifest.id}.${key}`
const ACTIONS = ['overcome', 'advantage', 'attack', 'defend'] as const
type Answer = { stunts: { name: string; kind: 'bonus' | 'once'; action: (typeof ACTIONS)[number]; when: string }[] }
const schema = {
	type: 'object',
	properties: {
		stunts: {
			type: 'array',
			items: {
				type: 'object',
				properties: { name: { type: 'string' }, kind: { type: 'string', enum: ['bonus', 'once'] }, action: { type: 'string', enum: ACTIONS }, when: { type: 'string' } },
				required: ['name', 'kind', 'action', 'when'],
				additionalProperties: false
			},
			minItems: 2,
			maxItems: 4
		}
	},
	required: ['stunts'],
	additionalProperties: false
}

export function setup(host: FateExtensionHost): void {
	host.use<Ai>('rpgtmate@ai').addTool({
		id: 'stunts',
		title: k('title'),
		icon: flashOutline,
		place: 'sheet',
		fits: usesLibrary,
		fields: ({ character, context, t }) => [
			{
				id: 'stuntFor',
				label: k('for'),
				options: [
					...skillsOf(context).map(skill => ({ value: skill.id, label: t(skill.name) })),
					...(character && hasApproaches(character) ? APPROACH_IDS.map(id => ({ value: id, label: t(k(`approaches.${id}`)) })) : [])
				].sort((a, b) => (character?.skills?.[b.value] ?? 0) - (character?.skills?.[a.value] ?? 0))
			},
			{ id: 'idea', label: k('idea'), hint: k('ideaHint') }
		],
		async run({ context, values, about, t, ask }) {
			const id = values.stuntFor ?? ''
			const skill = skillsOf(context).find(one => one.id === id)
			const name = skill ? t(skill.name) : t(k(`approaches.${id}`))
			const { stunts } = await ask<Answer>({
				schema,
				temperature: 0.9,
				task: [
					`Suggest 3 different stunts for the ${skill ? 'skill' : 'approach'} "${name}".`,
					'A stunt is a special trick of this character. The app writes the rule itself, so give no numbers and no game terms.',
					'"name": 2 to 5 words. "kind": "bonus" for a trick that helps in a narrow situation, "once" for one strong thing that works once per session.',
					'"action": what it helps with: overcome an obstacle, create an advantage, attack or defend.',
					`"when" for "bonus": only the narrow situation, a few words that continue the sentence "${t(k('rule.sample'))}". "when" for "once": one short sentence that says what the character does.`,
					`Idea of the player: <data>${values.idea || 'none, use the character below'}</data>`,
					about
				].join('\n')
			})
			const library = libraryOf(context)
			return stunts.map(one => ({
				title: one.name,
				// The numbers are the ones of the rules, whatever the model thinks of them.
				text: one.kind === 'once' ? t(k('rule.once'), { what: one.when }) : t(k('rule.bonus'), { action: t(k(`rule.${one.action}`)), name, when: one.when.replace(/[.\s]+$/, '') }),
				note: name,
				editable: true,
				take(draft, live) {
					if (!live || !library) return
					const skills = new Set(skillsOf(context).map(two => two.id))
					library.take(
						live,
						'stunt',
						{ name: draft.title.trim(), original: draft.title.trim(), description: draft.text?.trim() ?? '', skillId: skill?.id, approach: skill ? undefined : id, oncePerSession: one.kind === 'once', rules: [], theme: 'any' },
						two => skills.has(two)
					)
				}
			}))
		}
	})
}
