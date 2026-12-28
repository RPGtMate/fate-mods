import { defineFateMod, type Character } from '@fate-app/mod-types'
import { dropStress, setStress } from './src/stress'

export default defineFateMod({
	onInstall(_context, character: Character) {
		setStress(character, 'rpgtmate@accelerated', { open: [1, 2, 3], locked: [] })
		// The built-in stress mod adds its second track each time the character is opened.
		if (character.stress) character.stress = character.stress.slice(0, 1).map(track => ({ ...track, name: 'sonder@core-stress.label' }))
	},
	onUninstall: (_context, character: Character) => dropStress(character)
})
