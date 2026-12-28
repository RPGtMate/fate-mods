<script setup lang="ts">
import { watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { app, page, questions, shown, toast } from '../state'
import { rtl, useTranslator } from '../text'
import Ask from './Ask.vue'
import Join from './Join.vue'
import Lobby from './Lobby.vue'
import Table from './Table.vue'
import './style.css'

useTranslator(useI18n({ useScope: 'global' }))
const { active } = defineProps<{ active: boolean }>()
watch(() => active, on => { shown.value = on; if (on) app.badge('game', false) }, { immediate: true })
</script>
<template>
	<div class="tm-root" :dir="rtl() ? 'rtl' : 'ltr'">
		<Table v-if="page === 'table'" />
		<div v-else class="tm fill"><Join v-if="page === 'join'" /><Lobby v-else /></div>
		<div v-if="questions[0]" class="tm"><Ask :key="questions[0].title" :question="questions[0]" /></div>
		<div v-if="toast" class="tm-toast" role="status" data-id="toast">{{ toast }}</div>
	</div>
</template>
