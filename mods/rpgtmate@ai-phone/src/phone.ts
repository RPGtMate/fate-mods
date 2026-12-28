import { computed, ref } from 'vue'
import type { FateExtensionHost } from '@fate-app/mod-types'
import manifest from '../manifest.json'
import type { Ai, AiRequest } from './ai'
import Settings from './Settings.vue'

export const k = (key: string) => `${manifest.id}.${key}`

/** The plugin of the app: android/app/src/main/java/com/sonder/fate_core/ai/LocalAiPlugin.java */
export type LocalAi = {
	device(): Promise<{ supported: boolean; memory: number; space: number }>
	status(options: { file: string }): Promise<Status>
	download(options: { file: string; url: string; sha256: string; title: string; metered: boolean }): Promise<void>
	remove(options: { file: string }): Promise<void>
	ask(options: { file: string; system: string; prompt: string; schema: string; maxTokens: number; temperature: number }): Promise<{ text: string; backend: string; loadMs: number; ms: number }>
	cancel(): Promise<void>
}
/** `wait`: why it stands still. `reason`: why it failed. Both only from newer versions of the plugin. */
export type Status = { state: State; done: number; wait?: '' | 'wifi' | 'network' | 'retry'; reason?: '' | 'SPACE' | 'GONE' | 'WRONG' }
export type State = 'none' | 'loading' | 'checking' | 'ready' | 'failed'
/** `memory`: what the phone must report in all; a "8 GB" phone reports about 7.5. */
export type Model = { id: string; name: string; file: string; repo: string; revision: string; size: number; sha256: string; memory: number }

/** The best one first. All of them have the Apache 2.0 licence and need no account. A fixed revision, so the file is always the one that was checked. */
export const MODELS: Model[] = [
	{
		id: 'gemma',
		name: 'Gemma 4 E2B',
		file: 'gemma-4-E2B-it.litertlm',
		repo: 'litert-community/gemma-4-E2B-it-litert-lm',
		revision: 'c6a1202a829ddd234650c1adaebfa7215c935c8b',
		size: 2481831936,
		sha256: '3bbd6af6e175fec302cf1a0ebbbf13a0dd15a446215e20abec980042d9f27415',
		memory: 7e9
	},
	{
		id: 'qwen',
		name: 'Qwen3 1.7B',
		file: 'Qwen3_1.7B.litertlm',
		repo: 'litert-community/Qwen3-1.7B',
		revision: '3e71fdc616e563401dead2e0992fbf39c79390f6',
		size: 1754890240,
		sha256: 'e40599625f3e446d6522674586a40566d6a3a117af608f6e9ea46ac86d326461',
		memory: 5.2e9
	},
	{
		id: 'qwen-small',
		name: 'Qwen3 0.6B',
		file: 'Qwen3-0.6B.litertlm',
		repo: 'litert-community/Qwen3-0.6B',
		revision: '8d42ab5f1db14cad987fac57aeb17d070f9e180d',
		size: 613722264,
		sha256: 'c5f39b4191926786c3e6668b62af4d6eb15248dfc7a5348252a9b406f33f2108',
		memory: 3.4e9
	}
]
/** Free space that must be left after a download. */
const SPARE = 1e9

export const native = ref<LocalAi>()
export const device = ref<Awaited<ReturnType<LocalAi['device']>>>()
export const states = ref<Record<string, Status>>({})
const chosen = ref('')
/** Tokens are not counted by every service, so the speed is told in seconds for a usual request. */
export const speeds = ref<Record<string, { seconds: number; backend: string }>>({})

export const works = computed(() => !!native.value && !!device.value?.supported)
export const fits = (model: Model) => (device.value?.memory ?? 0) >= model.memory
export const hasSpace = (model: Model) => (device.value?.space ?? 0) >= model.size + SPARE
export const stateOf = (model: Model) => states.value[model.id]?.state ?? 'none'
/** The best one that this phone can hold. */
export const best = computed(() => (works.value ? MODELS.find(fits) : undefined))
export const current = computed(() => {
	const here = MODELS.filter(model => stateOf(model) === 'ready')
	return here.find(model => model.id === chosen.value) ?? here[0]
})

let host: FateExtensionHost
let ai: Ai
let timer: ReturnType<typeof setTimeout> | undefined

export async function refresh(): Promise<void> {
	clearTimeout(timer)
	if (!native.value) return
	device.value = await native.value.device()
	if (!device.value.supported) return
	states.value = Object.fromEntries(await Promise.all(MODELS.map(async model => [model.id, await native.value!.status({ file: model.file })] as const)))
	// The download goes on without the app; this is only for what the screen shows.
	if (Object.values(states.value).some(one => one.state === 'loading' || one.state === 'checking')) timer = setTimeout(() => void refresh(), 1500)
}
export async function choose(model: Model): Promise<void> {
	chosen.value = model.id
	await host.store.set({ chosen: model.id })
}
export async function download(model: Model, metered: boolean): Promise<void> {
	await native.value!.download({
		file: model.file,
		url: `https://huggingface.co/${model.repo}/resolve/${model.revision}/${model.file}`,
		sha256: model.sha256,
		title: model.name,
		metered
	})
	await choose(model)
	await refresh()
}
export async function remove(model: Model): Promise<void> {
	await native.value!.remove({ file: model.file })
	const { [model.id]: _, ...rest } = speeds.value
	speeds.value = rest
	await host.store.set({ speeds: rest })
	await refresh()
}

async function answer(model: Model, { system, prompt, schema, maxTokens, temperature, signal }: AiRequest) {
	const cancel = () => void native.value!.cancel()
	signal.addEventListener('abort', cancel, { once: true })
	try {
		return await native.value!.ask({ file: model.file, system, prompt, schema: JSON.stringify(schema), maxTokens, temperature })
	} catch (error) {
		signal.throwIfAborted()
		throw /memory|alloc/i.test(String(error)) ? ai.error('memory') : error
	} finally {
		signal.removeEventListener('abort', cancel)
	}
}

/** A usual request, timed. The first start of a model takes longer and is not counted. */
export async function test(model: Model, signal: AbortSignal): Promise<void> {
	const schema = { type: 'object', properties: { names: { type: 'array', items: { type: 'string' }, minItems: 6, maxItems: 6 } }, required: ['names'], additionalProperties: false }
	const { ms, backend } = await answer(model, { system: 'Answer only with JSON.', prompt: 'Suggest 6 names for sailors in a fantasy story.', schema, maxTokens: 200, temperature: 0.8, signal })
	speeds.value = { ...speeds.value, [model.id]: { seconds: Math.max(1, Math.round(ms / 1000)), backend } }
	await host.store.set({ speeds: JSON.parse(JSON.stringify(speeds.value)) })
}

export async function setup(given: FateExtensionHost): Promise<void> {
	host = given
	ai = host.use<Ai>('rpgtmate@ai')
	chosen.value = (await host.store.get<string>('chosen')) ?? ''
	speeds.value = (await host.store.get<typeof speeds.value>('speeds')) ?? {}
	// The browser tests put a make-believe plugin in its place.
	native.value = (globalThis as { fakeLocalAi?: LocalAi }).fakeLocalAi ?? host.native<LocalAi>('LocalAi')
	ai.addProvider({
		id: manifest.id,
		name: k('name'),
		about: k('about'),
		ready: () => !!current.value,
		settings: Settings,
		ask: async request => (await answer(current.value!, request)).text
	})
	await refresh().catch(error => console.error(`[${manifest.id}]`, error))
}
