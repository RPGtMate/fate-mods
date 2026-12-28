import { defineFateMod } from '@fate-app/mod-types'
import Library from './src/components/Library.vue'
import Stunts from './src/components/Stunts.vue'
import { clear, MOD_ID } from './src/data'

export default defineFateMod({
	components: [
		{ id: `${MOD_ID}-stunts`, component: Stunts, order: 410 },
		{ id: `${MOD_ID}-section`, component: Library, order: 450 }
	],
	onUninstall: (_context, character) => clear(character)
})
