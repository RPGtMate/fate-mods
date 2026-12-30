import { applied, int, isRaw, readDoc, readOps, text, touchesModules, type Doc, type Op } from './doc'
import { changeRoll, newRoll, type ChangeAsk, type Roll } from './roll'
import { clearStress, conceptOf, rankOf, refill, stuntsOf, tokensOf, useStunt } from './sheet'

export type Side = 'ally' | 'neutral' | 'enemy'
export type Channel = 'ic' | 'ooc'
/** `secret` proves on return that this is the same phone. It never leaves the host. */
export type Device = { id: string; nick: string; secret: string; coGm: boolean }
/** `sheetRev`: the game's number when the sheet last changed. `owner`: whose character it is for good. `controller`: who plays it now. The host controls NPCs. */
export type Character = { id: string; owner: string; controller: string; pc: boolean; hidden: boolean; side: Side; count: number; acted: boolean; out: boolean; note: string; sheet: Doc; sheetRev: number }
/** `to`: only this phone (and the host) sees the line. `gmOnly`: a hidden roll, seen by the roller and the GMs. */
export type Line = { id: string; at: number; by: string; name: string; channel: Channel; text: string; to?: string; gmOnly?: boolean; roll?: Roll }
export type Aspect = { id: string; text: string; invokes: number }
export type Game = {
	/** `preset`: what new NPCs are made of. */
	id: string; name: string; preset: string; host: string; rev: number; round: number; session: number; gmPoints: number
	aspects: Aspect[]; devices: Device[]; characters: Character[]; log: Line[]
	/** The last command ids of each phone, so one that is sent twice is done once. */
	done: Record<string, string[]>
}
export type CharacterEdit = Partial<Pick<Character, 'pc' | 'hidden' | 'side' | 'count' | 'acted' | 'out' | 'note'>>

export type Command =
	| { do: 'edit'; id: string; ops: Op[] }
	| { do: 'nick'; nick: string }
	| { do: 'say'; channel: Channel; text: string; as?: string; to?: string }
	| { do: 'edit-line'; line: string; text: string }
	| { do: 'delete-line'; line: string }
	| { do: 'roll'; as?: string; skill?: string; label?: string; mod: number; gmOnly: boolean }
	| ({ do: 'change-roll'; line: string } & ChangeAsk)
	/** The GM's phone only: other rules for the next NPCs. */
	| { do: 'preset'; preset: string }
	/** `over`: the `sheetRev` it was compared with; if the sheet has changed since, it is not replaced. */
	| { do: 'bring'; id: string; sheet: Doc; over?: number }
	| { do: 'add-npc'; sheet: Doc }
	| { do: 'character'; id: string; edit: CharacterEdit }
	| { do: 'assign'; id: string; device: string }
	| { do: 'remove'; id: string }
	| { do: 'new-phone'; from: string; to: string }
	| { do: 'co-gm'; device: string; on: boolean }
	| { do: 'scene'; round?: number; gmPoints?: number }
	| { do: 'aspect'; id?: string; text: string; invokes: number }
	| { do: 'remove-aspect'; id: string }
	| { do: 'next-round' }
	| { do: 'new-scene' }
	| { do: 'new-session' }

export type Refusal = 'not-allowed' | 'not-found' | 'choose-character' | 'empty' | 'full' | 'changed' | 'not-saved' | 'bad-command' | 'no-fate' | 'used'
/** Chance, time and ids come from outside, so the engine itself is predictable and can be tested. */
export type World = { now(): number; id(): string; die(): number }
export const realWorld: World = { now: () => Date.now(), id: () => crypto.randomUUID(), die: () => (crypto.getRandomValues(new Uint32Array(1))[0]! % 3) - 1 }

const LOG_MAX = 400, CHARACTERS_MAX = 80, DEVICES_MAX = 16, DONE_MAX = 40

export function newGame(name: string, preset: string, host: { id: string; nick: string }, world: World = realWorld): Game {
	return {
		id: world.id(), name, preset, host: host.id, rev: 1, round: 1, session: 1, gmPoints: 0, aspects: [],
		devices: [{ ...host, secret: '', coGm: false }], characters: [], log: [], done: {}
	}
}
export const isGm = (game: Game, device: string) => device === game.host || game.devices.some(d => d.id === device && d.coGm)

/** A phone joins, or comes back and proves with its secret that it is the same one. `spare`: somebody is away, so one more may come in to take over a lost phone. */
export function admit(game: Game, who: { id: string; secret: string; nick: string }, spare = false): { game: Game } | { refused: 'identity' | 'full' } {
	if (!who.id || !who.secret || who.id === game.host) return { refused: 'identity' }
	const known = game.devices.find(d => d.id === who.id)
	if (known) return known.secret === who.secret ? { game } : { refused: 'identity' }
	if (game.devices.length >= DEVICES_MAX + (spare ? 1 : 0)) return { refused: 'full' }
	return { game: { ...game, rev: game.rev + 1, devices: [...game.devices, { id: who.id, secret: who.secret, nick: who.nick.trim().slice(0, 40) || '?', coGm: false }] } }
}

class No extends Error {
	constructor(readonly why: Refusal) { super(why) }
}

/** The only way a game changes. The given game is never touched: the answer is a new one, or the reason why not. */
export function apply(game: Game, by: string, commandId: string, command: Command, world: World = realWorld): { game: Game } | { refused: Refusal } {
	if (game.done[by]?.includes(commandId)) return { game }
	const next = structuredClone(game)
	try {
		run(next, by, command, world)
	} catch (error) {
		if (error instanceof No) return { refused: error.why }
		throw error
	}
	next.rev++
	next.done[by] = [...(next.done[by] ?? []), commandId].slice(-DONE_MAX)
	return { game: next }
}

function run(game: Game, by: string, c: Command, world: World): void {
	const me = game.devices.find(d => d.id === by)
	if (!me) throw new No('not-allowed')
	const gm = isGm(game, by), host = by === game.host
	const need = (ok: boolean) => { if (!ok) throw new No('not-allowed') }
	const character = (id: string) => game.characters.find(x => x.id === id) ?? fail('not-found')
	const line = (id: string) => game.log.find(x => x.id === id) ?? fail('not-found')
	/** The speaker: a character this phone plays, or nobody, which means "GM" and is for GMs only. */
	const speaker = (as: string | undefined) => {
		if (as === undefined) {
			if (!gm) throw new No('choose-character')
			return undefined
		}
		const one = character(as)
		need(one.controller === by || (gm && one.controller === game.host))
		return one
	}
	const add = (entry: Omit<Line, 'id' | 'at' | 'by'>) => {
		game.log.push({ id: world.id(), at: world.now(), by, ...entry })
		game.log = game.log.slice(-LOG_MAX)
	}
	const wrote = (one: Character) => { one.sheetRev = game.rev + 1 }
	const called = (as: Character | undefined) => `${me.nick}(${as ? as.sheet.name.trim() || '?' : 'GM'})`

	switch (c.do) {
		case 'nick':
			me.nick = c.nick.trim() || fail('empty')
			break
		case 'say': {
			const body = c.text.trim() || fail('empty')
			if (c.to !== undefined && !game.devices.some(d => d.id === c.to)) throw new No('not-found')
			add({ channel: c.channel, text: body, to: c.to, name: c.channel === 'ooc' ? me.nick : called(speaker(c.as)) })
			break
		}
		case 'edit-line': {
			const old = line(c.line)
			need(old.by === by && !old.roll && game.log.findLast(x => x.by === by && x.channel === old.channel && !x.roll) === old)
			old.text = c.text.trim() || fail('empty')
			break
		}
		case 'delete-line': {
			const old = line(c.line)
			// A co-GM does not see others' whispers, so must not be able to touch them either.
			need(host || (gm && sees(game, by, old)))
			game.log = game.log.filter(x => x !== old)
			break
		}
		case 'roll': {
			const who = speaker(c.as)
			const rank = who && c.skill ? rankOf(who.sheet, c.skill) : 0
			add({ channel: 'ic', text: '', name: called(who), gmOnly: c.gmOnly || undefined, roll: newRoll(() => world.die(), who && c.skill ? (c.label ?? '') : '', rank, c.mod, who?.id) })
			break
		}
		case 'change-roll': {
			const old = line(c.line), { roll } = old
			if (!roll) throw new No('not-found')
			need(canChange(game.log, by, old))
			const who = speaker(roll.who)
			// The GM and the GM's characters pay from the GM's points, the others from their own.
			const own = who?.pc ? who.sheet : undefined
			const purse = { fate: own ? tokensOf(own) : game.gmPoints, stunts: who ? stuntsOf(who.sheet) : [], aspects: game.aspects }
			const why = changeRoll(roll, c, purse, () => world.die())
			if (why) throw new No(why)
			if (own) own.tokens = purse.fate
			else game.gmPoints = purse.fate
			if (who && c.by === 'stunt') useStunt(who.sheet, c.what)
			if (who && (own || c.by === 'stunt')) wrote(who)
			break
		}
		case 'preset':
			need(host)
			game.preset = c.preset
			break
		case 'bring': {
			const old = game.characters.find(x => x.id === c.id)
			if (old) {
				need(old.owner === by)
				if (c.over !== undefined && c.over !== old.sheetRev) throw new No('changed')
				old.sheet = c.sheet
				wrote(old)
				break
			}
			if (game.characters.length >= CHARACTERS_MAX) throw new No('full')
			game.characters.push(blank(c.id, by, by, !host, c.sheet, game.rev + 1))
			break
		}
		case 'add-npc':
			need(gm)
			if (game.characters.length >= CHARACTERS_MAX) throw new No('full')
			game.characters.push({ ...blank(world.id(), game.host, game.host, false, c.sheet.name.trim() ? c.sheet : fail('empty'), game.rev + 1), hidden: true, side: 'enemy' })
			break
		case 'edit': {
			const one = character(c.id)
			need(one.controller === by || one.owner === by || gm)
			if (touchesModules(c.ops)) need(one.owner === by || (gm && one.owner === game.host))
			one.sheet = readDoc(applied(c.ops, one.sheet) ?? fail('changed')) ?? fail('full')
			wrote(one)
			break
		}
		case 'character':
			need(gm)
			Object.assign(character(c.id), c.edit)
			break
		case 'assign': {
			need(host)
			const one = character(c.id)
			// Somebody's own character is theirs; only the GM's characters are given and taken back.
			need(one.owner === game.host)
			if (!game.devices.some(d => d.id === c.device)) throw new No('not-found')
			one.controller = c.device
			one.pc = c.device !== game.host
			if (one.pc) Object.assign(one, { hidden: false, side: 'ally' })
			break
		}
		case 'remove': {
			const one = character(c.id)
			need(host || one.owner === by || (gm && one.controller === game.host))
			game.characters = game.characters.filter(x => x !== one)
			break
		}
		case 'new-phone': {
			// A player's phone was lost or the app reinstalled: the GM hands everything to the new one.
			need(host && c.from !== game.host && c.to !== game.host && c.from !== c.to)
			if (![c.from, c.to].every(id => game.devices.some(d => d.id === id))) throw new No('not-found')
			for (const one of game.characters) {
				if (one.owner === c.from) one.owner = c.to
				if (one.controller === c.from) one.controller = c.to
			}
			game.devices = game.devices.filter(d => d.id !== c.from)
			delete game.done[c.from]
			break
		}
		case 'co-gm':
			need(host && c.device !== game.host)
			;(game.devices.find(d => d.id === c.device) ?? fail('not-found')).coGm = c.on
			break
		case 'scene':
			need(gm)
			if (c.round !== undefined) game.round = c.round
			if (c.gmPoints !== undefined) game.gmPoints = c.gmPoints
			break
		case 'aspect': {
			need(gm)
			const body = c.text.trim() || fail('empty')
			if (c.id === undefined) {
				if (game.aspects.length >= 40) throw new No('full')
				game.aspects.push({ id: world.id(), text: body, invokes: c.invokes })
			} else Object.assign(game.aspects.find(a => a.id === c.id) ?? fail('not-found'), { text: body, invokes: c.invokes })
			break
		}
		case 'remove-aspect':
			need(gm)
			game.aspects = game.aspects.filter(a => a.id !== c.id)
			break
		case 'next-round':
			need(gm)
			game.round++
			for (const one of game.characters) one.acted = false
			break
		case 'new-scene':
			need(gm)
			game.round = 1
			game.aspects = []
			game.gmPoints = game.characters.filter(x => x.pc).length
			for (const one of game.characters) {
				one.acted = false
				clearStress(one.sheet)
				wrote(one)
			}
			break
		case 'new-session':
			need(gm)
			game.session++
			for (const one of game.characters) {
				refill(one.sheet)
				wrote(one)
			}
	}
}
function fail(why: Refusal): never { throw new No(why) }
const blank = (id: string, owner: string, controller: string, pc: boolean, sheet: Doc, sheetRev: number): Character => ({ id, owner, controller, pc, hidden: false, side: 'ally', count: 1, acted: false, out: false, note: '', sheet, sheetRev })

/** Only the last roll of a character, and only by the phone that rolled it. */
export const canChange = (log: Line[], by: string, line: Line) => !!line.roll && line.by === by && log.findLast(x => x.by === by && x.roll && x.roll.who === line.roll!.who)?.id === line.id

/** Who may see a line. The host relays everything, so the host sees everything. */
export function sees(game: Game, device: string, line: Line): boolean {
	if (device === game.host || line.by === device) return true
	if (line.gmOnly) return isGm(game, device)
	return line.to === undefined || line.to === device
}

/** `sheet` is there only for those who play the character and for GMs. */
export type SeenCharacter = Omit<Character, 'sheet' | 'note'> & { name: string; concept: string; note?: string; sheet?: Doc }
export type View = Pick<Game, 'id' | 'name' | 'preset' | 'host' | 'rev' | 'round' | 'session' | 'aspects' | 'log'> & {
	me: string; gm: boolean; gmPoints?: number; devices: Omit<Device, 'secret'>[]; characters: SeenCharacter[]
}

/** What one phone gets. Anything it may not know is left out here, not hidden on its screen. */
export function view(game: Game, device: string, lines = 100): View {
	const gm = isGm(game, device)
	return {
		id: game.id, name: game.name, preset: game.preset, host: game.host, rev: game.rev, round: game.round, session: game.session, aspects: game.aspects,
		me: device, gm, ...(gm ? { gmPoints: game.gmPoints } : {}),
		devices: game.devices.map(({ id, nick, coGm }) => ({ id, nick, coGm })),
		characters: game.characters.filter(x => gm || !x.hidden || x.controller === device || x.owner === device).map(({ sheet, note, ...rest }) => ({
			...rest, name: sheet.name.trim() || '?', concept: rest.pc || gm ? conceptOf(sheet) : '',
			...(gm ? { note } : {}), ...(gm || rest.controller === device || rest.owner === device ? { sheet } : {})
		})),
		log: (['ic', 'ooc'] as const).flatMap(channel => game.log.filter(x => x.channel === channel && sees(game, device, x)).slice(-lines)).sort((a, b) => game.log.indexOf(a) - game.log.indexOf(b))
	}
}

/** A command that came from another phone: rebuilt field by field, or refused. */
export function readCommand(raw: unknown): Command | undefined {
	if (!isRaw(raw)) return undefined
	const id = (value: unknown) => text(value, 64), maybe = (value: unknown) => (typeof value === 'string' ? id(value) : undefined)
	const channel: Channel = raw.channel === 'ooc' ? 'ooc' : 'ic'
	switch (raw.do) {
		case 'nick': return { do: 'nick', nick: text(raw.nick, 40) }
		case 'say': return { do: 'say', channel, text: text(raw.text, 500), as: maybe(raw.as), to: maybe(raw.to) }
		case 'edit-line': return { do: 'edit-line', line: id(raw.line), text: text(raw.text, 500) }
		case 'delete-line': return { do: 'delete-line', line: id(raw.line) }
		case 'roll': return { do: 'roll', as: maybe(raw.as), skill: typeof raw.skill === 'string' ? text(raw.skill, 200) : undefined, label: typeof raw.label === 'string' ? text(raw.label, 120) : undefined, mod: int(raw.mod, -20, 20), gmOnly: raw.gmOnly === true }
		case 'change-roll': return raw.by === 'fate' || raw.by === 'invoke' || raw.by === 'stunt' ? { do: 'change-roll', line: id(raw.line), reroll: raw.reroll === true, by: raw.by, what: text(raw.what, 300) } : undefined
		case 'bring': case 'add-npc': {
			const sheet = readDoc(raw.sheet)
			if (!sheet) return undefined
			if (raw.do === 'add-npc') return { do: 'add-npc', sheet }
			return id(raw.id) ? { do: 'bring', id: id(raw.id), sheet, ...(typeof raw.over === 'number' ? { over: raw.over } : {}) } : undefined
		}
		case 'edit': {
			const ops = readOps(raw.ops)
			return ops && { do: 'edit', id: id(raw.id), ops }
		}
		case 'character': {
			const from = isRaw(raw.edit) ? raw.edit : {}, edit: CharacterEdit = {}
			for (const key of ['pc', 'hidden', 'acted', 'out'] as const) if (typeof from[key] === 'boolean') edit[key] = from[key]
			if (from.side === 'ally' || from.side === 'neutral' || from.side === 'enemy') edit.side = from.side
			if (typeof from.count === 'number') edit.count = int(from.count, 1, 99)
			if (typeof from.note === 'string') edit.note = text(from.note, 4000)
			return { do: 'character', id: id(raw.id), edit }
		}
		case 'assign': return { do: 'assign', id: id(raw.id), device: id(raw.device) }
		case 'remove': return { do: 'remove', id: id(raw.id) }
		case 'new-phone': return { do: 'new-phone', from: id(raw.from), to: id(raw.to) }
		case 'co-gm': return { do: 'co-gm', device: id(raw.device), on: raw.on === true }
		case 'scene': return { do: 'scene', ...(raw.round === undefined ? {} : { round: int(raw.round, 1, 999) }), ...(raw.gmPoints === undefined ? {} : { gmPoints: int(raw.gmPoints, 0, 99) }) }
		case 'aspect': return { do: 'aspect', id: maybe(raw.id), text: text(raw.text, 300), invokes: int(raw.invokes, 0, 99) }
		case 'remove-aspect': return { do: 'remove-aspect', id: id(raw.id) }
		case 'next-round': case 'new-scene': case 'new-session': return { do: raw.do }
		default: return undefined
	}
}
