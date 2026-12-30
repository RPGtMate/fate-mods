<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { act, addCharacter, app, ask, bring as bringIn, code, confirm, exitGame, free, hosting, joinAsNew, leaveTable, media, mediaErrors, nick, nickField, online, openFor, panels, prompt, reconnect, refused, rulesField, say, setNick, shown as onScreen, status, stopRetrying, unsent, view } from '../state'
import { diff } from '../core/doc'
import { conceptOf, rankOf, stuntsOf, tokensOf } from '../core/sheet'
import { presetName, withRules } from '../rules'
import { label, t, tr } from '../text'
import { useSkills } from './skills'
import { canChange, type Channel, type Line, type SeenCharacter, type Side } from '../core/game'
import type { ChangeAsk } from '../core/roll'
import { MEDIA, type Medium } from '../net/nearby'
import ChangeRoll from './ChangeRoll.vue'
import Dice from './Dice.vue'
import Roller from './Roller.vue'
import TableSheet from './TableSheet.vue'
import { rattle } from './sound'

const tab = ref<'ic' | 'ooc' | 'sheet' | 'scene' | 'people'>('ic')
const as = ref(''), to = ref(''), text = ref(''), rolling = ref<string>(), opened = ref(''), shown = ref(false)
const log = ref<HTMLElement>()

const me = computed(() => view.value?.me ?? ''), gm = computed(() => !!view.value?.gm)
/** Whom this phone may speak and roll as. */
const speakers = computed(() => (view.value?.characters ?? []).filter(c => c.controller === me.value || (gm.value && c.controller === view.value!.host)))
const speaker = computed(() => speakers.value.find(c => c.id === as.value))
// A character that was taken away must not stay chosen; a player without a choice gets the first one.
watch([speakers, gm], () => { if (!speaker.value) as.value = gm.value ? '' : speakers.value[0]?.id ?? '' }, { immediate: true })
const skills = useSkills(() => speaker.value?.sheet)
/** Somebody who has just been added: chosen and opened as soon as the table shows them. */
const coming = ref<(c: SeenCharacter) => boolean>()
watch([() => view.value?.characters, coming], () => {
	const one = coming.value && view.value?.characters.find(coming.value)
	if (!one) return
	coming.value = undefined
	// On the scene tab the new card is in sight, and a GM who adds several NPCs goes on speaking as before.
	if (tab.value !== 'scene' || one.pc) choose(one)
})
function choose(c: SeenCharacter): void {
	if (speakers.value.includes(c)) as.value = c.id
	opened.value = c.id
}
/** Whose sheets this phone may open while nobody is chosen. */
const sheets = computed(() => (gm.value ? view.value?.characters ?? [] : speakers.value))
const onSheet = computed(() => (gm.value && view.value?.characters.find(c => c.id === opened.value)) || speaker.value)
const lines = computed(() => (view.value?.log ?? []).filter(l => l.channel === tab.value))
const lastOwn = computed(() => lines.value.findLast(l => l.by === me.value && !l.roll)?.id)
const nickOf = (id: string) => view.value?.devices.find(d => d.id === id)?.nick ?? ''
const down = () => void nextTick(() => log.value?.scrollTo(0, log.value.scrollHeight))
watch([() => lines.value.at(-1)?.id, tab], down, { immediate: true })
watch(onScreen, down)
// The keyboard takes half of the page: the newest lines stay in sight.
addEventListener('resize', down)
onBeforeUnmount(() => removeEventListener('resize', down))
watch(() => view.value?.log.at(-1), (now, old) => { if (old && now?.roll && (now.id !== old.id || (now.roll.changes?.length !== old.roll?.changes?.length && now.roll.changes?.at(-1)?.reroll)) && onScreen.value) rattle() })

async function send() {
	const body = text.value.trim(), channel = tab.value as Channel
	if (!body) return
	if (await act({ do: 'say', channel, text: body, ...(channel === 'ic' && as.value ? { as: as.value } : {}), ...(to.value ? { to: to.value } : {}) })) text.value = ''
}
function roll(skill: string, mod: number, gmOnly: boolean) {
	rolling.value = undefined
	tab.value = 'ic'
	void act({ do: 'roll', mod, gmOnly, ...(as.value ? { as: as.value } : {}), ...(skill ? { skill, label: skills.value.find(s => s.id === skill)?.label } : {}) })
}
/** The roll that is being changed. It stays the same line while its numbers change. */
const changing = ref('')
const mayChange = (l: Line) => !!l.roll && (l.roll.who === undefined ? gm.value : speakers.value.some(c => c.id === l.roll!.who)) && canChange(view.value!.log, me.value, l)
const changed = computed(() => { const l = lines.value.find(x => x.id === changing.value); return l && mayChange(l) ? l : undefined })
const roller = computed(() => speakers.value.find(c => c.id === changed.value?.roll?.who))
const purse = computed(() => ({ fate: (roller.value?.pc && roller.value.sheet ? tokensOf(roller.value.sheet) : view.value?.gmPoints) ?? 0, stunts: roller.value?.sheet ? stuntsOf(roller.value.sheet) : [], aspects: view.value?.aspects ?? [] }))
const change = (by: ChangeAsk) => void act({ do: 'change-roll', line: changing.value, ...by })
async function rules() {
	const got = await prompt(t('rules'), [rulesField(view.value!.preset)])
	if (got) void act({ do: 'preset', preset: got[0]! })
}
/** Other rules for one character: its other mods, with everything it already has. */
async function sheetRules(c: SeenCharacter) {
	const got = await prompt(`${c.name}: ${t('rules')}`, [rulesField(view.value!.preset, t('rulesHint'))]), sheet = view.value?.characters.find(x => x.id === c.id)?.sheet
	if (!got || !sheet) return
	const ops = diff(sheet, await withRules(app, got[0]!, sheet))
	if (ops.length) void act({ do: 'edit', id: c.id, ops })
}
const mayChangeRules = (c: SeenCharacter) => c.owner === me.value || (gm.value && c.owner === view.value!.host)
async function touch(line: Line) {
	const mine = line.id === lastOwn.value
	if (!mine && !gm.value) return
	const { button, values } = await ask(t('message'), [{ id: '', label: t('cancel') }, ...(gm.value ? [{ id: 'remove', label: t('remove'), danger: true }] : []), ...(mine ? [{ id: 'save', label: t('save') }] : [])], mine ? [{ label: t('text'), value: line.text }] : [], mine ? undefined : line.text)
	if (button === 'remove') void act({ do: 'delete-line', line: line.id })
	if (button === 'save') void act({ do: 'edit-line', line: line.id, text: values[0]! })
}
async function rename() {
	const got = await prompt(t('nick'), [{ ...nickField(), value: nickOf(me.value) || nick.value }])
	if (!got?.[0]?.trim()) return
	setNick(got[0].trim())
	void act({ do: 'nick', nick: got[0].trim() })
}
async function addNpc() {
	const got = await prompt(t('addNpc'), [{ label: t('name'), value: '' }], t('add'))
	if (!got?.[0]?.trim()) return
	const before = new Set(view.value!.characters.map(c => c.id)), name = got[0].trim()
	if (await act({ do: 'add-npc', sheet: await withRules(app, view.value!.preset, { name }) })) coming.value = c => !before.has(c.id) && c.name === name && c.owner === view.value!.host
}
async function bringOwn() {
	const got = await prompt(t('bring'), [{ label: t('name'), value: String(free.value[0]!.id), options: free.value.map(one => ({ value: String(one.id), label: one.name || '?' })) }], t('add'))
	if (got) await seat(Number(got[0]))
}
async function seat(id: number) {
	const uuid = await bringIn(id)
	if (uuid) coming.value = c => c.id === uuid
}
/** A new character of one's own: into the app's list and to this table. */
async function addOwn() {
	const got = await prompt(t('newCharacter'), [{ label: t('name'), value: '' }, rulesField(view.value!.preset)], t('create'))
	if (!got?.[0]?.trim()) return
	const id = await addCharacter(got[0].trim(), got[1]!).catch(() => say(t('refused_not-saved')))
	if (id !== undefined) await seat(id)
}
async function aspect(old?: { id: string; text: string; invokes: number }) {
	const got = await prompt(t('sceneAspects'), [{ label: t('text'), value: old?.text ?? '' }, { label: t('invokes'), value: String(old?.invokes ?? 0), options: [0, 1, 2, 3, 4, 5].map(n => ({ value: String(n), label: String(n) })) }])
	if (got) void act({ do: 'aspect', ...(old ? { id: old.id } : {}), text: got[0]!, invokes: Number(got[1]) })
}
async function leave() {
	const n = unsent()
	if (await confirm(t('exit'), t('exitAsk') + (n ? ` ${t('exitUnsent', n)}` : ''), t('exit'))) void exitGame()
}
async function newPhone(from: string) {
	const others = view.value!.devices.filter(d => d.id !== from && d.id !== view.value!.host)
	const got = await prompt(t('newPhone'), [{ label: t('to'), value: others[0]!.id, options: others.map(d => ({ value: d.id, label: d.nick })) }], t('ok'))
	if (got && (await confirm(t('newPhone'), t('newPhoneAsk', nickOf(from), nickOf(got[0]!)), t('ok')))) void act({ do: 'new-phone', from, to: got[0]! })
}
/** The tick shows what the phone really does, not what was tapped. */
function turn(medium: Medium, event: Event) {
	const on = media.value[medium] !== undefined
	;(event.target as HTMLInputElement).checked = on
	openFor(medium, !on)
}
const scene = async (what: 'new-scene' | 'new-session') => { if (await confirm(t(what === 'new-scene' ? 'newScene' : 'newSession'), t(what === 'new-scene' ? 'newSceneAsk' : 'newSessionAsk'), t('ok'))) void act({ do: what }) }
const edit = (c: SeenCharacter, change: Partial<Pick<SeenCharacter, 'hidden' | 'side' | 'acted' | 'out' | 'count' | 'note'>>) => void act({ do: 'character', id: c.id, edit: change })
const picked = (event: Event) => (event.target as HTMLSelectElement).value
const open = (c: SeenCharacter) => { opened.value = c.id; tab.value = 'sheet' }
const remove = async (c: SeenCharacter) => { if (await confirm(c.name, t('removeAsk', c.name), t('removeFromGame'))) void act({ do: 'remove', id: c.id }) }
</script>
<template>
	<div class="tm" :class="{ fill: tab !== 'sheet' || !view }">
	<header>
		<button class="icon" :aria-label="t('back')" data-id="back" @click="leaveTable()">←</button>
		<h1>{{ view?.name }}</h1><span v-if="view" class="soft">{{ t('round') }} {{ view.round }}</span>
	</header>
	<div v-if="status === 'retrying' || (status === 'waiting' && !hosting)" class="note" data-id="retrying"><span class="grow" style="flex: 1">{{ code || t('reconnecting') }}</span><button @click="stopRetrying">{{ t('stop') }}</button></div>
	<div v-if="status === 'lost'" class="note" data-id="lost"><b style="flex: 1">{{ t('lost') }}</b><button class="main" data-id="reconnect" @click="reconnect">{{ t('reconnect') }}</button><button data-id="exit" @click="leave">{{ t('exit') }}</button></div>
	<div v-if="refused === 'forgotten'" class="note"><button @click="joinAsNew">{{ t('joinAsNew') }}</button></div>
	<template v-if="view">
		<div style="padding: 0 12px 8px">
			<div class="row" style="align-items: flex-end">
				<label class="grow">{{ t('speakAs') }}
					<select v-model="as" data-id="as" @change="opened = ''"><option v-if="gm" value="">{{ t('gm') }}</option><option v-else-if="!speakers.length" value="">{{ t('nobody') }}</option><option v-for="c in speakers" :key="c.id" :value="c.id">{{ c.name }}</option></select>
				</label>
				<button v-if="speaker" class="icon" data-id="stow" :aria-expanded="shown" :aria-label="tr('skills')" @click="shown = !shown">{{ shown ? '▴' : '▾' }}</button>
			</div>
			<div v-if="shown && speaker?.sheet" class="row wrap" style="padding-top: 8px; max-height: 30vh; overflow: auto" data-id="attributes">
				<span class="soft" style="width: 100%">{{ conceptOf(speaker.sheet) ? `${conceptOf(speaker.sheet)} · ` : '' }}{{ t('fate') }}: {{ tokensOf(speaker.sheet) }}</span>
				<button v-for="s in skills" :key="s.id" class="chip" @click="rolling = s.id">{{ label(s.label) }} <b>{{ rankOf(speaker.sheet, s.id) }}</b></button>
			</div>
		</div>
		<div class="tabs"><button v-for="k in (['ic', 'ooc', 'sheet', 'scene', 'people'] as const)" :key="k" :data-id="`tab-${k}`" :class="{ on: tab === k }" @click="tab = k">{{ t(k) }}</button></div>

		<template v-if="tab === 'ic' || tab === 'ooc'">
			<main ref="log" style="gap: 0" data-id="log">
				<div v-for="l in lines" :key="l.id" class="line" :class="{ quiet: l.to || l.gmOnly }" dir="auto" @click="touch(l)"><b>{{ l.name }}:</b> <span v-if="l.to" class="soft">({{ t('whisper') }} → {{ nickOf(l.to) }}) </span><span v-if="l.gmOnly">👁 </span><Dice v-if="l.roll" :roll="l.roll" /><template v-else>{{ l.text }}</template><div v-if="mayChange(l)"><button class="chip" data-id="change" @click.stop="changing = l.id">✎ {{ t('changeRoll') }}</button></div></div>
			</main>
			<div v-if="!gm && !speakers.length && free.length" style="padding: 0 8px 8px"><button class="main" style="width: 100%" data-id="bring-first" @click="bringOwn">{{ t('bring') }}</button></div>
			<div v-else-if="!gm && !speakers.length" style="padding: 0 8px 8px"><button class="main" style="width: 100%" data-id="new-first" @click="addOwn">＋ {{ t('newCharacter') }}</button></div>
			<div v-if="view.devices.length > 1" style="padding: 0 8px"><select v-model="to" data-id="to" :aria-label="t('to')"><option value="">{{ t('to') }}: {{ t('everybody') }}</option><option v-for="d in view.devices.filter(d => d.id !== me)" :key="d.id" :value="d.id">{{ t('whisper') }} → {{ d.nick }}</option></select></div>
			<form class="bar" @submit.prevent="send"><input v-model="text" data-id="text" :placeholder="t('message')" maxlength="500" /><button :aria-label="t('send')" data-id="send">➤</button><button v-if="tab === 'ic'" type="button" class="main" :aria-label="t('dice')" data-id="dice" :disabled="!gm && !speaker" @click="rolling = ''">🎲</button></form>
		</template>

		<main v-else-if="tab === 'scene'">
			<section v-if="gm" class="card">
				<div class="row wrap"><button data-id="next-round" @click="act({ do: 'next-round' })">{{ t('nextRound') }}</button><button @click="scene('new-scene')">{{ t('newScene') }}</button><button @click="scene('new-session')">{{ t('newSession') }}</button></div>
				<button v-if="hosting" data-id="rules" @click="rules">{{ t('rules') }}: {{ presetName(view.preset) }}</button>
				<div class="row"><span class="grow">{{ t('gmPoints') }}</span><button aria-label="−1" @click="act({ do: 'scene', gmPoints: (view.gmPoints ?? 0) - 1 })">−</button><b>{{ view.gmPoints }}</b><button aria-label="+1" @click="act({ do: 'scene', gmPoints: (view.gmPoints ?? 0) + 1 })">＋</button></div>
			</section>
			<section class="card">
				<div class="row"><h2 class="grow">{{ t('sceneAspects') }}</h2><button v-if="gm" @click="aspect()">＋ {{ t('add') }}</button></div>
				<div v-for="a in view.aspects" :key="a.id" class="row"><button v-if="gm" class="bare" @click="aspect(a)">{{ a.text }}</button><span v-else class="grow">{{ a.text }}</span><span v-if="a.invokes" :aria-label="t('invokes')">◆{{ a.invokes }}</span><button v-if="gm" class="icon" :aria-label="t('remove')" @click="act({ do: 'remove-aspect', id: a.id })">✕</button></div>
			</section>
			<component :is="panel" v-for="(panel, i) in gm ? panels : []" :key="i" />
			<div class="row wrap"><button v-if="gm" data-id="add-npc" @click="addNpc">＋ {{ t('addNpc') }}</button><button data-id="new-own" @click="addOwn">＋ {{ t('newCharacter') }}</button><button v-if="free.length" data-id="bring" @click="bringOwn">{{ t('bring') }}</button></div>
			<section v-for="c in view.characters" :key="c.id" class="card" data-id="on-scene" :style="{ opacity: c.out ? 0.55 : 1 }">
				<div class="row"><div class="grow"><b>{{ c.name }}</b><span v-if="c.count > 1"> ×{{ c.count }}</span><span v-if="c.hidden"> 👁</span><br /><span class="soft">{{ c.pc ? nickOf(c.controller) : t(c.side) }}{{ c.concept ? ` · ${c.concept}` : '' }}{{ c.acted ? ` · ${t('acted')}` : '' }}{{ c.out ? ` · ${t('out')}` : '' }}</span></div>
					<button v-if="gm" @click="open(c)">{{ t('sheet') }}</button></div>
				<template v-if="gm">
					<label v-if="hosting && c.owner === view.host">{{ t('playedBy') }}<select data-id="assign" :value="c.controller" @change="act({ do: 'assign', id: c.id, device: picked($event) })"><option v-for="d in view.devices" :key="d.id" :value="d.id">{{ d.id === view.host ? t('gm') : d.nick }}</option></select></label>
					<div class="row wrap">
						<select v-if="!c.pc" style="width: auto" :value="c.side" :aria-label="t('ally')" @change="edit(c, { side: picked($event) as Side })"><option v-for="s in (['ally', 'neutral', 'enemy'] as const)" :key="s" :value="s">{{ t(s) }}</option></select>
						<label class="check"><input type="checkbox" :checked="c.acted" @change="edit(c, { acted: !c.acted })" />{{ t('acted') }}</label><label class="check"><input type="checkbox" :checked="c.out" @change="edit(c, { out: !c.out })" />{{ t('out') }}</label>
						<label v-if="!c.pc" class="check"><input type="checkbox" data-id="hidden" :checked="c.hidden" @change="edit(c, { hidden: !c.hidden })" />{{ t('hidden') }}</label>
					</div>
					<label v-if="!c.pc">{{ t('count') }}<input type="number" min="1" max="99" :value="c.count" @change="edit(c, { count: Number(picked($event)) || 1 })" /></label>
					<label>{{ t('gmNote') }}<input :value="c.note" @change="edit(c, { note: picked($event) })" /></label>
				</template>
				<button v-if="hosting || c.owner === me || (gm && c.controller === view.host)" class="danger" @click="remove(c)">{{ t('removeFromGame') }}</button>
			</section>
		</main>

		<main v-else-if="tab === 'people'">
			<section v-if="hosting" class="card">
				<h2>{{ t('openTable') }}</h2>
				<template v-for="m in (['wifi', 'bluetooth'] as const)" :key="m"><label class="check"><input type="checkbox" :data-id="`link-${m}`" :checked="media[m] !== undefined" @change="turn(m, $event)" />{{ MEDIA[m] }}<span v-if="media[m]" class="soft">{{ t('address') }}: {{ media[m] }}</span></label><p v-if="mediaErrors[m]" class="soft" data-id="link-error">{{ mediaErrors[m] }}</p></template>
			</section>
			<section v-for="d in view.devices" :key="d.id" class="card">
				<div class="row"><div class="grow"><b>{{ d.nick }}</b><br /><span class="soft">{{ d.id === view.host ? t('gm') : d.coGm ? t('coGm') : t('player') }}<template v-if="hosting && d.id !== me"> · {{ online.includes(d.id) ? t('online') : t('offline') }}</template></span></div><button v-if="d.id === me" data-id="rename" @click="rename">{{ t('changeName') }}</button></div>
				<template v-if="hosting && d.id !== me"><label class="check"><input type="checkbox" :checked="d.coGm" @change="act({ do: 'co-gm', device: d.id, on: !d.coGm })" />{{ t('coGm') }}</label><button v-if="view.devices.length > 2 && !online.includes(d.id)" @click="newPhone(d.id)">{{ t('newPhone') }}</button></template>
			</section>
			<p class="soft">{{ t('gmSees') }}</p>
			<button v-if="!hosting" class="danger" data-id="exit-game" @click="leave">{{ t('exit') }}</button>
		</main>
	</template>
	</div>
	<div v-if="view && tab === 'sheet'" class="tm-sheet">
		<div class="tm tm-line">
			<button v-if="onSheet?.sheet && mayChangeRules(onSheet)" data-id="sheet-rules" @click="sheetRules(onSheet)">{{ t('rules') }}</button>
			<button data-id="sheet-new" @click="addOwn">＋ {{ t('newCharacter') }}</button>
			<button v-if="gm" data-id="sheet-npc" @click="addNpc">＋ {{ t('addNpc') }}</button>
			<button v-if="free.length" data-id="sheet-bring" @click="bringOwn">{{ t('bring') }}</button>
			<p v-if="!onSheet?.sheet && !sheets.length" class="soft">{{ t('nobody') }}</p>
		</div>
		<div v-if="!onSheet?.sheet" class="tm" data-id="sheet-list" style="padding: 0 12px"><button v-for="c in sheets" :key="c.id" style="width: 100%; margin-bottom: 8px; text-align: start" @click="choose(c)"><b>{{ c.name }}</b><span class="soft"> · {{ c.pc ? nickOf(c.controller) : t(c.side) }}</span></button></div>
		<TableSheet v-if="onSheet?.sheet" :id="onSheet.id" :key="onSheet.id" />
	</div>
	<div class="tm">
	<ChangeRoll v-if="view && changed?.roll" :key="changing" :roll="changed.roll" :sheet="roller?.sheet" :purse="purse" @close="changing = ''" @change="change" />
	<Roller v-if="view && rolling !== undefined" :skills="skills" :sheet="speaker?.sheet" :skill="rolling" can-hide @close="rolling = undefined" @roll="roll" />
	</div>
</template>
