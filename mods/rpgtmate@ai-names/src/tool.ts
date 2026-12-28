import type { FateExtensionHost } from '@fate-app/mod-types'
import { textOutline } from 'ionicons/icons'
import manifest from '../manifest.json'
import type { Ai } from './ai'

const k = (key: string) => `${manifest.id}.${key}`
const COUNT = 8
const schema = { type: 'object', properties: { names: { type: 'array', items: { type: 'string' }, minItems: 4, maxItems: COUNT } }, required: ['names'], additionalProperties: false }

export function setup(host: FateExtensionHost): void {
	const ai = host.use<Ai>('rpgtmate@ai')
	ai.addTool({
		id: 'names',
		title: k('title'),
		icon: textOutline,
		place: 'sheet',
		fields: () => [
			{ id: 'who', label: k('who'), hint: k('whoHint') },
			{ id: 'setting', label: k('setting'), hint: k('settingHint') }
		],
		async run({ character, values, about, ask }) {
			const { names } = await ask<{ names: string[] }>({
				schema,
				temperature: 1,
				maxTokens: 300,
				task: [
					`Suggest ${COUNT} different names for this character. Names that people of this world could really have, easy to say aloud; a nickname only now and then.`,
					`Who: <data>${values.who || 'use the character below'}</data>`,
					`Setting: <data>${values.setting || 'any'}</data>`,
					about
				].join('\n')
			})
			// Small models repeat themselves, or the present name, and leave stray signs.
			const clean = names.map(name => name.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}.!?)'’»"]+$/gu, '')).filter(name => name && name !== character?.name)
			if (!clean.length) throw ai.error('answer')
			return [...new Set(clean)].map(title => ({
				title,
				editable: true,
				take(draft, character) {
					if (character) character.name = draft.title.trim()
				}
			}))
		}
	})
}
