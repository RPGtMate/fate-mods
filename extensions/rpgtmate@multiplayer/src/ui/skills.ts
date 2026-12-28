import { shallowRef, watch } from 'vue'
import { print, type Doc } from '../core/doc'
import { skillsOf, type Skill } from '../rules'
import { app } from '../state'

/** What this sheet can roll. It is asked of the sheet's mods again only when the mods or their options change. */
export function useSkills(sheet: () => Doc | undefined) {
	const skills = shallowRef<Skill[]>([])
	let turn = 0
	watch(() => { const doc = sheet(); return doc && print(doc._modules) }, async () => {
		const mine = ++turn, doc = sheet()
		const next = doc ? await skillsOf(app, doc).catch(() => []) : []
		if (mine === turn) skills.value = next
	}, { immediate: true })
	return skills
}
