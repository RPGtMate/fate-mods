<script setup lang="ts">
import { computed, ref } from 'vue'
import { t } from '../text'
import { BONUS, type ChangeAsk, type Purse, type Roll } from '../core/roll'
import type { Doc } from '../core/doc'
import { aspectsOf } from '../core/sheet'
import Dice from './Dice.vue'

/** Stays open after a change: one roll can be changed more than once. */
const { roll, sheet, purse } = defineProps<{ roll: Roll; sheet?: Doc; purse: Purse }>()
const emit = defineEmits<{ close: []; change: [ask: ChangeAsk] }>()
type Source = { by: ChangeAsk['by']; what: string; label: string; off: boolean }
const spent = (by: string, name: string) => !!roll.changes?.some(c => c.by === by && c.name === name)
const stunts = computed<Source[]>(() => purse.stunts.map(s => ({ by: 'stunt', what: s.id, label: `${s.name || t('stunts')}${s.price ? ` (−${s.price})` : ''}`, off: (s.perSession && s.used) || purse.fate < s.price || spent('stunt', s.name) })))
const invokes = computed<Source[]>(() => purse.aspects.filter(a => a.invokes > 0).map(a => ({ by: 'invoke', what: a.id, label: `◆${a.invokes} ${a.text}`, off: false })))
const paid = computed<Source[]>(() => [
	...new Set([...(sheet ? aspectsOf(sheet) : []), ...purse.aspects.map(a => a.text)])
].map((text): Source => ({ by: 'fate', what: text, label: text, off: purse.fate < 1 || spent('fate', text) })).concat({ by: 'fate', what: '', label: t('otherAspect'), off: purse.fate < 1 }))
const groups = computed(() => [{ title: `${t('fate')}: ${purse.fate}`, all: paid.value }, { title: t('invokes'), all: invokes.value }, { title: t('stunts'), all: stunts.value }].filter(g => g.all.length))
const key = (s: Source) => `${s.by}:${s.what}`
const chosen = ref('')
const source = computed(() => groups.value.flatMap(g => g.all).find(s => key(s) === chosen.value && !s.off))
const go = (reroll: boolean) => { if (source.value) emit('change', { reroll, by: source.value.by, what: source.value.what }) }
</script>
<template>
	<div class="shade" @click.self="emit('close')">
		<div class="card" role="dialog" aria-modal="true" data-id="change-roll">
			<h2>{{ t('changeRoll') }}</h2>
			<div><Dice :roll="roll" /></div>
			<template v-for="g in groups" :key="g.title"><h3>{{ g.title }}</h3>
				<div class="row wrap"><button v-for="s in g.all" :key="key(s)" class="chip" dir="auto" :class="{ on: source && key(s) === chosen }" :disabled="s.off" :data-id="`pay-${s.by}`" @click="chosen = key(s)">{{ s.label }}</button></div></template>
			<p v-if="purse.fate < 1" class="soft">{{ t('refused_no-fate') }}</p>
			<div class="row end wrap"><button data-id="change-close" @click="emit('close')">{{ t('ok') }}</button><button class="main" data-id="reroll" :disabled="!source" @click="go(true)">🎲 {{ t('reroll') }}</button><button class="main" data-id="plus-two" :disabled="!source" @click="go(false)"><bdi dir="ltr">+{{ BONUS }}</bdi></button></div>
		</div>
	</div>
</template>
