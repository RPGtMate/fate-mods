<script setup lang="ts">
import { IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonModal, IonTitle, IonToolbar } from '@ionic/vue'
import { close } from 'ionicons/icons'

defineProps<{ title: string; closeLabel: string }>()
const open = defineModel<boolean>({ default: false })
</script>

<template>
	<ion-modal
		:is-open="open"
		@will-dismiss="open = false"
	>
		<ion-header>
			<ion-toolbar>
				<!-- eslint-disable-next-line vue/no-deprecated-slot-attribute -- native Ionic web-component slot, not a Vue slot -->
				<ion-buttons slot="start">
					<ion-button
						:aria-label="closeLabel"
						data-testid="panel-close"
						@click="open = false"
					>
						<ion-icon
							:icon="close"
							aria-hidden="true"
						/>
					</ion-button>
				</ion-buttons>
				<ion-title>{{ title }}</ion-title>
				<!-- eslint-disable-next-line vue/no-deprecated-slot-attribute -- native Ionic web-component slot, not a Vue slot -->
				<ion-buttons slot="end"><slot name="end" /></ion-buttons>
			</ion-toolbar>
		</ion-header>
		<ion-content class="ion-padding"><slot /></ion-content>
	</ion-modal>
</template>
