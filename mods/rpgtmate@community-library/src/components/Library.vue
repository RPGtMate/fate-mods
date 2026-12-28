<script setup lang="ts">
import { ref } from 'vue'
import { SheetSection, type Character } from '@fate-app/mod-types'
import { IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonModal, IonTitle, IonToolbar } from '@ionic/vue'
import { bulbOutline, close } from 'ionicons/icons'
import type { Idea, Kind } from '../library'
import IdeaList from './IdeaList.vue'
import '../types'

const character = defineModel<Character>({ required: true })

const kind = ref<Kind>('aspect')
const isOpen = ref(false)

function open(what: Kind) {
	kind.value = what
	isOpen.value = true
}

function add({ name, description, type = 'other', skillId }: Idea) {
	if (kind.value === 'aspect') character.value.aspects?.push({ name, description, type })
	else character.value.stunts?.push({ name, description, skillId, priceInTokens: 0 })
}
</script>

<template>
	<SheetSection
		v-if="character.aspects || character.stunts"
		:title="$t('rpgtmate@community-library.name')"
	>
		<div class="kinds">
			<ion-button
				v-if="character.aspects"
				fill="outline"
				data-testid="library-aspects"
				@click="open('aspect')"
			>
				<!-- eslint-disable-next-line vue/no-deprecated-slot-attribute -- native Ionic web-component slot, not a Vue slot -->
				<ion-icon slot="start" :icon="bulbOutline" aria-hidden="true" />
				{{ $t('rpgtmate@community-library.aspect') }}
			</ion-button>
			<ion-button
				v-if="character.stunts"
				fill="outline"
				data-testid="library-stunts"
				@click="open('stunt')"
			>
				<!-- eslint-disable-next-line vue/no-deprecated-slot-attribute -- native Ionic web-component slot, not a Vue slot -->
				<ion-icon slot="start" :icon="bulbOutline" aria-hidden="true" />
				{{ $t('rpgtmate@community-library.stunt') }}
			</ion-button>
		</div>
	</SheetSection>

	<ion-modal
		:is-open="isOpen"
		@will-dismiss="isOpen = false"
	>
		<ion-header>
			<ion-toolbar>
				<!-- eslint-disable-next-line vue/no-deprecated-slot-attribute -- native Ionic web-component slot, not a Vue slot -->
				<ion-buttons slot="start">
					<ion-button
						data-testid="library-close"
						:aria-label="$t('rpgtmate@community-library.close')"
						@click="isOpen = false"
					>
						<ion-icon :icon="close" aria-hidden="true" />
					</ion-button>
				</ion-buttons>
				<ion-title>{{ $t(`rpgtmate@community-library.${kind}`) }}</ion-title>
			</ion-toolbar>
		</ion-header>
		<ion-content class="ion-padding">
			<IdeaList
				:kind="kind"
				:character="character"
				@add="add"
			/>
		</ion-content>
	</ion-modal>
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
