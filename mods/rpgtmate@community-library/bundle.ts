import { defineFateMod } from '@fate-app/mod-types'
import Library from './src/components/Library.vue'

export default defineFateMod({
	components: [{ id: 'rpgtmate@community-library-section', component: Library, order: 450 }]
})
