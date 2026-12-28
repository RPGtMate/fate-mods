<script setup lang="ts">
import { computed } from 'vue'
import { presetName } from '../rules'
import { addCharacter, confirm, createGame, games, nick, nickField, openGame, openSeat, prompt, removeGame, rulesField, say, search, seats, setNick } from '../state'
import { t } from '../text'

const mySeats = computed(() => seats.value.filter(s => !s.left))
async function needNick(): Promise<boolean> {
	if (nick.value) return true
	const got = await prompt(t('nick'), [nickField()], t('ok'))
	if (!got?.[0]?.trim()) return false
	setNick(got[0].trim())
	return true
}
async function game() {
	if (!(await needNick())) return
	const got = await prompt(t('newGame'), [{ label: t('gameName'), value: '' }, rulesField()], t('create'))
	if (got?.[0]?.trim()) await createGame(got[0].trim().slice(0, 40), got[1]!).catch(() => say(t('refused_not-saved')))
}
async function character() {
	const got = await prompt(t('newCharacter'), [{ label: t('name'), value: '' }, rulesField()], t('create'))
	if (got?.[0]?.trim()) await addCharacter(got[0].trim(), got[1]!).catch(() => say(t('refused_not-saved')))
}
async function join() { if (await needNick()) search('wifi') }
async function rename() {
	const got = await prompt(t('nick'), [nickField()])
	if (got?.[0]?.trim()) setNick(got[0].trim())
}
</script>
<template>
	<header>
		<h1>{{ t('tabGame') }}</h1>
		<button data-id="nick" @click="rename">{{ nick || t('nick') }}</button>
	</header>
	<main>
		<div class="row"><button class="main grow" data-id="new-game" @click="game">{{ t('newGame') }}</button><button class="grow" data-id="join" @click="join">{{ t('join') }}</button></div>
		<section class="card">
			<h2>{{ t('games') }}</h2>
			<p v-if="!games.length && !mySeats.length" class="soft">{{ t('noGames') }}</p>
			<div v-for="g in games" :key="g.id" class="row">
				<button class="bare" data-id="game" @click="openGame(g.id)">{{ g.name }}<br /><span class="soft">{{ t('gm') }} · {{ presetName(g.preset) }}</span></button>
				<button class="icon" :aria-label="t('remove')" @click="confirm(g.name, t('deleteAsk', g.name), t('remove')).then(yes => yes && removeGame(g.id))">🗑</button>
			</div>
			<button v-for="s in mySeats" :key="s.id" class="bare" data-id="seat" @click="openSeat(s.id)">{{ s.name }}<br /><span class="soft">{{ t('player') }}</span></button>
		</section>
		<button data-id="new-character" @click="character">＋ {{ t('newCharacter') }}</button>
	</main>
</template>
