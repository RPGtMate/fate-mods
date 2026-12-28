<script setup lang="ts">
import { ref } from 'vue'
import type { Question } from '../state'
import { t } from '../text'

const { question } = defineProps<{ question: Question }>()
const values = ref(question.fields.map(f => f.value))
const answer = (button: string) => question.done(button, [...values.value])
</script>
<template>
	<div class="shade" data-id="ask">
		<form class="card" role="dialog" aria-modal="true" @submit.prevent="answer(question.buttons.at(-1)!.id)">
			<h2>{{ question.title }}</h2>
			<p v-if="question.text">{{ question.text }}</p>
			<template v-for="(field, i) in question.fields" :key="i">
				<label>{{ field.label }}
					<select v-if="field.options" v-model="values[i]"><option v-for="o in field.options" :key="o.value" :value="o.value">{{ o.label }}</option></select>
					<input v-else v-model="values[i]" maxlength="300" />
				</label>
				<div v-if="field.dice || field.hint" class="row"><span class="soft grow">{{ field.hint }}</span><button v-if="field.dice" type="button" @click="values[i] = field.dice()">🎲 {{ t('random') }}</button></div>
			</template>
			<div class="row end wrap"><button v-for="(b, i) in question.buttons" :key="b.id" type="button" :data-id="`ask-${b.id || 'cancel'}`" :class="{ danger: b.danger, main: i === question.buttons.length - 1 && !b.danger }" @click="answer(b.id)">{{ b.label }}</button></div>
		</form>
	</div>
</template>
