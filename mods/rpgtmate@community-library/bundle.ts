import { defineFateMod } from '@fate-app/mod-types'
import Library from './src/components/Library.vue'
import Stunts from './src/components/Stunts.vue'
import { clear, MOD_ID, take } from './src/data'
import { getIdeas } from './src/library'

export default defineFateMod({
	components: [
		{ id: `${MOD_ID}-stunts`, component: Stunts, order: 410 },
		{ id: `${MOD_ID}-section`, component: Library, order: 450 }
	],
	// For other mods, such as AI stunts and AI character: the same ideas, taken in the same way.
	onInstall: context => {
		context.shared[MOD_ID] = { ideas: getIdeas, take }
	},
	onUninstall: (_context, character) => clear(character)
})
