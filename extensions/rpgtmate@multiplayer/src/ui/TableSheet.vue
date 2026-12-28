<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import type { Character } from '@fate-app/mod-types'
import { applied, diff, docOf, meet, patch, rescue, touchesModules, type Doc } from '../core/doc'
import { app, say, send, sheetOf } from '../state'
import { t, why } from '../text'

/** The app's own sheet for a character at the table. It edits a copy; the changes go to the GM's phone, and what comes from there goes into the copy. */
const { id } = defineProps<{ id: string }>()

let base: Doc = structuredClone(sheetOf(id)!)
const fresh = (doc: Doc) => ({ ...structuredClone(doc), id: 0, avatar: '' }) as unknown as Character
const character = ref(fresh(base))
const missing = computed(() => {
	const here = new Set(app.sheetMods().map(mod => mod.id))
	return Object.keys(sheetOf(id)?._modules ?? {}).filter(mod => !here.has(mod))
})

const touched = ref(false)
/** Until somebody touches the sheet, differences are only what its mods fill in by themselves, and stay here. */
let busy = false, timer: ReturnType<typeof setTimeout> | undefined
const mine = (from: Doc) => diff(from, docOf(character.value)).filter(op => !touchesModules([op]))

function take(): void {
	const there = sheetOf(id)
	if (!there || there === base) return
	const here = docOf(character.value), met = meet(base, here, there), kept = met ? there : rescue(base, here, there)
	base = there
	if (met) patch(character.value, diff(here, met.merged))
	else {
		character.value = fresh(kept)
		say(why('refused', 'changed'))
	}
}
async function flush(): Promise<void> {
	clearTimeout(timer)
	if (busy || !touched.value) return
	const ops = mine(base)
	if (!ops.length) return
	busy = true
	const refused = await send({ do: 'edit', id, ops })
	await nextTick()
	busy = false
	if (refused === 'left') return
	if (refused === 'changed' && sheetOf(id) && sheetOf(id) !== base) {
		take()
		void flush()
	} else if (refused) {
		const now = sheetOf(id)
		if (now) character.value = fresh((base = now))
		say(why('refused', refused))
	} else {
		// What was sent is in the game now; only what was typed since then is still to be sent.
		base = applied(ops, base) ?? base
		take()
		void flush()
	}
}
watch(character, () => {
	clearTimeout(timer)
	timer = setTimeout(() => void flush(), 300)
}, { deep: true })
watch(() => sheetOf(id), () => { if (!busy) take() })
onBeforeUnmount(() => void flush())
</script>
<template>
	<div data-id="table-sheet" @pointerdown.capture="touched = true" @keydown.capture="touched = true" @focusin.capture="touched = true">
		<div v-if="missing.length" class="tm"><p class="note" data-id="no-mods">{{ t('noMods', missing.join(', ')) }}</p></div>
		<component :is="app.CharacterView" v-model="character" without-avatar />
	</div>
</template>
