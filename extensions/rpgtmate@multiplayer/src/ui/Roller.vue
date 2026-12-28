<script setup lang="ts">
import { ref } from 'vue'
import type { Doc } from '../core/doc'
import { rankOf } from '../core/sheet'
import type { Skill } from '../rules'
import { label, t } from '../text'

const props = defineProps<{ skills: Skill[]; sheet?: Doc; skill: string; canHide?: boolean }>()
const emit = defineEmits<{ close: []; roll: [skill: string, mod: number, hidden: boolean] }>()
const skill = ref(props.skill), mod = ref(0), hidden = ref(false)
</script>
<template>
	<div class="shade" @click.self="emit('close')">
		<div class="card" role="dialog" aria-modal="true" data-id="roller">
			<h2>{{ sheet ? sheet.name : t('gm') }}</h2>
			<div v-if="sheet" class="row wrap">
				<button class="chip" :class="{ on: skill === '' }" @click="skill = ''">{{ t('noSkill') }}</button>
				<button v-for="s in skills" :key="s.id" class="chip" :class="{ on: skill === s.id }" @click="skill = s.id">{{ label(s.label) }} {{ rankOf(sheet, s.id) }}</button>
			</div>
			<div class="row"><span class="grow">{{ t('modifier') }}</span><button aria-label="−1" @click="mod--">−</button><b style="min-width: 32px; text-align: center">{{ mod }}</b><button aria-label="+1" data-id="mod-up" @click="mod++">＋</button></div>
			<label v-if="canHide" class="check"><input v-model="hidden" type="checkbox" data-id="hide-roll" />{{ t('hiddenRoll') }}</label>
			<div class="row end"><button @click="emit('close')">{{ t('cancel') }}</button><button class="main" data-id="roll" @click="emit('roll', skill, mod, hidden)">🎲 {{ t('roll') }}</button></div>
		</div>
	</div>
</template>
