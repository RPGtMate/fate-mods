<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { IonButton, IonInput, IonItem, IonList, IonNote, IonSelect, IonSelectOption, IonTextarea } from '@ionic/vue'
import { k, KINDS, type OwnStunt } from '../data'
import { APPROACHES } from '../library'

const { stunt } = defineProps<{ stunt?: OwnStunt }>()
const emit = defineEmits<{ save: [stunt: OwnStunt]; remove: [] }>()
const { t } = useI18n()
const form = ref<OwnStunt>(stunt ? { ...stunt } : { id: crypto.randomUUID(), name: '', approach: '', kind: 'bonus', text: '', used: false })

function fill() {
	form.value.text = t(k(`ownStunts.template.${form.value.kind}`), { approach: t(k(`ownStunts.adverb.${form.value.approach || 'any'}`)) })
}
function remove() {
	if (window.confirm(t(k('ownStunts.confirmRemove'), { value: form.value.name }))) emit('remove')
}
</script>

<template>
	<ion-list>
		<ion-item>
			<ion-input
				v-model="form.name"
				data-testid="stunt-name"
				label-placement="stacked"
				:label="$t(k('ownStunts.form.name'))"
			/>
		</ion-item>
		<ion-item>
			<ion-select
				v-model="form.approach"
				data-testid="stunt-approach"
				label-placement="stacked"
				interface="popover"
				:label="$t(k('ownStunts.form.approach'))"
			>
				<ion-select-option value="">{{ $t(k('ownStunts.form.anyApproach')) }}</ion-select-option>
				<ion-select-option
					v-for="id in APPROACHES"
					:key="id"
					:value="id"
				>
					{{ $t(k(`approach.${id}`)) }}
				</ion-select-option>
			</ion-select>
		</ion-item>
		<ion-item>
			<ion-select
				v-model="form.kind"
				label-placement="stacked"
				interface="popover"
				:label="$t(k('ownStunts.form.kind'))"
			>
				<ion-select-option
					v-for="kind in KINDS"
					:key="kind"
					:value="kind"
				>
					{{ $t(k(`ownStunts.kind.${kind}`)) }}
				</ion-select-option>
			</ion-select>
		</ion-item>
		<ion-item>
			<ion-textarea
				v-model="form.text"
				data-testid="stunt-text"
				auto-grow
				:rows="4"
				label-placement="stacked"
				:label="$t(k('ownStunts.form.text'))"
			/>
		</ion-item>
	</ion-list>
	<ion-button
		v-if="form.kind !== 'other' && !form.text.trim()"
		fill="clear"
		expand="block"
		data-testid="stunt-fill"
		@click="fill"
	>
		{{ $t(k('ownStunts.form.fill')) }}
	</ion-button>
	<ion-note
		v-if="!form.name.trim()"
		class="note"
	>
		{{ $t(k('ownStunts.form.nameRequired')) }}
	</ion-note>
	<ion-button
		expand="block"
		data-testid="stunt-save"
		:disabled="!form.name.trim()"
		@click="emit('save', { ...form, name: form.name.trim() })"
	>
		{{ $t(k(stunt ? 'ownStunts.form.save' : 'ownStunts.form.add')) }}
	</ion-button>
	<ion-button
		v-if="stunt"
		color="danger"
		fill="clear"
		expand="block"
		data-testid="stunt-remove"
		@click="remove"
	>
		{{ $t(k('ownStunts.form.remove')) }}
	</ion-button>
</template>

<style scoped>
.note { display: block; padding: 0.5rem; text-align: center; }
</style>
