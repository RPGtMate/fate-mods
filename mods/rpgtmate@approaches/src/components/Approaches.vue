<script setup lang="ts">
import { computed, ref } from 'vue'
import { IonButton, IonIcon } from '@ionic/vue'
import { chevronDown, chevronUp } from 'ionicons/icons'
import { SheetSection, type Character } from '@fate-app/mod-types'
import { APPROACHES, k, maxLevel, readLevels, writeLevels, type Approach } from '../data'
import Panel from './Panel.vue'

const character = defineModel<Character>({ required: true })
const levels = computed(() => readLevels(character.value))
const max = computed(() => maxLevel(character.value))
const fresh = computed(() => APPROACHES.every(id => levels.value[id] === 0))
const chosen = ref<Approach>('careful')
const open = ref(false)

function show(id: Approach) {
	chosen.value = id
	open.value = true
}
function change(step: number) {
	const next = Math.max(0, Math.min(max.value, levels.value[chosen.value] + step))
	writeLevels(character.value, { ...levels.value, [chosen.value]: next })
}
</script>

<template>
	<SheetSection :title="$t(k('label'))">
		<div class="grid">
			<button
				v-for="id in APPROACHES"
				:key="id"
				type="button"
				class="approach"
				:data-testid="`approach-${id}`"
				@click="show(id)"
			>
				<span class="value">{{ levels[id] > 0 ? '+' : '' }}{{ levels[id] }}</span>
				<span class="names">
					<strong>{{ $t(k(`approach.${id}.name`)) }}</strong>
					<small>{{ $t(k(`ladder.${levels[id]}`)) }}</small>
				</span>
			</button>
		</div>
		<p
			v-if="fresh"
			class="hint"
		>
			{{ $t(k('start')) }}
		</p>
	</SheetSection>
	<Panel
		v-model="open"
		:title="$t(k(`approach.${chosen}.name`))"
		:close-label="$t(k('close'))"
	>
		<p class="about">{{ $t(k(`approach.${chosen}.text`)) }}</p>
		<p
			class="big"
			data-testid="approach-level"
		>
			{{ levels[chosen] > 0 ? '+' : '' }}{{ levels[chosen] }}
			<small>{{ $t(k(`ladder.${levels[chosen]}`)) }}</small>
		</p>
		<div class="steps">
			<ion-button
				fill="outline"
				data-testid="approach-down"
				:disabled="levels[chosen] <= 0"
				:aria-label="$t(k('down'))"
				@click="change(-1)"
			>
				<ion-icon
					:icon="chevronDown"
					aria-hidden="true"
				/>
			</ion-button>
			<ion-button
				fill="outline"
				data-testid="approach-up"
				:disabled="levels[chosen] >= max"
				:aria-label="$t(k('up'))"
				@click="change(1)"
			>
				<ion-icon
					:icon="chevronUp"
					aria-hidden="true"
				/>
			</ion-button>
		</div>
		<p class="hint">{{ $t(k('start')) }}</p>
	</Panel>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(9.5rem, 1fr)); gap: 0.5rem; }
.approach { display: flex; align-items: center; gap: 0.6rem; padding: 0.6rem; min-width: 0; text-align: start; color: inherit; background: var(--color-background-2, transparent); border: 1px solid color-mix(in srgb, currentColor 25%, transparent); border-radius: 8px; }
.value { flex: none; min-width: 2.4rem; font-size: 1.5rem; font-weight: 700; text-align: center; }
.names { min-width: 0; display: flex; flex-direction: column; overflow-wrap: anywhere; }
.names small, .hint { opacity: 0.7; }
.names small { font-size: 0.8rem; line-height: 1.3; }
.hint { margin: 0.75rem 0 0; text-align: center; font-size: 0.9rem; }
.about { font-size: 1.05rem; }
.big { margin: 1.5rem 0; text-align: center; font-size: 3rem; }
.big small { display: block; font-size: 1.4rem; }
.steps { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; }
</style>
