import { isRaw } from './doc'
import { APPROACHES_MOD, LIBRARY_MOD } from './rulesets'

const OLD = 'mypack@approaches', OLD_LIBRARY = 'mypack@library'

/** Up to version table.12 one mod held the approaches and their stunts. Moves its data to the two mods that took its place. Harmless when there is nothing to move. */
export function modernize<T extends object>(given: T): T {
	const doc = given as Record<string, unknown>, mods = doc._modules
	if (!isRaw(mods)) return given
	const old = mods[OLD]
	if (isRaw(old)) {
		const { 'max-level': max, 'free-stunts': free } = isRaw(old.config) ? old.config : {}
		mods[APPROACHES_MOD] ??= { version: '1.0.0', config: max === undefined ? {} : { 'max-level': max } }
		mods[LIBRARY_MOD] ??= { version: '1.1.0', config: free === undefined ? {} : { 'free-stunts': free } }
	}
	delete mods[OLD]
	delete mods[OLD_LIBRARY]
	for (const [from, to] of [[`${OLD}.levels`, `${APPROACHES_MOD}.levels`], [`${OLD}.stunts`, `${LIBRARY_MOD}.stunts`]] as const) {
		if (from in doc) doc[to] ??= doc[from]
		delete doc[from]
	}
	return given
}
