<script setup lang="ts">
import { IonBackButton, IonButtons, IonContent, IonHeader, IonItem, IonLabel, IonList, IonRadio, IonRadioGroup, IonTitle, IonToolbar, useIonRouter, IonButton } from '@ionic/vue'
import { choose, k, provider, providers, tools } from './state'

defineProps<{ active: boolean }>()
const router = useIonRouter()
</script>

<template>
	<ion-header>
		<ion-toolbar>
			<!-- eslint-disable-next-line vue/no-deprecated-slot-attribute -- native Ionic web-component slot, not a Vue slot -->
			<ion-buttons slot="start"><ion-back-button default-href="/tabs/settings" /></ion-buttons>
			<ion-title>{{ $t(k('title')) }}</ion-title>
		</ion-toolbar>
	</ion-header>
	<ion-content class="ion-padding">
		<p>{{ $t(k('intro')) }}</p>
		<template v-if="!providers.length || !tools.length">
			<p v-if="!providers.length">{{ $t(k('noProvider')) }}</p>
			<p v-if="!tools.length">{{ $t(k('noTools')) }}</p>
			<ion-button
				expand="block"
				@click="router.push('/tabs/settings/mods')"
			>
				{{ $t(k('toMods')) }}
			</ion-button>
		</template>
		<ion-radio-group
			v-if="providers.length > 1"
			:value="provider?.id"
			@ion-change="choose($event.detail.value)"
		>
			<ion-list lines="none">
				<ion-item
					v-for="one in providers"
					:key="one.id"
				>
					<ion-radio
						:value="one.id"
						justify="start"
						label-placement="end"
						:data-testid="`ai-provider-${one.id}`"
					>
						<ion-label class="ion-text-wrap">
							{{ $t(one.name) }}
							<p>{{ $t(one.about) }}</p>
						</ion-label>
					</ion-radio>
				</ion-item>
			</ion-list>
		</ion-radio-group>
		<section
			v-if="provider"
			data-testid="ai-provider-settings"
		>
			<h2>{{ $t(provider.name) }}</h2>
			<component
				:is="provider.settings"
				:key="provider.id"
			/>
		</section>
	</ion-content>
</template>

<style scoped>
h2 {
	font-size: 1.25rem;
	margin-top: 1rem;
}
</style>
