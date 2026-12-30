import type { Transport } from './transport'
import { listen, phones, type Medium, type PhoneEvent } from './plugin'

export type { Medium }
export type Home = { medium: Medium; name: string; address?: string }
export type Found = { id: string; name: string; medium: Medium }
const CHANNEL = 'rpgtmate@multiplayer'
const AGAIN_MS = 2500

/**
 * The phone's Wi-Fi and Bluetooth, through the app. A connection is accepted by itself: who is on the other end is proved by the host and the client,
 * and the GM compares the code when a phone is new.
 */
export class Nearby implements Transport {
	found: Found[] = []
	#codes = new Map<string, string>()
	#up = new Set<string>()
	#busy = new Set<string>()
	/** We hung up; the plugin will still tell us so. */
	#dropped = new Set<string>()
	#on = new Map<Medium, { name: string; visible: boolean }>()
	#text: ((peer: string, text: string) => void)[] = []
	#peer: ((peer: string, up: boolean) => void)[] = []
	#seeking = false
	#again: ReturnType<typeof setInterval> | undefined
	#listening = listen(event => this.#take(event))
	#closed = false

	/** `home`: the host's phone to come back to. `address`: it was typed by hand, so it may never be "found". */
	constructor(private readonly tell: { found?(found: Found[]): void; failed?(): void; state?(medium: Medium, on: boolean, error?: string, address?: string): void }, public home?: Home) {}

	open(medium: Medium, name: string, visible: boolean): Promise<void> {
		const plugin = phones()
		if (!plugin) return Promise.reject(new Error('no phone'))
		this.#on.set(medium, { name, visible })
		return plugin.start({ medium, name, visible })
	}
	shut(medium: Medium): Promise<void> {
		this.#on.delete(medium)
		return phones()?.stop({ medium }) ?? Promise.resolve()
	}
	/** `id`: a found phone, or for Wi-Fi an address typed by hand. */
	connect(medium: Medium, id: string): void {
		const peer = `${medium}:${id}`
		if (this.#busy.has(peer) || this.#up.has(peer)) return
		this.#busy.add(peer)
		void phones()?.connect({ medium, id }).catch(() => this.#busy.delete(peer))
	}
	send(peer: string, text: string): void {
		void phones()?.send({ ...placeOf(peer), text: JSON.stringify({ channel: CHANNEL, data: text }) }).catch(() => this.drop(peer))
	}
	drop(peer: string): void {
		if (!this.#up.delete(peer)) return
		this.#codes.delete(peer)
		this.#dropped.add(peer)
		void phones()?.disconnect(placeOf(peer)).catch(() => {})
		for (const f of this.#peer) f(peer, false)
	}
	onText(handler: (peer: string, text: string) => void): void { this.#text.push(handler) }
	onPeer(handler: (peer: string, up: boolean) => void): void { this.#peer.push(handler) }
	code(peer: string): string { return this.#codes.get(peer) ?? '' }
	seek(on: boolean): void {
		if (this.#closed || on === this.#seeking) return
		this.#seeking = on
		clearInterval(this.#again)
		if (!on || !this.home) return
		const { medium } = this.home
		void this.open(medium, this.#on.get(medium)?.name ?? '', false).catch(() => {})
		this.#again = setInterval(() => this.#tryHome(), AGAIN_MS)
	}
	async close(): Promise<void> {
		this.#closed = true
		clearInterval(this.#again)
		this.#text = this.#peer = []
		this.#listening()
		await Promise.all([...this.#on.keys()].map(medium => phones()?.stop({ medium }).catch(() => {})))
	}
	#tryHome(): void {
		if (!this.home || this.#up.size) return
		const { medium, name, address } = this.home
		for (const one of this.found) if (one.name === name && one.medium === medium) this.connect(medium, one.id)
		if (address) this.connect(medium, address)
	}
	/** Written by another phone, so it can be anything. */
	#hear(peer: string, text: string): void {
		try {
			const { channel, data } = JSON.parse(text) as { channel?: unknown; data?: unknown }
			if (channel === CHANNEL && typeof data === 'string') for (const f of this.#text) f(peer, data)
		} catch {
			// Not from this mod.
		}
	}
	#take(event: PhoneEvent): void {
		if (this.#closed) return
		const { medium, id = '' } = event, peer = `${medium}:${id}`
		switch (event.type) {
			case 'state':
				if (!event.on) this.#on.delete(medium)
				this.tell.state?.(medium, !!event.on, event.error, event.address)
				break
			case 'found': case 'lost':
				this.found = this.found.filter(x => x.id !== id || x.medium !== medium)
				if (event.type === 'found') this.found.push({ id, medium, name: event.name ?? '' })
				this.tell.found?.(this.found)
				if (this.#seeking) this.#tryHome()
				break
			case 'request': case 'calling':
				this.#codes.set(peer, event.code ?? '')
				void phones()?.accept({ medium, id }).catch(() => {})
				break
			case 'message':
				if (this.#up.has(peer)) this.#hear(peer, event.text ?? '')
				break
			case 'connected':
				this.#busy.delete(peer)
				this.#dropped.delete(peer)
				this.#up.add(peer)
				for (const f of this.#peer) f(peer, true)
				break
			case 'disconnected':
				if (this.#dropped.delete(peer)) break
				this.#busy.delete(peer)
				this.#codes.delete(peer)
				if (this.#up.delete(peer)) for (const f of this.#peer) f(peer, false)
				else this.tell.failed?.()
		}
	}
}
const placeOf = (peer: string) => ({ medium: peer.slice(0, peer.indexOf(':')) as Medium, id: peer.slice(peer.indexOf(':') + 1) })

export const MEDIA: Record<Medium, string> = { wifi: 'Wi-Fi', bluetooth: 'Bluetooth' }
