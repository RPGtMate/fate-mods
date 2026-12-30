import type { Command, Refusal, View } from './core/game'
import { docOf, diff, meet, patch, print, type Doc } from './core/doc'

/** The characters that the app keeps, as far as they are needed here. */
export type Shelf = {
	get(id: number): Promise<object | undefined>
	add(doc: Doc): Promise<number>
	change(id: number, edit: (character: object) => void): Promise<unknown>
}
/** An own character under its name for all phones. `id`: its number in the app. `agreed`: per game, the sheet as the app and that game last had it in common. */
export type Link = { id: number; agreed: Record<string, Doc> }
export type Links = Record<string, Link>
export type Table = { view(): View | undefined; act(command: Command): Promise<Refusal | 'left' | undefined> }

const ROUNDS = 6

/**
 * Keeps the own characters of this phone and an open game in step, both ways: the app's sheet stays an ordinary sheet and knows nothing of games.
 * The app's character is written first and the agreement after it, so a phone that dies in between only compares once more.
 */
export class Own {
	#line: Promise<unknown> = Promise.resolve()
	#asked = new Set<string>()
	#closed = false
	/** What the table looked like when it was closed. */
	#last: View | undefined

	/** `ask`: both sides changed the same thing, so the person must choose. */
	constructor(private readonly shelf: Shelf, private readonly links: Links, private readonly keep: () => Promise<void>, private readonly table: Table, private readonly ask: (uuid: string) => Promise<'mine' | 'game'>, after: Promise<unknown> = Promise.resolve()) { this.#line = after.catch(() => undefined) }

	/** Nothing new is taken up, but what has already arrived is still written into the app's list. Done when that is done; the next table waits for it (`after`). */
	close(): Promise<unknown> {
		if (!this.#closed) this.#last = this.table.view()
		this.#closed = true
		return this.#line
	}
	#view(): View | undefined { return this.#closed ? this.#last : this.table.view() }
	#act(command: Command): Promise<Refusal | 'left' | undefined> { return this.#closed ? Promise.resolve('left') : this.table.act(command) }
	/** After every view, and when the app saved the character with this number. */
	sync(id?: number): Promise<void> {
		return this.#inLine(async () => {
			const view = this.#view()
			for (const c of view?.characters ?? []) if (c.owner === view!.me && c.sheet && (id === undefined || this.links[c.id]?.id === id)) await this.#one(c.id)
		})
	}
	async bring(id: number): Promise<Refusal | 'left' | undefined> {
		return this.#inLine(async () => {
			const character = await this.shelf.get(id), view = this.#view()
			if (!character || !view) return undefined
			const uuid = Object.keys(this.links).find(key => this.links[key]!.id === id) ?? crypto.randomUUID()
			this.links[uuid] ??= { id, agreed: {} }
			await this.keep()
			return this.#give(uuid, view.id, docOf(character))
		})
	}

	#inLine<T>(work: () => Promise<T>): Promise<T | undefined> {
		if (this.#closed) return Promise.resolve(undefined)
		const mine = this.#line.then(work)
		this.#line = mine.catch(e => console.error('[table] an own character was not kept in step', e))
		return mine
	}
	async #agree(uuid: string, game: string, sheet: Doc): Promise<void> {
		this.links[uuid]!.agreed[game] = sheet
		await this.keep()
	}
	/** The app's version in place of the game's. */
	async #give(uuid: string, game: string, sheet: Doc, over?: number): Promise<Refusal | 'left' | undefined> {
		const why = await this.#act({ do: 'bring', id: uuid, sheet, over })
		if (!why) await this.#agree(uuid, game, sheet)
		return why
	}
	async #one(uuid: string): Promise<void> {
		for (let round = 0; round < ROUNDS; round++) {
			const view = this.#view(), there = view?.characters.find(c => c.id === uuid && c.owner === view.me)?.sheet
			if (!view || !there) return
			const link = this.links[uuid]
			if (!link) {
				// On the GM's phone every NPC is its own: only what came from the app's list goes back there.
				if (view.me === view.host) return
				this.links[uuid] = { id: await this.shelf.add(there), agreed: { [view.id]: there } }
				return this.keep()
			}
			const character = await this.shelf.get(link.id)
			// Deleted here, still at the table: it stays there and does not come back into the list by itself.
			if (!character) return
			const here = docOf(character), base = link.agreed[view.id]
			if (print(here) === print(there)) {
				if (!base || print(base) !== print(there)) await this.#agree(uuid, view.id, there)
				return
			}
			const met = base && meet(base, here, there)
			if (!met) {
				if (this.#closed || this.#asked.has(uuid)) return
				this.#asked.add(uuid)
				// The answer may take minutes; meanwhile the others go on.
				void this.ask(uuid).then(side => {
					this.#asked.delete(uuid)
					return this.#inLine(() => this.#choose(uuid, side, here, there))
				})
				return
			}
			if (met.out.length) {
				const why = await this.#act({ do: 'edit', id: uuid, ops: met.out })
				if (why && why !== 'changed') return
				// The game now has all of `here`. What the person did meanwhile, also taking it back, is a change since then.
				if (!why) await this.#agree(uuid, view.id, here)
				continue
			}
			await this.#take(link.id, base, there)
			const now = await this.shelf.get(link.id)
			if (now && print(docOf(now)) === print(there)) return this.#agree(uuid, view.id, there)
		}
	}
	/** What was typed since the comparison is not lost: then nothing is written, and the next round sees it. */
	#take(id: number, base: Doc, there: Doc): Promise<unknown> {
		return this.shelf.change(id, character => {
			const here = docOf(character), met = meet(base, here, there)
			if (met && !met.out.length) patch(character, diff(here, there))
		})
	}
	/** `mine`, `theirs`: what the person chose between. If the side that is given up has changed since, the choice is not valid for it. */
	async #choose(uuid: string, side: 'mine' | 'game', mine: Doc, theirs: Doc): Promise<void> {
		const view = this.#view(), link = this.links[uuid], seen = view?.characters.find(c => c.id === uuid && c.owner === view.me), there = seen?.sheet
		const character = link && (await this.shelf.get(link.id))
		if (!view || !there || !character) return
		if (side === 'mine') {
			if (print(there) === print(theirs) && (await this.#give(uuid, view.id, docOf(character), seen!.sheetRev))) return
		} else {
			let written = false
			await this.shelf.change(link.id, one => {
				if (print(docOf(one)) !== print(mine)) return
				written = patch(one, diff(docOf(one), there))
			})
			if (written) await this.#agree(uuid, view.id, there)
		}
		return this.#one(uuid)
	}
}
