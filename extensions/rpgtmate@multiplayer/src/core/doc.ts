/**
 * A character as it travels between phones: everything the app keeps about it but its number on one phone and its picture.
 * What is inside belongs to the sheet's mods and is not known here, so changes are found by comparing, not by knowing the fields.
 */
export type Doc = { name: string; _modules: Record<string, { version: string; config?: Record<string, unknown> }>; [key: string]: unknown }
/** A key of an object, or a place in a list together with the list's length: after somebody adds or removes an item, the place means nothing. `item`: the id or name of what stood there, because lists are also put in another order. */
export type Step = string | [index: number, length: number, item?: string]
/** One change. `was` must still be true where the change is made. A missing `was` or `now`: there is nothing at that place. */
export type Op = { path: Step[]; was?: unknown; now?: unknown }

type Raw = Record<string, unknown>
export const isRaw = (value: unknown): value is Raw => !!value && typeof value === 'object' && !Array.isArray(value)
export const text = (value: unknown, max: number) => (typeof value === 'string' ? value.slice(0, max) : '')
export const int = (value: unknown, min: number, max: number) => (typeof value === 'number' && Number.isFinite(value) ? Math.max(min, Math.min(max, Math.round(value))) : Math.max(min, 0))

const SIZE_MAX = 200_000, DEPTH_MAX = 12, OPS_MAX = 500
const BAD_KEYS = ['__proto__', 'constructor', 'prototype'], LOCAL_KEYS = ['id', 'avatar']

/** The same text for the same content, whatever order the keys were added in. */
export const print = (value: unknown): string =>
	JSON.stringify(value, (_, one) => (isRaw(one) ? Object.fromEntries(Object.entries(one).sort(([a], [b]) => (a < b ? -1 : 1))) : one)) ?? ''
const same = (a: unknown, b: unknown) => a === b || print(a) === print(b)
const copy = <T>(value: T): T => (value === undefined ? value : (JSON.parse(JSON.stringify(value)) as T))

export function docOf(character: object): Doc {
	const { id: _id, avatar: _avatar, ...rest } = copy(character) as Raw
	return rest as Doc
}

const nameOf = (item: unknown): string | undefined => {
	const name = isRaw(item) ? (item.id ?? item.name) : undefined
	return typeof name === 'string' || typeof name === 'number' ? String(name) : undefined
}
/** A renamed item needs no name here: the change of its name has the old one in `was`. */
function stepTo(was: unknown[], now: unknown[], i: number): Step {
	const item = nameOf(was[i])
	return item !== undefined && item === nameOf(now[i]) ? [i, was.length, item] : [i, was.length]
}

export function diff(was: unknown, now: unknown, path: Step[] = []): Op[] {
	if (same(was, now)) return []
	if (isRaw(was) && isRaw(now)) return [...new Set([...Object.keys(was), ...Object.keys(now)])].flatMap(key => diff(was[key], now[key], [...path, key]))
	if (Array.isArray(was) && Array.isArray(now) && was.length === now.length) return was.flatMap((one, i) => diff(one, now[i], [...path, stepTo(was, now, i)]))
	return [{ path, ...(was === undefined ? {} : { was: copy(was) }), ...(now === undefined ? {} : { now: copy(now) }) }]
}

/** Changes the given object, or nothing at all when one of the changes does not fit. */
export function patch(target: object, ops: Op[]): boolean {
	const work: (() => void)[] = []
	for (const { path, was, now } of ops) {
		let place: unknown = target
		for (const [i, step] of path.entries()) {
			const list = typeof step !== 'string', key = list ? step[0] : step
			if (list ? !Array.isArray(place) || place.length !== step[1] || (step[2] !== undefined && nameOf(place[step[0]]) !== step[2]) : !isRaw(place)) return false
			const holder = place as Raw
			if (i < path.length - 1) {
				if (!Object.hasOwn(holder, key)) return false
				place = holder[key]
				continue
			}
			const current = Object.hasOwn(holder, key) ? holder[key] : undefined
			if (same(current, now)) continue
			if (!same(current, was)) return false
			if (now !== undefined) work.push(() => (holder[key] = copy(now)))
			else if (list) return false
			else work.push(() => delete holder[key])
		}
	}
	for (const one of work) one()
	return true
}
/** The changes made to a copy; undefined when they do not fit. */
export function applied(ops: Op[], doc: Doc): Doc | undefined {
	const next = copy(doc)
	return patch(next, ops) ? next : undefined
}
/** Both sides changed since `base`: the two put together. `out`: what the other side still has to get. Undefined: they changed the same thing. */
export function meet(base: Doc, here: Doc, there: Doc): { merged: Doc; out: Op[] } | undefined {
	const merged = applied(diff(base, here), there)
	return merged && { merged, out: diff(there, merged) }
}

/** The same when they do clash: what fits is kept, and `there` wins the rest. */
export function rescue(base: Doc, here: Doc, there: Doc): Doc {
	const kept = copy(there)
	for (const op of diff(base, here)) patch(kept, [op])
	return kept
}

/** Plain data without keys that mean something to the language itself. */
function safe(value: unknown, depth = DEPTH_MAX): boolean {
	if (value === null || typeof value !== 'object') return true
	return depth > 0 && Object.entries(value).every(([key, one]) => !BAD_KEYS.includes(key) && safe(one, depth - 1))
}
export function readDoc(raw: unknown): Doc | undefined {
	if (!isRaw(raw) || typeof raw.name !== 'string' || !isRaw(raw._modules) || !safe(raw) || JSON.stringify(raw).length > SIZE_MAX) return undefined
	if (!Object.values(raw._modules).every(one => isRaw(one) && typeof one.version === 'string' && (one.config === undefined || isRaw(one.config)))) return undefined
	return docOf(raw)
}
export function readOps(raw: unknown): Op[] | undefined {
	if (!Array.isArray(raw) || !raw.length || raw.length > OPS_MAX) return undefined
	const good = (step: unknown) => (typeof step === 'string' ? !BAD_KEYS.includes(step) : Array.isArray(step) && (step.length === 2 || (step.length === 3 && typeof step[2] === 'string')) && step.slice(0, 2).every(n => Number.isInteger(n) && n >= 0) && step[0] < step[1])
	const ops: Op[] = []
	for (const one of raw) {
		if (!isRaw(one) || !Array.isArray(one.path) || !one.path.length || one.path.length > DEPTH_MAX || !one.path.every(good)) return undefined
		if (typeof one.path[0] !== 'string' || LOCAL_KEYS.includes(one.path[0]) || !safe(one.was) || !safe(one.now)) return undefined
		ops.push({ path: one.path as Step[], ...('was' in one ? { was: one.was } : {}), ...('now' in one ? { now: one.now } : {}) })
	}
	return ops
}
/** Which mods a sheet has is decided by its owner, not by everybody who may play it. */
export const touchesModules = (ops: Op[]) => ops.some(op => op.path[0] === '_modules')
