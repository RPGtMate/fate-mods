import { defineFateMod } from '@fate-app/mod-types'
import { sparklesOutline } from 'ionicons/icons'
import Section from './src/Section.vue'
import Settings from './src/Settings.vue'
import Tools from './src/Tools.vue'
import { setup } from './src/state'

export default defineFateMod({
	extension: {
		pages: [
			{ id: 'ai', place: 'settings', title: 't.title', icon: sparklesOutline, component: Settings },
			{ id: 'tools', place: 'sheet', title: 't.title', icon: sparklesOutline, component: Section }
		],
		setup: host => setup(host, Tools)
	}
})
