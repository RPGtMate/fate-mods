<script setup lang="ts">
import { code, connect, found, joinAsNew, leaveTable, mediaErrors, prompt, refused, search, searching as medium } from '../state'
import { t } from '../text'
import { MEDIA } from '../net/nearby'

async function typed() {
	const got = await prompt(t('byAddress'), [{ label: t('address'), value: '', hint: '192.168.1.20:40123' }, { label: t('gameName'), value: '' }], t('join'))
	if (got?.[0]?.trim()) connect('wifi', got[0].trim(), got[1]!.trim())
}
</script>
<template>
	<header><button class="icon" :aria-label="t('back')" @click="leaveTable()">←</button><h1>{{ t('join') }}</h1></header>
	<main>
		<div class="tabs"><button v-for="m in (['wifi', 'bluetooth'] as const)" :key="m" :class="{ on: medium === m }" @click="search(m)">{{ MEDIA[m] }}</button></div>
		<p v-if="code" class="card" data-id="code">{{ code }}</p>
		<button v-if="refused === 'forgotten'" class="main" @click="joinAsNew">{{ t('joinAsNew') }}</button>
		<p v-if="mediaErrors[medium]" class="card" data-id="link-error">{{ mediaErrors[medium] }}</p>
		<h3 v-else>{{ t('searching') }}</h3>
		<button v-for="f in found.filter(f => f.medium === medium)" :key="f.id" data-id="found" @click="connect(f.medium, f.id, f.name)">{{ f.name || f.id }}</button>
		<p class="soft">{{ t('searchHint', t('people')) }}</p>
		<button v-if="medium === 'wifi'" @click="typed">{{ t('byAddress') }}</button>
	</main>
</template>
