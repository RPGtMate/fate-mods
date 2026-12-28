import { isRaw, type Doc } from './doc'
import { APPROACHES_MOD, LIBRARY_MOD, SKILLS_MOD, STUNTS_MOD } from './rulesets'

/** What the table reads from a sheet: the data of the app's own Fate Core mods and of the mods for approaches and stunts. Anything may be missing. */
export { APPROACHES_MOD, SKILLS_MOD }
const TOKENS_MOD = 'sonder@core-tokens'
export const APPROACHES = ['careful', 'clever', 'flashy', 'forceful', 'quick', 'sneaky'] as const
const LEVELS = `${APPROACHES_MOD}.levels`, STUNTS = `${LIBRARY_MOD}.stunts`
const REFRESH = 3, FREE_STUNTS = 3

const list = (value: unknown) => (Array.isArray(value) ? value.filter(isRaw) : [])
const str = (value: unknown) => (typeof value === 'string' ? value : '')
const num = (value: unknown) => (Number.isFinite(Number(value)) ? Math.round(Number(value)) : 0)
export const has = (doc: Doc, mod: string) => Object.hasOwn(doc._modules, mod)

export const approachId = (name: string) => `${APPROACHES_MOD}.${name}`
export function rankOf(doc: Doc, skill: string): number {
	const from = skill.startsWith(`${APPROACHES_MOD}.`) ? doc[LEVELS] : doc.skills, key = from === doc.skills ? skill : skill.slice(APPROACHES_MOD.length + 1)
	return isRaw(from) && Object.hasOwn(from, key) ? num(from[key]) : 0
}

/** For a new sheet: these ranks and no others. */
export function setRanks(doc: Doc, ranks: Record<string, number>): void {
	const all = Object.entries(ranks), own = `${APPROACHES_MOD}.`
	if (has(doc, SKILLS_MOD)) doc.skills = Object.fromEntries(all.filter(([id]) => !id.startsWith(own)))
	if (has(doc, APPROACHES_MOD)) doc[LEVELS] = { ...Object.fromEntries(APPROACHES.map(id => [id, 0])), ...Object.fromEntries(all.filter(([id]) => id.startsWith(own)).map(([id, rank]) => [id.slice(own.length), rank])) }
}

export type Stunt = { id: string; name: string; text: string; perSession: boolean; used: boolean; price: number }
/** Only the stunts of mods that are on the sheet: the data of a mod that was taken off stays, but does not count. */
export const stuntsOf = (doc: Doc): Stunt[] => [
	...(has(doc, STUNTS_MOD) ? list(doc.stunts) : []).map(s => ({ id: `core:${str(s.name)}`, name: str(s.name), text: str(s.description), perSession: false, used: false, price: Math.max(0, num(s.priceInTokens)) })),
	...(has(doc, LIBRARY_MOD) ? list(doc[STUNTS]) : []).map(s => ({ id: `own:${str(s.id)}`, name: str(s.name), text: str(s.text), perSession: s.kind === 'session', used: s.used === true, price: 0 }))
]
export function useStunt(doc: Doc, id: string): void {
	for (const s of list(doc[STUNTS])) if (`own:${str(s.id)}` === id && s.kind === 'session') s.used = true
}
export const conceptOf = (doc: Doc) => str(list(doc.aspects).find(a => a.type === 'high-concept')?.name)
/** Everything that can be invoked. */
export const aspectsOf = (doc: Doc) => [...list(doc.aspects).map(a => str(a.name)), ...list(doc.consequences).filter(c => c.disabled !== true).map(c => str(c.description))].map(x => x.trim()).filter(Boolean)

export const tokensOf = (doc: Doc) => Math.max(0, num(doc.tokens))
export const clearStress = (doc: Doc) => { for (const track of list(doc.stress)) for (const box of list(track.boxes)) box.checked = false }
/** A new session: back to the refresh, and the once-a-session stunts are ready again. */
export function refill(doc: Doc): void {
	const config = doc._modules[LIBRARY_MOD]?.config, free = Number(config?.['free-stunts'] ?? FREE_STUNTS)
	const more = has(doc, LIBRARY_MOD) ? Math.max(0, list(doc[STUNTS]).length - (Number.isFinite(free) ? free : FREE_STUNTS)) : 0
	if (has(doc, TOKENS_MOD)) doc.tokens = Math.max(tokensOf(doc), Math.max(1, REFRESH - more))
	for (const s of list(doc[STUNTS])) if ('used' in s) s.used = false
}
