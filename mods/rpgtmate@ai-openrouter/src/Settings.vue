<script setup lang="ts">
import { computed, ref } from 'vue'
import { IonButton, IonInput, IonItem, IonLabel, IonList, IonSearchbar, IonToggle } from '@ionic/vue'
import { k, models, save, saved } from './openrouter'

const SHOWN = 40
const key = ref('')
const all = ref<Awaited<ReturnType<typeof models>>>()
const failed = ref(false)
const text = ref('')
const found = computed(() => {
	const words = text.value.trim().toLowerCase()
	return (all.value ?? []).filter(one => `${one.id} ${one.name}`.toLowerCase().includes(words)).slice(0, SHOWN)
})

async function keep() {
	await save({ key: key.value.trim() })
	key.value = ''
}
async function choose() {
	failed.value = false
	try {
		all.value = await models()
	} catch {
		failed.value = true
	}
}
async function pick(model: string) {
	await save({ model })
	all.value = undefined
	text.value = ''
}
</script>

<template>
	<p>{{ $t(k('privacy')) }}</p>
	<template v-if="saved.key">
		<p data-testid="openrouter-has-key">✓ {{ $t(k('hasKey')) }}</p>
		<ion-button
			fill="outline"
			data-testid="openrouter-forget"
			@click="save({ key: '' })"
		>
			{{ $t(k('forget')) }}
		</ion-button>
	</template>
	<form
		v-else
		@submit.prevent="keep"
	>
		<p>{{ $t(k('howTo')) }} <span dir="ltr">openrouter.ai/keys</span></p>
		<ion-input
			v-model="key"
			type="password"
			autocomplete="off"
			label-placement="stacked"
			:label="$t(k('key'))"
			data-testid="openrouter-key"
		/>
		<ion-button
			type="submit"
			expand="block"
			:disabled="!key.trim()"
			data-testid="openrouter-save"
		>
			{{ $t(k('save')) }}
		</ion-button>
	</form>

	<p>
		{{ $t(k('model')) }}: <strong dir="ltr" data-testid="openrouter-model">{{ saved.model }}</strong
		><template v-if="saved.model === 'openrouter/free'"> ({{ $t(k('anyFree')) }})</template>
	</p>
	<ion-button
		v-if="!all"
		fill="outline"
		data-testid="openrouter-choose"
		@click="choose"
	>
		{{ $t(k('choose')) }}
	</ion-button>
	<p
		v-if="failed"
		role="alert"
	>
		{{ $t(k('noList')) }}
	</p>
	<template v-if="all">
		<ion-searchbar
			v-model="text"
			:placeholder="$t(k('search'))"
		/>
		<ion-list lines="none">
			<ion-item
				button
				:detail="false"
				@click="pick('openrouter/free')"
			>
				<ion-label>{{ $t(k('anyFree')) }}</ion-label>
			</ion-item>
			<ion-item
				v-for="one in found"
				:key="one.id"
				button
				:detail="false"
				data-testid="openrouter-one"
				@click="pick(one.id)"
			>
				<ion-label class="ion-text-wrap">
					{{ one.name }}<template v-if="one.free"> · {{ $t(k('free')) }}</template>
					<p dir="ltr">{{ one.id }}</p>
				</ion-label>
			</ion-item>
		</ion-list>
	</template>
	<ion-toggle
		class="keep"
		:checked="saved.keep"
		justify="space-between"
		data-testid="openrouter-keep"
		@ion-change="save({ keep: $event.detail.checked })"
	>
		<span class="ion-text-wrap">{{ $t(k('keep')) }}</span>
	</ion-toggle>
	<p>{{ $t(k('keepHint')) }}</p>
</template>

<style scoped>
.keep {
	width: 100%;
	margin-top: 1rem;
}
</style>
