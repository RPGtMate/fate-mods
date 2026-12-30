import { admit, apply, readCommand, realWorld, view, type Command, type Game, type Refusal, type View, type World } from '../core/game'
import { isRaw, text } from '../core/doc'
import { nonce, proof } from './proof'
import { Frames, type Transport } from './transport'

export const PROTOCOL = 5

/**
 * host > phone: offer {v, game, name} · enroll · challenge {nonce, proof} · refuse {why} · view {view} · result {id, rev, why?}
 * phone > host: hello {v, game, device, nonce} · join {secret, nick} · prove {proof} · command {id, command}
 * A phone the host does not know is asked to join and sends its new secret once; the GM compares the code and lets it in.
 * A view names a sheet that this phone already has only by its number (`sheetRev`).
 * After that both sides only prove that they know the secret, for the code of this very connection.
 */
type Greeting = { device: string; theirs: string; ours: string }

/** Asks the GM about a new phone. */
export type Confirm = (nick: string, code: string) => Promise<boolean>

/** The GM's phone. With nobody connected it is simply a game on one phone. */
export class Host {
	#frames = new Frames()
	/** Connected phones that have proved who they are: peer to device id. */
	#who = new Map<string, string>()
	#greetings = new Map<string, Greeting>()
	/** The sheets a peer has: character id to `sheetRev`. */
	#has = new Map<string, Map<string, number>>()
	#line: Promise<unknown> = Promise.resolve()

	/** `changed`: the game is a new one, or somebody came or went. `save` must finish before anybody hears of a change, so a restart can never take back a roll that was seen. */
	constructor(public game: Game, private readonly save: (game: Game) => Promise<void> | void, private readonly transport?: Transport, private readonly confirm: Confirm = async () => false, private readonly world: World = realWorld, private readonly changed: () => void = () => {}) {
		transport?.onPeer((peer, up) => {
			this.#frames.forget(peer)
			this.#greetings.delete(peer)
			this.#has.delete(peer)
			if (this.#who.delete(peer)) this.changed()
			if (up) this.#send(peer, { is: 'offer', v: PROTOCOL, game: this.game.id, name: this.game.name })
		})
		transport?.onText((peer, part) => {
			const raw = this.#frames.join(peer, part)
			if (isRaw(raw)) void this.#inLine(() => this.#take(peer, raw))
		})
	}
	get view(): View { return view(this.game, this.game.host) }
	online = (device: string) => device === this.game.host || [...this.#who.values()].includes(device)

	/** The GM's own actions take the same road as everybody else's. */
	act(command: Command): Promise<Refusal | undefined> { return this.#inLine(() => this.#run(this.game.host, this.world.id(), command)) }

	/** One thing at a time: the next one starts from the saved result of this one. */
	#inLine<T>(work: () => Promise<T>): Promise<T> {
		const mine = this.#line.then(work)
		this.#line = mine.catch(() => undefined)
		return mine
	}
	async #run(device: string, id: string, command: Command): Promise<Refusal | undefined> {
		const answer = apply(this.game, device, id, command, this.world)
		if ('refused' in answer) return answer.refused
		return answer.game === this.game || (await this.#keep(answer.game)) ? undefined : 'not-saved'
	}
	async #keep(game: Game): Promise<boolean> {
		try {
			await this.save(game)
		} catch {
			return false
		}
		this.game = game
		for (const [peer, device] of this.#who) {
			if (game.devices.some(d => d.id === device)) this.#show(peer, device)
			else {
				// Its place went to another phone.
				this.#who.delete(peer)
				this.#send(peer, { is: 'refuse', why: 'forgotten' })
			}
		}
		this.changed()
		return true
	}
	#show(peer: string, device: string): void {
		const all = view(this.game, device), old = this.#has.get(peer), now = new Map<string, number>()
		const characters = all.characters.map(({ sheet, ...rest }) => {
			if (!sheet) return rest
			now.set(rest.id, rest.sheetRev)
			return old?.get(rest.id) === rest.sheetRev ? { ...rest, known: true } : { ...rest, sheet }
		})
		this.#has.set(peer, now)
		this.#send(peer, { is: 'view', view: { ...all, characters } })
	}
	#welcome(peer: string, device: string): void {
		this.#greetings.delete(peer)
		// The same phone on a new connection: the old one is dead, even if we have not noticed yet.
		for (const [other, id] of this.#who) if (id === device) this.#who.delete(other)
		this.#who.set(peer, device)
		this.#has.delete(peer)
		this.changed()
	}
	async #take(peer: string, raw: Record<string, unknown>): Promise<void> {
		const refuse = (why: string) => {
			this.#greetings.delete(peer)
			this.#send(peer, { is: 'refuse', why })
		}
		const greeting = this.#greetings.get(peer), known = (id: string) => this.game.devices.find(d => d.id === id && id !== this.game.host)
		const enter = async (secret: string, nick: string): Promise<void> => {
			if (!greeting || this.#greetings.get(peer) !== greeting) return
			const answer = admit(this.game, { id: greeting.device, secret, nick }, this.game.devices.some(d => !this.online(d.id)))
			if ('refused' in answer) return refuse(answer.refused)
			if (answer.game !== this.game && !(await this.#keep(answer.game))) return refuse('not-saved')
			if (this.#greetings.get(peer) !== greeting) return
			this.#welcome(peer, greeting.device)
			this.#show(peer, greeting.device)
		}
		if (raw.is === 'hello') {
			if (raw.v !== PROTOCOL) return refuse('version')
			if (raw.game !== this.game.id) return refuse('game')
			const device = text(raw.device, 64), theirs = text(raw.nonce, 64)
			if (!device || !theirs || device === this.game.host) return refuse('identity')
			const now: Greeting = { device, theirs, ours: nonce() }
			this.#greetings.set(peer, now)
			const secret = known(device)?.secret
			if (secret === undefined) return this.#send(peer, { is: 'enroll' })
			const mine = await proof(secret, 'host', this.game.id, device, [theirs, now.ours, this.transport!.code(peer)])
			if (this.#greetings.get(peer) === now) this.#send(peer, { is: 'challenge', nonce: now.ours, proof: mine })
			return
		}
		if (raw.is === 'join' && greeting) {
			const secret = text(raw.secret, 128), nick = text(raw.nick, 40)
			// The table does not stand still while the GM looks at the code.
			void this.confirm(nick, this.transport!.code(peer)).then(yes => this.#inLine(async () => {
				// The phone may have hung up and called again meanwhile: that is a new question.
				if (this.#greetings.get(peer) !== greeting) return
				return yes ? enter(secret, nick) : refuse('declined')
			}))
			return
		}
		if (raw.is === 'prove' && greeting) {
			const secret = known(greeting.device)?.secret
			const right = secret !== undefined && raw.proof === (await proof(secret, 'phone', this.game.id, greeting.device, [greeting.theirs, greeting.ours, this.transport!.code(peer)]))
			if (this.#greetings.get(peer) !== greeting) return
			if (!right) return refuse('identity')
			this.#welcome(peer, greeting.device)
			return this.#show(peer, greeting.device)
		}
		const device = this.#who.get(peer)
		if (raw.is === 'command' && device) {
			const id = text(raw.id, 64), command = readCommand(raw.command)
			const why = !id || !command ? 'bad-command' : await this.#run(device, id, command)
			this.#send(peer, { is: 'result', id, rev: this.game.rev, ...(why ? { why } : {}) })
		}
	}
	#send(peer: string, message: unknown): void { for (const part of this.#frames.split(message)) this.transport!.send(peer, part) }
}
