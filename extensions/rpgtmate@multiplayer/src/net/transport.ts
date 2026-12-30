/** Phones that are connected; who they are is still to be proved. The native plugin and the in-memory one for tests both look like this. */
export interface Transport {
	/** Not promised to arrive in the order sent. At most 24 KB. */
	send(peer: string, text: string): void
	onText(handler: (peer: string, text: string) => void): void
	onPeer(handler: (peer: string, up: boolean) => void): void
	/** Try to bring a lost phone back. */
	seek(on: boolean): void
	/** Hang up. The handlers of `onPeer` hear of it at once. */
	drop(peer: string): void
	/** Four digits that both phones show for this connection. They differ if somebody sits in between. */
	code(peer: string): string
}

const PART = 16_000
const MESSAGE_MAX = 4_000_000
const OPEN_MAX = 8

const encode = (text: string) => {
	const bytes = new TextEncoder().encode(text)
	let out = ''
	for (let i = 0; i < bytes.length; i += 8192) out += String.fromCharCode(...bytes.subarray(i, i + 8192))
	return btoa(out)
}
const decode = (text: string) => new TextDecoder().decode(Uint8Array.from(atob(text), c => c.charCodeAt(0)))

/** Cuts long messages into parts that fit, and puts them together again whatever order they come in. */
export class Frames {
	#next = 0
	#open = new Map<string, { parts: (string | undefined)[]; left: number }>()

	split(message: unknown): string[] {
		const all = encode(JSON.stringify(message)), id = this.#next++, count = Math.ceil(all.length / PART)
		return Array.from({ length: count }, (_, i) => JSON.stringify([id, i, count, all.slice(i * PART, (i + 1) * PART)]))
	}
	/** The whole message once its last part is here. */
	join(peer: string, text: string): unknown {
		try {
			const [id, i, count, part] = JSON.parse(text) as [number, number, number, string]
			if (![id, i, count].every(Number.isInteger) || typeof part !== 'string' || i < 0 || i >= count || count > MESSAGE_MAX / PART) return undefined
			const key = `${peer}/${id}`
			let open = this.#open.get(key)
			if (!open) {
				const same = [...this.#open.keys()].filter(k => k.startsWith(`${peer}/`))
				if (same.length >= OPEN_MAX) this.#open.delete(same[0]!)
				this.#open.set(key, (open = { parts: Array(count).fill(undefined), left: count }))
			}
			if (open.parts.length !== count || open.parts[i] !== undefined) return undefined
			open.parts[i] = part
			if (--open.left) return undefined
			this.#open.delete(key)
			return JSON.parse(decode(open.parts.join('')))
		} catch {
			return undefined
		}
	}
	forget(peer: string): void {
		for (const key of this.#open.keys()) if (key.startsWith(`${peer}/`)) this.#open.delete(key)
	}
}
