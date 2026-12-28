import { ref } from 'vue'
import type { FateExtensionHost } from '@fate-app/mod-types'
import manifest from '../manifest.json'
import type { Ai, AiRequest } from './ai'
import Settings from './Settings.vue'

export const k = (key: string) => `${manifest.id}.${key}`
const URL = 'https://openrouter.ai/api/v1'
/** `openrouter/free` takes one of the free models that can answer with JSON. `keep`: also services that may keep the texts or learn from them. */
export const saved = ref({ key: '', model: 'openrouter/free', keep: false })
let host: FateExtensionHost
let ai: Ai

/** Only on this device: not in exported characters, and deleted together with the mod. */
export async function save(next: Partial<typeof saved.value>): Promise<void> {
	const all = { ...saved.value, ...next }
	await host.store.set({ saved: all })
	saved.value = all
}

/** The models that can answer by a schema, the cheapest first. Asked for only when the user wants to choose. */
export async function models(): Promise<{ id: string; name: string; free: boolean }[]> {
	const { data } = (await (await fetch(`${URL}/models?supported_parameters=structured_outputs&limit=1000`)).json()) as { data: { id: string; name: string; pricing: { prompt: string; completion: string } }[] }
	const price = (one: (typeof data)[number]) => Number(one.pricing.prompt) + Number(one.pricing.completion)
	return data
		.filter(one => price(one) >= 0)
		.sort((a, b) => price(a) - price(b))
		.map(one => ({ id: one.id, name: one.name, free: price(one) === 0 }))
}

type Answer = { choices?: { message?: { content?: string } }[]; error?: { code?: number; message?: string } }

async function ask({ system, prompt, schema, maxTokens, temperature, signal }: AiRequest): Promise<string> {
	let response: Response
	try {
		response = await fetch(`${URL}/chat/completions`, {
			method: 'POST',
			signal,
			headers: { 'content-type': 'application/json', authorization: `Bearer ${saved.value.key}` },
			body: JSON.stringify({
				model: saved.value.model,
				messages: [
					{ role: 'system', content: system },
					{ role: 'user', content: prompt }
				],
				// Some models think first, and that counts as output too.
				max_tokens: maxTokens + 1500,
				temperature,
				response_format: { type: 'json_schema', json_schema: { name: 'answer', schema } },
				provider: { require_parameters: true, data_collection: saved.value.keep ? 'allow' : 'deny' }
			})
		})
	} catch (error) {
		signal.throwIfAborted()
		throw error instanceof TypeError ? ai.error('offline') : error
	}
	const answer = (await response.json().catch(() => ({}))) as Answer
	// An error during the answer comes with status 200.
	const code = answer.error?.code ?? response.status
	if (code === 401) throw ai.error('key')
	if (code === 402) throw ai.error('credit')
	if (code === 429) throw ai.error('limit')
	if (code === 404 || code === 503) throw ai.error('model')
	if (code >= 500 || code === 408) throw ai.error('busy')
	if (code >= 400) throw new Error(answer.error?.message ?? String(code))
	return answer.choices?.[0]?.message?.content ?? ''
}

export async function setup(given: FateExtensionHost): Promise<void> {
	host = given
	ai = host.use<Ai>('rpgtmate@ai')
	saved.value = { ...saved.value, ...(await host.store.get<Partial<typeof saved.value>>('saved')) }
	ai.addProvider({ id: manifest.id, name: k('name'), about: k('about'), ready: () => !!saved.value.key, settings: Settings, ask })
}
