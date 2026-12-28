<script setup lang="ts">
import { LADDER } from '../rules'
import { label, t, tr } from '../text'
import { BONUS, type Roll } from '../core/roll'

const { roll } = defineProps<{ roll: Roll }>()
const sign = (n: number) => (n < 0 ? `−${-n}` : `+${n}`)
</script>
<template>
	<span data-id="result" dir="ltr"><span v-for="(d, i) in roll.dice" :key="i" class="die">{{ d > 0 ? '+' : d < 0 ? '−' : '\u00a0' }}</span>
		<span v-if="roll.label" class="part"> {{ label(roll.label) }} {{ sign(roll.rank) }}</span>
		<span v-if="roll.mod" class="part"> {{ sign(roll.mod) }}</span>
		<span v-for="(c, i) in roll.changes ?? []" :key="`c${i}`" class="part"> {{ c.reroll ? '↻' : `+${BONUS}` }} <span class="soft" dir="auto">({{ c.name || t(c.by === 'stunt' ? 'stunts' : 'otherAspect') }})</span></span>
		= <b>{{ sign(roll.total) }}</b>
		<span v-if="LADDER[roll.total]" class="soft">&nbsp;{{ tr(LADDER[roll.total]!) }}</span></span>
</template>
