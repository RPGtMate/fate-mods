import { defineFateMod, type Character } from '@fate-app/mod-types'
import { dropStress, setStress } from './src/stress'

const ACADEMICS = 'custom-academics'

export default defineFateMod({
	onInstall(context, character: Character) {
		setStress(character, 'rpgtmate@condensed', { open: [1, 1, 1], locked: [1, 1, 1] })
		// The list of skills is made anew each time the character is opened.
		const skills = context.shared['sonder@core-skills']?.skills
		if (skills && !skills.has(ACADEMICS)) {
			skills.set(ACADEMICS, { id: ACADEMICS, name: 'rpgtmate@condensed.academics', description: '', usage: { overcome: true, advantage: true, attack: false, defend: false } })
		}
	},
	onUninstall(_context, character: Character) {
		dropStress(character)
		delete character.skills?.[ACADEMICS]
		// A stunt of a skill that is gone would break the built-in list of stunts.
		for (const stunt of character.stunts ?? []) if (stunt.skillId === ACADEMICS) delete stunt.skillId
	}
})
