<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { IonButton, IonCheckbox, IonIcon } from '@ionic/vue'
import { add } from 'ionicons/icons'
import { SheetSection, type Character } from '@fate-app/mod-types'
import { freeStunts, k, readStunts, writeStunts, type OwnStunt } from '../data'
import IdeaList from './IdeaList.vue'
import Panel from './Panel.vue'
import StuntForm from './StuntForm.vue'

const character = defineModel<Character>({ required: true })
const stunts = computed(() => readStunts(character.value))
const free = computed(() => freeStunts(character.value))
const extra = computed(() => Math.max(0, stunts.value.length - free.value))
const open = ref(false)
const editing = ref<OwnStunt>()

function show(stunt?: OwnStunt) {
	editing.value = stunt
	open.value = true
}
function commit(next: OwnStunt[]) {
	open.value = false
	nextTick(() => writeStunts(character.value, next))
}
function save(stunt: OwnStunt) {
	const known = stunts.value.some(one => one.id === stunt.id)
	commit(known ? stunts.value.map(one => (one.id === stunt.id ? stunt : one)) : [...stunts.value, stunt])
}
function use(stunt: OwnStunt, used: boolean) {
	writeStunts(character.value, stunts.value.map(one => (one.id === stunt.id ? { ...one, used } : one)))
}
</script>

<template>
	<!-- Also shown when the built-in list was turned on later: what is here must not disappear. -->
	<SheetSection
		v-if="!character.stunts || stunts.length"
		:title="$t(k('ownStunts.label'))"
	>
		<template #header>
			<button
				type="button"
				class="plus"
				data-testid="add-stunt"
				:aria-label="$t(k('ownStunts.addStunt'))"
				@click="show()"
			>
				<ion-icon
					:icon="add"
					aria-hidden="true"
				/>
			</button>
		</template>
		<div
			v-for="stunt in stunts"
			:key="stunt.id"
			class="stunt"
			data-testid="stunt"
		>
			<button
				type="button"
				class="body"
				@click="show(stunt)"
			>
				<strong>{{ stunt.name }}</strong>
				<small>{{ stunt.approach ? $t(k(`approach.${stunt.approach}`)) + ' · ' : '' }}{{ $t(k(`ownStunts.kind.${stunt.kind}`)) }}</small>
				<span>{{ stunt.text }}</span>
			</button>
			<ion-checkbox
				v-if="stunt.kind === 'session'"
				class="used"
				label-placement="end"
				:checked="stunt.used"
				@ion-change="(e: CustomEvent) => use(stunt, e.detail.checked)"
			>
				{{ $t(k(stunt.used ? 'ownStunts.used' : 'ownStunts.ready')) }}
			</ion-checkbox>
		</div>
		<p
			v-if="!stunts.length"
			class="empty"
		>
			{{ $t(k('ownStunts.empty')) }}
		</p>
		<p
			v-else
			class="count"
			data-testid="stunt-count"
		>
			{{ $t(k('ownStunts.count'), { count: stunts.length, free }) }}<template v-if="extra">. {{ $t(k('ownStunts.refresh'), { value: extra }) }}</template>
		</p>
		<ion-button
			v-if="stunts.some(s => s.used)"
			fill="clear"
			expand="block"
			data-testid="new-session"
			@click="writeStunts(character, stunts.map(s => ({ ...s, used: false })))"
		>
			{{ $t(k('ownStunts.newSession')) }}
		</ion-button>
	</SheetSection>
	<Panel
		v-model="open"
		:title="$t(k(editing ? 'ownStunts.editStunt' : 'ownStunts.addStunt'))"
		:close-label="$t(k('close'))"
	>
		<h2 v-if="!editing">{{ $t(k('ownStunts.own')) }}</h2>
		<StuntForm
			v-if="open"
			:stunt="editing"
			@save="save"
			@remove="commit(stunts.filter(s => s.id !== editing?.id))"
		/>
		<template v-if="open && !editing">
			<h2>{{ $t(k('stunt')) }}</h2>
			<IdeaList
				v-model="character"
				kind="stunt"
			/>
		</template>
	</Panel>
</template>

<style scoped>
.plus { display: flex; padding: 0; color: inherit; background: none; font-size: 1.5rem; }
.stunt { margin-bottom: 0.6rem; border: 1px solid color-mix(in srgb, currentColor 25%, transparent); border-radius: 8px; background: var(--color-background-2, transparent); }
.body { display: flex; flex-direction: column; gap: 0.25rem; width: 100%; padding: 0.75rem; text-align: start; color: inherit; background: none; overflow-wrap: anywhere; }
.body small { opacity: 0.7; font-style: italic; }
.used { padding: 0 0.75rem 0.75rem; }
.empty, .count { margin: 0.5rem 0; text-align: center; opacity: 0.7; }
h2 { margin: 1.25rem 0 0.75rem; font-size: 1.1rem; font-weight: 700; }
</style>
