<script setup lang="ts">
import { ref } from 'vue'
import { SheetSection, type Character } from '@fate-app/mod-types'
import { IonButton, IonIcon } from '@ionic/vue'
import { bulbOutline } from 'ionicons/icons'
import { k } from '../data'
import type { Kind } from '../library'
import IdeaList from './IdeaList.vue'
import Panel from './Panel.vue'

const character = defineModel<Character>({ required: true })

const kind = ref<Kind>('aspect')
const isOpen = ref(false)

function open(what: Kind) {
	kind.value = what
	isOpen.value = true
}
</script>

<template>
	<SheetSection :title="$t(k('name'))">
		<div class="kinds">
			<ion-button
				v-if="character.aspects"
				fill="outline"
				data-testid="library-aspects"
				@click="open('aspect')"
			>
				<!-- eslint-disable-next-line vue/no-deprecated-slot-attribute -- native Ionic web-component slot, not a Vue slot -->
				<ion-icon slot="start" :icon="bulbOutline" aria-hidden="true" />
				{{ $t(k('aspect')) }}
			</ion-button>
			<ion-button
				fill="outline"
				data-testid="library-stunts"
				@click="open('stunt')"
			>
				<!-- eslint-disable-next-line vue/no-deprecated-slot-attribute -- native Ionic web-component slot, not a Vue slot -->
				<ion-icon slot="start" :icon="bulbOutline" aria-hidden="true" />
				{{ $t(k('stunt')) }}
			</ion-button>
		</div>
	</SheetSection>

	<Panel
		v-model="isOpen"
		:title="$t(k(kind))"
		:close-label="$t(k('close'))"
	>
		<IdeaList
			v-if="isOpen"
			v-model="character"
			:kind="kind"
		/>
	</Panel>
</template>

<style scoped>
.kinds {
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem;
}
.kinds ion-button {
	flex: 1;
}
</style>
