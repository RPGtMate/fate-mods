import type { Command, Refusal, View } from '../core/game'
import { isRaw, type Doc } from '../core/doc'
import { PROTOCOL } from './host'
import { nonce, proof } from './proof'
import { Frames, type Transport } from './transport'

/** waiting: no GM yet · joined · retrying: the link fell, coming back by itself · lost: the person must choose Reconnect or Exit · left */
export type Status = 'waiting' | 'joined' | 'retrying' | 'lost' | 'left'
/** false-host: it names our game but does not know our secret. forgotten: the GM's game no longer knows this phone. */
export type Refused = 'version' | 'game' | 'identity' | 'full' | 'not-saved' | 'false-host' | 'forgotten' | 'declined'
/** `used`: the host has taken it, so it is never sent again, only proved. */
export type Key = { secret: string; used: boolean }
export const RETRY_MS = 30_000

export type Unsent = { id: string; command: Command }
type Waiting = Unsent & { done: (why?: Refusal | 'left') => void }
export type ClientOptions = {
	device: string
	nick: string
	/** This phone's key for a game, made once and kept. Asked for only after the host has said which game it is. */
	key(game: string): Key | Promise<Key>
	onKeyUsed(game: string): void
	/** What the host has not confirmed, to be kept and given back as `unsent` if the phone kills the app. */
	onUnsent?(unsent: Unsent[]): void
	/** The GM is asked to let this new phone in and compares this code. */
	onCode?(code: string): void
	onView(view: View): void
	onStatus(status: Status, why?: Refused): void
}

/** A player's phone. */
export class Client {
	status: Status = 'waiting'
	view: View | undefined
	/** The game this phone sits in. Another host's game is not mixed into it. */
	#game: string | undefined
	#frames = new Frames()
	#host: string | undefined
	#hello: { game: string; nonce: string } | undefined
	/** We have answered the host as far as we must, so its views count. */
	#proved = false
	/** It turned us away, or we it, and the line is still open. */
	#away: string | undefined
	/** The first view of a connection counts even if its number is lower: the GM may have gone back to a saved copy. */
	#fresh = true
	#queue: Waiting[]
	/** Done by the host, but the view that shows it is not here yet. */
	#done: { id: string; rev: number } | undefined
	#sheets = new Map<string, Doc>()
	/** The newest view, still without some of its sheets. */
	#half: View | undefined
	#timer: ReturnType<typeof setTimeout> | undefined

	constructor(private readonly transport: Transport, private readonly options: ClientOptions, game?: string, unsent: Unsent[] = []) {
		this.#game = game
		this.#queue = unsent.map(one => ({ ...one, done: () => {} }))
		transport.onPeer(peer => {
			this.#frames.forget(peer)
			if (peer === this.#away) this.#away = undefined
			if (peer === this.#host) this.#lostHost()
		})
		transport.onText((peer, part) => { if (this.status !== 'left') void this.#take(peer, this.#frames.join(peer, part)) })
	}
	/** Actions the host has not confirmed yet. */
	get unsent(): Unsent[] { return this.#queue.map(({ id, command }) => ({ id, command })) }

	/** Sent one at a time; kept and sent again if the link falls, and the host does each only once. */
	act(command: Command): Promise<Refusal | 'left' | undefined> {
		if (this.status === 'left') return Promise.resolve('left')
		return new Promise(done => {
			this.#queue.push({ id: crypto.randomUUID(), command, done })
			this.options.onUnsent?.(this.unsent)
			if (this.#queue.length === 1) this.#next()
		})
	}
	/** Reconnect, or come back to a game after the app was closed: try for 30 seconds. */
	retry(): void {
		if (this.status !== 'lost' && this.status !== 'waiting') return
		this.#retrying()
	}
	/** Stop waiting now and show the choice. */
	cancel(): void {
		if (this.status !== 'retrying') return
		this.#stop('lost')
	}
	/** Exit. The caller then removes what this game lent from the screen. */
	exit(): void {
		if (this.status === 'left') return
		this.#stop('left')
		this.view = undefined
		for (const one of this.#queue.splice(0)) one.done('left')
	}
	/** The table is closed, the seat stays: nothing more is told or sent, and what was not confirmed stays kept. */
	close(): void {
		clearTimeout(this.#timer)
		this.status = 'left'
		this.#host = this.#hello = undefined
		for (const one of this.#queue.splice(0)) one.done('left')
	}
	/** Somebody was chosen to connect to. The one before, or an open line where we were turned away, must not be in the way. */
	turnTo(peer: string): void {
		if (this.#host !== peer) this.#hangUp()
		else if (this.#away) this.transport.drop(this.#away)
	}

	#lostHost(): void {
		this.#host = this.#hello = this.#done = undefined
		this.#proved = false
		if (this.status === 'joined') this.#retrying()
	}
	#hangUp(): void {
		const lines = [this.#host, this.#away]
		this.#host = this.#hello = this.#done = this.#away = undefined
		this.#proved = false
		for (const peer of lines) if (peer) this.transport.drop(peer)
	}
	#retrying(): void {
		this.#hangUp()
		clearTimeout(this.#timer)
		this.transport.seek(true)
		this.#timer = setTimeout(() => this.#stop('lost'), RETRY_MS)
		this.#set('retrying')
	}
	#stop(status: 'lost' | 'left', why?: Refused): void {
		clearTimeout(this.#timer)
		this.transport.seek(false)
		// An answer that comes too late must not open the table again.
		this.#hangUp()
		this.#set(status, why)
	}
	#set(status: Status, why?: Refused): void {
		this.status = status
		this.options.onStatus(status, why)
	}
	async #take(peer: string, raw: unknown): Promise<void> {
		if (!isRaw(raw)) return
		if (raw.is === 'offer' && typeof raw.game === 'string') {
			if (this.#host) return
			// The person was told that it is lost, and chooses.
			if (this.status === 'lost') return this.transport.drop(peer)
			// Somebody else's game under the same name: hang up, so that the right one can be tried.
			if (this.#game !== undefined && this.#game !== raw.game) return this.transport.drop(peer)
			this.#host = peer
			this.#proved = false
			if (raw.v !== PROTOCOL) return this.#turnAway('version')
			this.#fresh = true
			this.#half = this.#done = undefined
			this.#sheets.clear()
			this.#hello = { game: raw.game, nonce: nonce() }
			return this.#send({ is: 'hello', v: PROTOCOL, game: raw.game, device: this.options.device, nonce: this.#hello.nonce })
		}
		if (peer !== this.#host) return
		if (raw.is === 'refuse') return this.#turnAway(raw.why as Refused)
		const hello = this.#hello
		if (hello && (raw.is === 'enroll' || raw.is === 'challenge')) {
			const { secret, used } = await this.options.key(hello.game), { device, nick } = this.options
			if (raw.is === 'enroll') {
				if (this.#hello !== hello) return
				if (used) return this.#turnAway('forgotten')
				this.options.onCode?.(this.transport.code(peer))
				this.#proved = true
				return this.#send({ is: 'join', secret, nick })
			}
			const nonces = [hello.nonce, String(raw.nonce), this.transport.code(peer)]
			const right = raw.proof === (await proof(secret, 'host', hello.game, device, nonces)), mine = await proof(secret, 'phone', hello.game, device, nonces)
			if (this.#hello !== hello) return
			if (!right) return this.#turnAway('false-host')
			this.#proved = true
			return this.#send({ is: 'prove', proof: mine })
		}
		if (!this.#proved) return
		if (raw.is === 'view') this.#gather(raw.view as View)
		if (raw.is === 'result' && this.#queue[0]?.id === raw.id) {
			if (raw.why) return this.#finish(raw.why as Refusal)
			this.#done = { id: String(raw.id), rev: Number(raw.rev) }
			this.#settle()
		}
	}
	#settle(): void {
		if (this.#done && !this.#fresh && this.view && this.view.rev >= this.#done.rev && this.#queue[0]?.id === this.#done.id) this.#finish()
	}
	#finish(why?: Refusal): void {
		this.#done = undefined
		this.#queue.shift()!.done(why)
		this.options.onUnsent?.(this.unsent)
		this.#next()
	}
	/** Messages can overtake each other, so a view may come before the sheet it speaks of. */
	#gather(view: View): void {
		const key = (c: { id: string; sheetRev: number }) => `${c.id}/${c.sheetRev}`
		for (const c of view.characters) if (c.sheet) this.#sheets.set(key(c), c.sheet)
		if (!this.#half || view.rev >= this.#half.rev) this.#half = view
		const characters = this.#half.characters.map(({ known, ...c }: View['characters'][number] & { known?: true }) => (known ? { ...c, sheet: this.#sheets.get(key(c)) } : c))
		if (this.#half.characters.some((c, i) => 'known' in c && !characters[i]!.sheet)) return
		const used = new Set(characters.map(key))
		for (const old of this.#sheets.keys()) if (!used.has(old)) this.#sheets.delete(old)
		this.#see({ ...this.#half, characters })
	}
	#turnAway(why: Refused): void {
		// Trying again by itself would only ask the GM again; and who sat at the table must see that it is over.
		if (this.status === 'joined' || (this.status === 'retrying' && why === 'declined')) return this.#stop('lost', why)
		this.#away = this.#host
		this.#host = this.#hello = undefined
		this.#proved = false
		this.options.onStatus(this.status, why)
	}
	#see(view: View): void {
		// Messages can overtake each other: an older picture never replaces a newer one.
		if (!this.#fresh && this.view && view.rev < this.view.rev) return
		if (view.id !== this.#hello?.game) return
		if (this.#fresh) this.options.onKeyUsed(view.id)
		this.#fresh = false
		this.view = view
		this.#game = view.id
		if (this.status !== 'joined') {
			clearTimeout(this.#timer)
			this.transport.seek(false)
			this.#set('joined')
			this.#next()
		}
		this.options.onView(view)
		this.#settle()
	}
	#next(): void {
		const first = this.#queue[0]
		if (first && this.status === 'joined') this.#send({ is: 'command', id: first.id, command: first.command })
	}
	#send(message: unknown): void { if (this.#host) for (const part of this.#frames.split(message)) this.transport.send(this.#host, part) }
}
