<script setup lang="ts">
import { ref } from 'vue'
import { IonButton, IonInput, IonSelect, IonSelectOption } from '@ionic/vue'
import { k, MODELS, save, saved } from './gemini'

const key = ref('')
async function keep() {
	await save({ key: key.value.trim() })
	key.value = ''
}
</script>

<template>
	<p>{{ $t(k('privacy')) }}</p>
	<template v-if="saved.key">
		<p data-testid="gemini-has-key">✓ {{ $t(k('hasKey')) }}</p>
		<ion-button
			fill="outline"
			data-testid="gemini-forget"
			@click="save({ key: '' })"
		>
			{{ $t(k('forget')) }}
		</ion-button>
	</template>
	<form
		v-else
		@submit.prevent="keep"
	>
		<p>{{ $t(k('howTo')) }} <span dir="ltr">aistudio.google.com/apikey</span></p>
		<ion-input
			v-model="key"
			type="password"
			autocomplete="off"
			label-placement="stacked"
			:label="$t(k('key'))"
			data-testid="gemini-key"
		/>
		<ion-button
			type="submit"
			expand="block"
			:disabled="!key.trim()"
			data-testid="gemini-save"
		>
			{{ $t(k('save')) }}
		</ion-button>
	</form>
	<ion-select
		:value="saved.model"
		interface="popover"
		:label="$t(k('model'))"
		@ion-change="save({ model: $event.detail.value })"
	>
		<ion-select-option
			v-for="one in MODELS"
			:key="one"
			:value="one"
		>
			{{ one }}
		</ion-select-option>
	</ion-select>
</template>
