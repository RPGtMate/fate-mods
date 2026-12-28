import { defineFateMod } from '@fate-app/mod-types'
import Approaches from './src/components/Approaches.vue'
import { clear, MOD_ID, readLevels, writeLevels } from './src/data'

export default defineFateMod({
	components: [{ id: `${MOD_ID}-approaches`, component: Approaches, order: 310 }],
	// Runs each time the character is opened: keeps what is saved, fills in only what is missing.
	onInstall: (_context, character) => writeLevels(character, readLevels(character)),
	onUninstall: (_context, character) => clear(character)
})
