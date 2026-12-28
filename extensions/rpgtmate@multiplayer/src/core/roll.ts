import type { Stunt } from './sheet'

/** One change after the roll. `by`: what paid for it. `name`: the aspect or stunt. */
export type RollChange = { reroll: boolean; by: 'fate' | 'invoke' | 'stunt'; name: string }
/** `label`: a translation key, or the name of somebody's own skill. `who`: the character that rolled; nobody for the GM. `total` includes everything. */
export type Roll = { dice: number[]; label: string; rank: number; mod: number; total: number; who?: string; changes?: RollChange[] }
/** `what`: the aspect's text for a fate point (may be empty), otherwise the id of the scene aspect or stunt. */
export type ChangeAsk = { reroll: boolean; by: RollChange['by']; what: string }
/** What can pay. It is changed only when the roll is. */
export type Purse = { fate: number; stunts: Pick<Stunt, 'id' | 'name' | 'perSession' | 'used' | 'price'>[]; aspects: { id: string; text: string; invokes: number }[] }

export const BONUS = 2

export function newRoll(die: () => number, label: string, rank: number, mod: number, who?: string): Roll {
	return sum({ dice: [die(), die(), die(), die()], label, rank, mod, total: 0, ...(who === undefined ? {} : { who }) })
}
function sum(roll: Roll): Roll {
	roll.total = roll.dice.reduce((a, b) => a + b, 0) + roll.rank + roll.mod + BONUS * (roll.changes ?? []).filter(c => !c.reroll).length
	return roll
}

/** +2 or all four dice again. An aspect works once per roll for a fate point, a stunt once per roll; free invokes may be piled up. */
export function changeRoll(roll: Roll, ask: ChangeAsk, purse: Purse, die: () => number): 'no-fate' | 'used' | 'not-found' | undefined {
	const before = roll.changes ?? []
	let name = ask.what
	if (ask.by === 'fate') {
		if (name && before.some(c => c.by === 'fate' && c.name === name)) return 'used'
		if (purse.fate < 1) return 'no-fate'
		purse.fate--
	} else if (ask.by === 'invoke') {
		const aspect = purse.aspects.find(a => a.id === ask.what)
		if (!aspect) return 'not-found'
		if (aspect.invokes < 1) return 'used'
		aspect.invokes--
		name = aspect.text
	} else {
		const stunt = purse.stunts.find(s => s.id === ask.what)
		if (!stunt) return 'not-found'
		if ((stunt.perSession && stunt.used) || before.some(c => c.by === 'stunt' && c.name === stunt.name)) return 'used'
		if (purse.fate < stunt.price) return 'no-fate'
		purse.fate -= stunt.price
		if (stunt.perSession) stunt.used = true
		name = stunt.name
	}
	roll.changes = [...before, { reroll: ask.reroll, by: ask.by, name }]
	if (ask.reroll) roll.dice = [die(), die(), die(), die()]
	sum(roll)
	return undefined
}
