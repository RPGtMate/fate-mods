import { defineFateMod } from '@fate-app/mod-types'
import { peopleOutline } from 'ionicons/icons'
import { setup } from './src/state'
import Page from './src/ui/Page.vue'

export default defineFateMod({ extension: { pages: [{ id: 'game', place: 'tab', title: 't.tabGame', icon: peopleOutline, component: Page }], setup } })
