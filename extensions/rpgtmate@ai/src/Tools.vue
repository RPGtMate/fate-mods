<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Character, FateContext } from '@fate-app/mod-types'
import { IonButton, IonIcon, IonInput, IonSelect, IonSelectOption, IonSpinner, IonTextarea, useIonRouter } from '@ionic/vue'
import { REASONS, type AiDraft, type AiField, type AiReason, type AiTool } from './api'
import { AiError, asker, describe, host, k, MOD_ID, provider, ready, tools } from './state'
import Panel from './Panel.vue'

const { place } = defineProps<{ place: AiTool['place'] }>()
/** Only on a sheet. */
const character = defineModel<Character>()
const { t, locale } = useI18n({ useScope: 'global' })
const router = useIonRouter()

const shown = computed(() => tools.value.filter(tool => tool.place === place && (!character.value || !tool.fits || tool.fits(character.value))))
const isOpen = ref(false)
const tool = ref<AiTool>()
const fields = ref<AiField[]>([])
const values = ref<Record<string, string>>({})
const drafts = ref<(AiDraft & { taken?: boolean })[]>([])
const problem = ref('')
const work = ref<AbortController>()
let context: FateContext | undefined

const say = (key: string, given?: Record<string, unknown>) => t(key, given ?? {})
const copyOf = () => character.value && (JSON.parse(JSON.stringify(character.value)) as Character)

async function open(next: AiTool) {
	const copy = copyOf()
	context = copy && (await host.install(copy)).context
	tool.value = next
	fields.value = next.fields?.({ character: copy, context, t: say }) ?? []
	// What was typed for one tool is of use for the next one.
	for (const { id, options } of fields.value) if (options && !options.some(one => one.value === values.value[id])) values.value[id] = options[0]?.value ?? ''
	drafts.value = []
	problem.value = ''
	isOpen.value = true
}

async function run() {
	const mine = (work.value = new AbortController())
	problem.value = ''
	try {
		const copy = copyOf()
		const made = await tool.value!.run({
			character: copy,
			context,
			values: { ...values.value },
			locale: locale.value,
			about: copy ? describe(copy, context?.shared ?? {}, say) : '',
			t: say,
			ask: asker(mine.signal, locale.value)
		})
		if (!mine.signal.aborted) drafts.value = made
	} catch (error) {
		if (mine.signal.aborted) return
		const reason = error instanceof AiError ? error.reason : undefined
		if (!reason) console.error(`[${MOD_ID}]`, error)
		problem.value = reason && REASONS.includes(reason as AiReason) ? t(k(`problem.${reason}`)) : t(k('problem.other'), { text: String((error as Error).message ?? error).slice(0, 200) })
	} finally {
		if (work.value === mine) work.value = undefined
	}
}
function stop() {
	work.value?.abort()
	work.value = undefined
}
function toSettings() {
	isOpen.value = false
	router.push(`/tabs/settings/extension/${encodeURIComponent(MOD_ID)}/ai`)
}
async function take(draft: AiDraft & { taken?: boolean }) {
	if (draft.taken) return
	draft.taken = true
	try {
		await draft.take(draft, character.value)
	} catch (error) {
		draft.taken = false
		console.error(`[${MOD_ID}]`, error)
		problem.value = t(k('problem.other'), { text: String((error as Error).message ?? error).slice(0, 200) })
	}
}
</script>

<template>
	<div class="tools">
		<ion-button
			v-for="one in shown"
			:key="one.id"
			fill="outline"
			:data-testid="`ai-tool-${one.id}`"
			@click="open(one)"
		>
			<!-- eslint-disable-next-line vue/no-deprecated-slot-attribute -- native Ionic web-component slot, not a Vue slot -->
			<ion-icon slot="start" :icon="one.icon" aria-hidden="true" />
			{{ $t(one.title) }}
		</ion-button>
	</div>

	<Panel
		v-model="isOpen"
		:title="tool ? $t(tool.title) : ''"
		:close-label="$t(k('close'))"
		@update:model-value="stop"
	>
		<template v-if="!ready">
			<p>{{ $t(k(provider ? 'notReady' : 'noProvider')) }}</p>
			<ion-button
				expand="block"
				data-testid="ai-to-settings"
				@click="toSettings"
			>
				{{ $t(k('toSettings')) }}
			</ion-button>
		</template>
		<form
			v-else
			@submit.prevent="work ? stop() : run()"
		>
			<template
				v-for="field in fields"
				:key="field.id"
			>
				<ion-select
					v-if="field.options"
					v-model="values[field.id]"
					interface="popover"
					:label="$t(field.label)"
					:data-testid="`ai-field-${field.id}`"
				>
					<ion-select-option
						v-for="option in field.options"
						:key="option.value"
						:value="option.value"
					>
						{{ option.label }}
					</ion-select-option>
				</ion-select>
				<ion-input
					v-else
					v-model="values[field.id]"
					:label="$t(field.label)"
					label-placement="stacked"
					:placeholder="field.hint && $t(field.hint)"
					:maxlength="300"
					:data-testid="`ai-field-${field.id}`"
				/>
			</template>
			<ion-button
				expand="block"
				type="submit"
				:fill="work ? 'outline' : 'solid'"
				data-testid="ai-run"
			>
				<ion-spinner
					v-if="work"
					name="dots"
				/>
				{{ $t(k(work ? 'stop' : drafts.length ? 'again' : 'suggest')) }}
			</ion-button>
			<p class="from">{{ $t(k('from'), { name: $t(provider!.name) }) }}</p>
		</form>

		<p
			v-if="problem"
			role="alert"
			class="problem"
			data-testid="ai-problem"
		>
			{{ problem }}
		</p>
		<ul class="drafts">
			<li
				v-for="(draft, i) in drafts"
				:key="i"
				data-testid="ai-draft"
				:class="{ taken: draft.taken }"
			>
				<ion-textarea
					v-if="draft.editable && !draft.taken"
					v-model="draft.title"
					auto-grow
					:rows="1"
					:aria-label="$t(k('draft'))"
				/>
				<strong
					v-else
					dir="auto"
					>{{ draft.title }}</strong
				>
				<em v-if="draft.note">{{ draft.note }}</em>
				<ion-textarea
					v-if="draft.text !== undefined && draft.editable && !draft.taken"
					v-model="draft.text"
					auto-grow
					:rows="2"
					:aria-label="$t(k('draft'))"
				/>
				<span
					v-else-if="draft.text"
					dir="auto"
					>{{ draft.text }}</span
				>
				<ion-button
					size="small"
					:disabled="draft.taken"
					data-testid="ai-take"
					@click="take(draft)"
				>
					{{ $t(k(draft.taken ? 'taken' : 'take')) }}
				</ion-button>
			</li>
		</ul>
		<p
			v-if="drafts.length"
			class="from"
		>
			{{ $t(k('check')) }}
		</p>
	</Panel>
</template>

<style scoped>
.tools {
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem;
}
.tools ion-button {
	flex: 1 1 40%;
}
.drafts {
	list-style: none;
	margin: 1rem 0 0;
	padding: 0;
	display: grid;
	gap: 0.75rem;
}
.drafts li {
	display: grid;
	gap: 0.25rem;
	padding: 0.75rem 1rem;
	border: 1px solid var(--ion-color-medium);
	border-radius: 4px;
	overflow-wrap: anywhere;
}
.drafts ion-button {
	justify-self: end;
}
.taken {
	opacity: 0.6;
}
.drafts em,
.from {
	font-size: 0.875rem;
	opacity: 0.8;
}
.problem {
	color: var(--ion-color-danger);
}
</style>
