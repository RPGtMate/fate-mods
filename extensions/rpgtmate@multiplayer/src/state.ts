import { computed, ref, shallowRef, type Component } from 'vue'
import type { Character, FateExtensionHost } from '@fate-app/mod-types'
import { newGame, realWorld, type Command, type Game, type Refusal, type View } from './core/game'
import type { Doc } from './core/doc'
import { modernize } from './core/modernize'
import { setRanks } from './core/sheet'
import type { Status, Refused, Unsent } from './net/client'
import { Client, type Key as GameKey } from './net/client'
import { Host } from './net/host'
import { usePhones } from './net/plugin'
import { Nearby, type Found, type Home, type Medium } from './net/nearby'
import { Own, type Links, type Shelf } from './own'
import { presetName, presets, skillsOf, withRules } from './rules'
import { funnyName, label, t, why } from './text'

/** A game of somebody else in which this phone sits. After Exit it stays only for its key, so that coming back works. */
export type Seat = { id: string; name: string; medium: Medium; address?: string; key: GameKey; unsent: Unsent[]; left: boolean }

// Big things are replaced, never changed in place, and stay plain objects: the database cannot store Vue's wrappers.
export const games = shallowRef<Game[]>([])
export const seats = shallowRef<Seat[]>([])
/** The app's own list of characters, only what a choice needs. */
export const characters = shallowRef<{ id: number; name: string }[]>([])
export const nick = ref('')
export const page = ref<'home' | 'join' | 'table'>('home')
export const toast = ref('')
/** The page of this mod is on the screen. */
export const shown = ref(false)

export let app: FateExtensionHost
let device = ''
let links: Links = {}
let line: Promise<unknown> = Promise.resolve()
/** Writes go one after another, in the order they were asked for. */
function write(entries: Record<string, unknown>): Promise<void> {
	const mine = line.then(() => app.store.set(entries))
	line = mine.catch(() => undefined)
	return mine
}

export async function setup(host: FateExtensionHost): Promise<void> {
	app = host
	usePhones(host)
	host.provide(api)
	const get = <T>(key: string) => host.store.get<T>(key)
	device = (await get<string>('device')) ?? crypto.randomUUID()
	await write({ device })
	nick.value = (await get<string>('nick')) ?? ''
	seats.value = (await get<Seat[]>('seats')) ?? []
	links = (await get<Links>('links')) ?? {}
	for (const { agreed } of Object.values(links)) Object.values(agreed).forEach(modernize)
	games.value = (await Promise.all(((await get<string[]>('games')) ?? []).map(id => get<Game>(`game:${id}`)))).filter(game => game !== undefined)
	for (const { sheet } of games.value.flatMap(game => game.characters)) modernize(sheet)
	characters.value = (await host.characters.list()).map(({ id, name }) => ({ id, name }))
	host.characters.onChange((id, character) => {
		const others = characters.value.filter(one => one.id !== id)
		characters.value = character ? [...others, { id, name: character.name }].sort((a, b) => a.id - b.id) : others
		if (character) void own?.sync(id)
	})
}

/** From other mods: shown to the GM on the page of the scene. */
export const panels = shallowRef<Component[]>([])
/** What other mods get with `host.use('rpgtmate@multiplayer')`. */
const api = {
	/** The lines of the open game that this phone may see. `secret`: a whisper or a hidden roll. */
	lines: () => (view.value?.log ?? []).map(l => ({ channel: l.channel, name: l.name, text: l.roll ? `${l.roll.label ? label(l.roll.label) : ''} ${l.roll.total > 0 ? '+' : ''}${l.roll.total}`.trim() : l.text, secret: !!l.to || !!l.gmOnly })),
	/** Says it in the game as the GM. */
	async say(text: string): Promise<void> {
		// One line takes 500 characters; longer texts are cut between words.
		for (const part of text.trim().match(/[\s\S]{1,480}(?=\s|$)|[\s\S]{1,480}/g) ?? []) if (part.trim() && !(await act({ do: 'say', channel: 'ic', text: part.trim() }))) return
	},
	/** What can be rolled on an NPC of this game. */
	skills: async () => (await skillsOf(app, await withRules(app, view.value!.preset, { name: '' }))).map(({ id, label: name }) => ({ id, name: label(name) })),
	/** A hidden NPC by the rules of the game. */
	async addNpc({ name, concept, trouble, note, ranks }: { name: string; concept: string; trouble: string; note: string; ranks: Record<string, number> }): Promise<void> {
		const sheet = await withRules(app, view.value!.preset, { name })
		sheet.aspects = [{ name: concept, description: '', type: 'high-concept' }, { name: trouble, description: '', type: 'trouble' }].filter(one => one.name)
		setRanks(sheet, ranks)
		const before = new Set(view.value!.characters.map(c => c.id))
		if (!(await act({ do: 'add-npc', sheet }))) throw new Error(t('refused_not-allowed'))
		const added = view.value?.characters.find(c => !before.has(c.id) && c.name === name)
		if (added && note) await act({ do: 'character', id: added.id, edit: { note } })
	},
	addPanel: (panel: Component) => void (panels.value = [...panels.value, panel])
}

let toastTimer: ReturnType<typeof setTimeout> | undefined
export function say(text: string): void {
	toast.value = text
	clearTimeout(toastTimer)
	toastTimer = setTimeout(() => (toast.value = ''), 4000)
}
const kept = (work: Promise<unknown>) => void work.catch(() => say(why('refused', 'not-saved')))
export function setNick(value: string): void { nick.value = value; kept(write({ nick: value })) }

/* ---- questions ---- */
export type Field = { label: string; value: string; hint?: string; dice?: () => string; options?: { value: string; label: string }[] }
export type Question = { title: string; text?: string; fields: Field[]; buttons: { id: string; label: string; danger?: boolean }[]; done(button: string, values: string[]): void }
export const questions = shallowRef<Question[]>([])
export function ask(title: string, buttons: Question['buttons'], fields: Field[] = [], text?: string): Promise<{ button: string; values: string[] }> {
	return new Promise(resolve => {
		const one: Question = { title, text, fields, buttons, done: (button, values) => { questions.value = questions.value.filter(q => q !== one); resolve({ button, values }) } }
		questions.value = [...questions.value, one]
	})
}
export const confirm = async (title: string, text: string, label: string) => (await ask(title, [{ id: '', label: t('cancel') }, { id: 'yes', label, danger: true }], [], text)).button === 'yes'
export async function prompt(title: string, fields: Field[], label = t('save')): Promise<string[] | undefined> {
	const { button, values } = await ask(title, [{ id: '', label: t('cancel') }, { id: 'yes', label }], fields)
	return button ? values : undefined
}
export const nickField = (): Field => ({ label: t('nick'), hint: t('nickHint'), value: nick.value || funnyName(), dice: funnyName })
export const rulesField = (value = 'core', hint?: string): Field => ({ label: t('rules'), value, hint, options: presets(app).map(id => ({ value: id, label: presetName(id) })) })

/** A new character in the app's own list, by one of the rule sets. */
export async function addCharacter(name: string, rules: string): Promise<number> {
	const { id } = await app.characters.add({ ...(await withRules(app, rules, { name })), avatar: '' } as unknown as Omit<Character, 'id'>)
	say(`✓ ${name}`)
	return id
}

/* ---- the open table ---- */
export const view = shallowRef<View>()
export const status = ref<Status>('joined')
export const code = ref('')
export const found = shallowRef<Found[]>([])
export const online = ref<string[]>([])
/** What the GM's phone is open for. */
export const media = ref<Partial<Record<Medium, string>>>({})
/** Why a medium could not be turned on. Stays on the screen until it works. */
export const mediaErrors = ref<Partial<Record<Medium, string>>>({})
export const hosting = ref(false)
export const refused = ref<Refused>()
let host: Host | undefined, client: Client | undefined, air: Nearby | undefined, own: Own | undefined
/** The table before this one, still writing down what it had got. */
let closing: Promise<unknown> = Promise.resolve()
export const unsent = () => client?.unsent.length ?? 0

export async function send(command: Command): Promise<Refusal | 'left' | undefined> { return host ? host.act(command) : client ? client.act(command) : 'left' }
export async function act(command: Command): Promise<boolean> {
	const answer = await send(command)
	if (answer && answer !== 'left') say(why('refused', answer))
	return !answer
}

/** Own characters that are not at this table yet. */
export const free = computed(() => {
	const here = new Set((view.value?.characters ?? []).filter(c => c.owner === view.value!.me).map(c => links[c.id]?.id))
	return characters.value.filter(one => !here.has(one.id))
})
const shelf = (): Shelf => ({
	get: id => app.characters.get(id),
	add: async doc => (await app.characters.add({ ...doc, avatar: '' } as unknown as Omit<Character, 'id'>)).id,
	change: (id, edit) => app.characters.change(id, edit)
})
const withOwn = () => new Own(shelf(), links, () => write({ links }), { view: () => view.value, act: send }, async uuid => {
	const name = view.value?.characters.find(c => c.id === uuid)?.name ?? ''
	return (await ask(t('askBoth', name), [{ id: 'game', label: t('keepGame') }, { id: 'mine', label: t('keepMine') }])).button === 'mine' ? 'mine' : 'game'
}, closing)
/** Its name at the table, once it is there. */
export async function bring(id: number): Promise<string | undefined> {
	const answer = await own?.bring(id)
	if (answer && answer !== 'left') say(why('refused', answer))
	return answer ? undefined : Object.keys(links).find(uuid => links[uuid]!.id === id)
}

function look(next: View): void {
	const news = next.log.at(-1)
	if (!shown.value && view.value && news && news.by !== next.me && news.id !== view.value.log.at(-1)?.id) app.badge('game', true)
	view.value = next
	void own?.sync()
}

const nearby = (home?: Home) => new Nearby({
	found: all => (found.value = all),
	failed: () => {
		if (page.value !== 'join') return
		say(why('link', 'failed'))
		code.value = ''
	},
	state: (medium, on, error, address) => {
		const { [medium]: _, ...rest } = media.value
		media.value = on ? { ...rest, [medium]: address ?? '' } : rest
		mediaErrors.value = { ...mediaErrors.value, [medium]: error ? why('link', error) : '' }
	}
}, home)

const keepGame = (game: Game) => write({ [`game:${game.id}`]: game, games: [...new Set([...games.value.map(g => g.id), game.id])] })
export async function createGame(name: string, preset: string): Promise<void> {
	const game = newGame(name, preset, { id: device, nick: nick.value })
	await keepGame(game)
	games.value = [...games.value, game]
	openGame(game.id)
}
export function openGame(id: string): void {
	const game = games.value.find(g => g.id === id)
	if (!game) return
	air = nearby()
	own = withOwn()
	const show = () => {
		if (!host || host.game.id !== id) return
		online.value = host.game.devices.filter(d => host!.online(d.id)).map(d => d.id)
		look(host.view)
	}
	host = new Host(game, async next => {
		await keepGame(next)
		games.value = games.value.map(g => (g.id === id ? next : g))
	}, air, async (who, digits) => (await ask(t('letIn', who, digits), [{ id: '', label: t('no') }, { id: 'yes', label: t('yes') }])).button === 'yes', realWorld, show)
	hosting.value = true
	status.value = 'joined'
	show()
	page.value = 'table'
	if (game.devices.find(d => d.id === device)?.nick !== nick.value && nick.value) void act({ do: 'nick', nick: nick.value })
}
export function removeGame(id: string): void {
	games.value = games.value.filter(g => g.id !== id)
	for (const one of Object.values(links)) delete one.agreed[id]
	kept(write({ [`game:${id}`]: undefined, games: games.value.map(g => g.id), links }))
}
export function openFor(medium: Medium, on: boolean): void {
	if (host) void (on ? air?.open(medium, host.game.name.slice(0, 40), true) : air?.shut(medium))?.catch(() => say(why('link', 'failed')))
}

/** Looks for games. The first phone that is connected and lets us in opens the table. */
export const searching = ref<Medium>('wifi')
export function search(medium: Medium): void {
	searching.value = medium
	void leaveTable('join').then(() => {
		// Meanwhile the person may have gone back or chosen the other one.
		if (page.value !== 'join' || searching.value !== medium || air) return
		air = nearby()
		void air.open(medium, nick.value, false).catch(() => say(why('link', 'failed')))
	})
}
export function connect(medium: Medium, id: string, name: string): void {
	if (!air) return
	air.home = { medium, name, ...(found.value.some(f => f.id === id) ? {} : { address: id }) }
	status.value = 'waiting'
	refused.value = undefined
	code.value = t('connecting')
	if (!client) sit(medium)
	client!.turnTo(`${medium}:${id}`)
	air.connect(medium, id)
}
/** Back into a game where this phone already sits. */
export function openSeat(id: string): void {
	const seat = seats.value.find(s => s.id === id)
	if (!seat) return
	air = nearby({ medium: seat.medium, name: seat.name, address: seat.address })
	view.value = undefined
	page.value = 'table'
	sit(seat.medium, seat)
	client!.retry()
}
const setSeat = (seat: Seat) => {
	seats.value = [...seats.value.filter(s => s.id !== seat.id), seat]
	return write({ seats: seats.value })
}
function sit(medium: Medium, seat?: Seat): void {
	hosting.value = false
	own = withOwn()
	const known = (id: string) => seats.value.find(s => s.id === id)
	client = new Client(air!, {
		device, nick: nick.value,
		key: async id => {
			const old = known(id)
			if (old) return old.key
			const fresh: Seat = { id, name: air?.home?.name ?? '', medium, address: air?.home?.address, key: { secret: crypto.randomUUID() + crypto.randomUUID(), used: false }, unsent: [], left: true }
			await setSeat(fresh)
			return fresh.key
		},
		onKeyUsed: id => kept(setSeat({ ...known(id)!, medium, address: air?.home?.address ?? known(id)!.address, left: false, key: { ...known(id)!.key, used: true } })),
		// After the app was killed only sheet changes of lent characters are sent again: an old joke or roll would come out of nowhere, and own characters are compared anyway.
		onUnsent: all => {
			const old = known(client?.view?.id ?? seat?.id ?? '')
			if (!old || old.left) return
			const next = all.filter(({ command: c }) => c.do === 'edit' && !links[c.id])
			if (next.length || old.unsent.length) kept(setSeat({ ...old, unsent: next }))
		},
		onCode: digits => (code.value = t('codeWait', digits)),
		onView: next => {
			const old = known(next.id)
			if (old && old.name !== next.name) kept(setSeat({ ...old, name: next.name }))
			look(next)
			if (page.value === 'join') page.value = 'table'
		},
		onStatus: (next, reason) => {
			status.value = next
			refused.value = reason
			if (next === 'joined') code.value = ''
			if (reason) {
				say(why('refused', reason))
				code.value = ''
			}
		}
	}, seat?.id, seat?.unsent)
}
export const reconnect = () => client?.retry()
export const stopRetrying = () => client?.cancel()
/** The game forgot this phone: a new key, and in as somebody new. */
export async function joinAsNew(): Promise<void> {
	const seat = seats.value.find(s => s.id === view.value?.id) ?? seats.value.find(s => s.name === air?.home?.name && s.key.used)
	if (!seat) return
	await setSeat({ ...seat, key: { secret: crypto.randomUUID() + crypto.randomUUID(), used: false } })
	await leaveTable()
	openSeat(seat.id)
}
/** Closes the table; the seat or the game stays on the phone. */
export async function leaveTable(next: 'home' | 'join' = 'home'): Promise<void> {
	const old = air
	closing = own?.close() ?? closing
	client?.close()
	host = client = air = own = undefined
	view.value = undefined
	found.value = []
	media.value = {}
	mediaErrors.value = {}
	code.value = ''
	refused.value = undefined
	hosting.value = false
	page.value = next
	await old?.close()
}
/** The characters of the GM were only in the view, so they are gone with it. Own ones stay in the app, with every edit. */
export async function exitGame(): Promise<void> {
	const seat = seats.value.find(s => s.id === client?.view?.id) ?? seats.value.find(s => s.name === air?.home?.name && !s.left)
	client?.exit()
	if (seat) kept(setSeat({ ...seat, left: true, unsent: [] }))
	await leaveTable()
}

/** The latest sheet of a character at the table. */
export const sheetOf = (id: string): Doc | undefined => view.value?.characters.find(c => c.id === id)?.sheet
