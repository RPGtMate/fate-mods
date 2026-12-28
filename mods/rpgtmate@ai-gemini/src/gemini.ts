import { ref } from 'vue'
import type { FateExtensionHost } from '@fate-app/mod-types'
import manifest from '../manifest.json'
import type { Ai, AiRequest } from './ai'
import Settings from './Settings.vue'

export const k = (key: string) => `${manifest.id}.${key}`
/** The first one is the default: fast, and it has a free tier. */
export const MODELS = ['gemini-3.5-flash-lite', 'gemini-3.8-flash']
export const saved = ref({ key: '', model: MODELS[0]! })
let host: FateExtensionHost
let ai: Ai

/** Only on this device: not in exported characters, and deleted together with the mod. */
export async function save(next: Partial<typeof saved.value>): Promise<void> {
	const all = { ...saved.value, ...next }
	await host.store.set({ saved: all })
	saved.value = all
}

type Answer = { candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[]; error?: { status?: string; message?: string; details?: { reason?: string }[] } }

async function ask({ system, prompt, schema, maxTokens, temperature, signal }: AiRequest): Promise<string> {
	let response: Response
	try {
		response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(saved.value.model)}:generateContent`, {
			method: 'POST',
			signal,
			headers: { 'content-type': 'application/json', 'x-goog-api-key': saved.value.key },
			body: JSON.stringify({
				systemInstruction: { parts: [{ text: system }] },
				contents: [{ role: 'user', parts: [{ text: prompt }] }],
				// Thinking counts as output too, so there is room for some.
				generationConfig: { responseMimeType: 'application/json', responseJsonSchema: schema, maxOutputTokens: maxTokens + 1000, temperature, thinkingConfig: { thinkingLevel: 'MINIMAL' } }
			})
		})
	} catch (error) {
		signal.throwIfAborted()
		throw error instanceof TypeError ? ai.error('offline') : error
	}
	const answer = (await response.json().catch(() => ({}))) as Answer
	if (!response.ok) {
		const reason = answer.error?.details?.find(one => one.reason)?.reason
		if (reason?.startsWith('API_KEY') || response.status === 401 || response.status === 403) throw ai.error('key')
		if (response.status === 429) throw ai.error('limit')
		if (response.status === 404) throw ai.error('model')
		if (response.status >= 500) throw ai.error('busy')
		throw new Error(answer.error?.message ?? String(response.status))
	}
	return (answer.candidates?.[0]?.content?.parts ?? []).filter(part => !part.thought).map(part => part.text ?? '').join('')
}

export async function setup(given: FateExtensionHost): Promise<void> {
	host = given
	ai = host.use<Ai>('rpgtmate@ai')
	saved.value = { ...saved.value, ...(await host.store.get<Partial<typeof saved.value>>('saved')) }
	ai.addProvider({ id: manifest.id, name: k('name'), about: k('about'), ready: () => !!saved.value.key, settings: Settings, ask })
}
