<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { IonButton, IonNote, IonProgressBar, IonSpinner, IonToggle } from '@ionic/vue'
import { best, choose, current, device, download, fits, hasSpace, k, MODELS, refresh, remove, speeds, stateOf, states, test, works, type Model } from './phone'

const metered = ref(false)
const testing = ref('')
const problem = ref('')
let work: AbortController | undefined

const gb = (bytes: number) => (bytes / 1e9).toFixed(1)
onMounted(() => void run(refresh))
onUnmounted(() => work?.abort())

async function run(what: () => Promise<void>) {
	problem.value = ''
	try {
		await what()
	} catch (error) {
		problem.value = String((error as Error).message ?? error).slice(0, 200)
	}
}
/** A running download goes on from the same place by the new rule. */
async function changeNetwork() {
	for (const model of MODELS) if (stateOf(model) === 'loading') await download(model, metered.value)
}
async function measure(model: Model) {
	work = new AbortController()
	testing.value = model.id
	await run(() => test(model, work!.signal))
	testing.value = ''
}
</script>

<template>
	<p>{{ $t(k('privacy')) }}</p>
	<p
		v-if="!works"
		data-testid="phone-unsupported"
	>
		{{ $t(k('unsupported')) }}
	</p>
	<template v-else-if="device">
		<p data-testid="phone-device">
			{{ $t(k('device'), { memory: gb(device.memory), space: gb(device.space) }) }}
			<strong>{{ best ? $t(k('recommended'), { name: best.name }) : $t(k('tooSmall')) }}</strong>
		</p>
		<ion-toggle
			v-model="metered"
			justify="space-between"
			class="metered"
			data-testid="phone-metered"
			@ion-change="run(changeNetwork)"
		>
			{{ $t(k('metered')) }}
		</ion-toggle>
		<section
			v-for="model in MODELS"
			:key="model.id"
			class="model"
			:data-testid="`phone-model-${model.id}`"
		>
			<h3>{{ model.name }}<template v-if="current?.id === model.id"> ✓</template></h3>
			<p>{{ $t(k(`models.${model.id}`)) }} {{ $t(k('size'), { size: gb(model.size) }) }}</p>
			<ion-note
				v-if="!fits(model)"
				color="danger"
				>{{ $t(k('noMemory')) }}</ion-note
			>
			<p v-if="speeds[model.id]">{{ $t(k('speed'), { seconds: speeds[model.id]!.seconds, on: speeds[model.id]!.backend }) }}</p>
			<template v-if="stateOf(model) === 'loading'">
				<ion-progress-bar :value="states[model.id]!.done / model.size" />
				<p
					v-if="states[model.id]!.wait"
					data-testid="phone-wait"
				>
					{{ $t(k(`wait.${states[model.id]!.wait}`)) }}
				</p>
				<p>{{ $t(k('loading'), { done: (states[model.id]!.done / 1e9).toFixed(2), size: gb(model.size) }) }}</p>
			</template>
			<p v-else-if="stateOf(model) === 'checking'">{{ $t(k('checking')) }}</p>
			<p v-else-if="stateOf(model) === 'failed'">{{ $t(k(states[model.id]!.reason === 'SPACE' ? 'noSpace' : 'failed')) }}</p>
			<p v-else-if="stateOf(model) === 'none' && fits(model) && !hasSpace(model)">{{ $t(k('noSpace')) }}</p>
			<div class="buttons">
				<ion-button
					v-if="stateOf(model) === 'none' || stateOf(model) === 'failed'"
					size="small"
					:disabled="!fits(model) || !hasSpace(model)"
					:data-testid="`phone-download-${model.id}`"
					@click="run(() => download(model, metered))"
				>
					{{ $t(k('download')) }}
				</ion-button>
				<template v-if="stateOf(model) === 'ready'">
					<ion-button
						v-if="current?.id !== model.id"
						size="small"
						@click="run(() => choose(model))"
					>
						{{ $t(k('use')) }}
					</ion-button>
					<ion-button
						size="small"
						fill="outline"
						:disabled="!!testing"
						:data-testid="`phone-test-${model.id}`"
						@click="measure(model)"
					>
						<ion-spinner
							v-if="testing === model.id"
							name="dots"
						/>
						{{ $t(k('test')) }}
					</ion-button>
				</template>
				<ion-button
					v-if="stateOf(model) !== 'none'"
					size="small"
					fill="outline"
					color="danger"
					:data-testid="`phone-remove-${model.id}`"
					@click="run(() => remove(model))"
				>
					{{ $t(k(stateOf(model) === 'ready' ? 'delete' : 'cancel')) }}
				</ion-button>
			</div>
		</section>
	</template>
	<p
		v-if="problem"
		role="alert"
	>
		{{ $t(k('problem')) }} {{ problem }}
	</p>
</template>

<style scoped>
.metered {
	width: 100%;
}
.model {
	margin-top: 1rem;
	padding: 0.75rem 1rem;
	border: 1px solid var(--ion-color-medium);
	border-radius: 4px;
}
.model h3 {
	margin: 0;
	font-size: 1.125rem;
}
.model p {
	margin: 0.25rem 0;
}
.buttons {
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem;
}
</style>
