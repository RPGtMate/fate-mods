<script setup lang="ts">
import { computed, inject, ref, type Ref } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Character, FateContext } from '@fate-app/mod-types'
import { IonSearchbar, IonSelect, IonSelectOption } from '@ionic/vue'
import { drop, isChanged, k, take, takenNames } from '../data'
import { getIdeas, NOTICES, RULES, type Idea, type Kind, type Rules } from '../library'

const { kind } = defineProps<{ kind: Kind }>()
const character = defineModel<Character>({ required: true })

const { locale, t } = useI18n()
const context = inject<Ref<FateContext>>('context')!
const text = ref('')
const theme = ref('')

const skills = computed(() => context.value.shared['sonder@core-skills']?.skills)
const hasSkill = (id: string) => !!skills.value?.has(id)
/** Starts with the rules of the character. With both skills and approaches, or neither, everything is shown. */
function rulesNow(): Rules | '' {
	const mods = character.value._modules
	const approaches = 'rpgtmate@approaches' in mods
	if (approaches === !!skills.value) return ''
	return approaches ? 'accelerated' : 'rpgtmate@condensed' in mods ? 'condensed' : 'core'
}
const rules = ref<Rules | ''>(kind === 'stunt' ? rulesNow() : '')

const rank = (idea: Idea) => (idea.skillId && character.value.skills?.[idea.skillId]) || 0
const taken = computed(() => takenNames(character.value, kind))
const isTaken = (idea: Idea) => taken.value.has(idea.name) || taken.value.has(idea.original)

/** A tap adds the idea, a second tap takes it off again. */
function toggle(idea: Idea) {
	if (!isTaken(idea)) return take(character.value, kind, idea, hasSkill)
	if (isChanged(character.value, kind, idea) && !window.confirm(`${t(k('ownStunts.form.remove'))}: ${idea.name}?`)) return
	drop(character.value, kind, idea)
}

/** The best skills of the character first. */
const usable = computed(() =>
	getIdeas(kind, locale.value)
		.filter(one => !rules.value || one.rules.includes(rules.value))
		.sort((a, b) => rank(b) - rank(a))
)
const themes = computed(() => [...new Set(usable.value.map(one => one.theme))])
const shown = computed(() => {
	const words = text.value.trim().toLocaleLowerCase()
	return usable.value.filter(one => (!theme.value || one.theme === theme.value) && `${one.name} ${one.description}`.toLocaleLowerCase().includes(words))
})
</script>

<template>
	<ion-searchbar
		v-model="text"
		class="search"
		:placeholder="$t(k('search'))"
		data-testid="library-search"
	/>
	<!-- An aspect fits any rules, so there is nothing to choose. -->
	<ion-select
		v-if="kind === 'stunt'"
		v-model="rules"
		interface="popover"
		:label="$t(k('rules'))"
		data-testid="library-rules"
		@ion-change="theme = ''"
	>
		<ion-select-option value="">{{ $t(k('allRules')) }}</ion-select-option>
		<ion-select-option
			v-for="(name, id) in RULES"
			:key="id"
			:value="id"
		>
			{{ name }}
		</ion-select-option>
	</ion-select>
	<ion-select
		v-model="theme"
		interface="popover"
		:label="$t(k('setting'))"
		data-testid="library-theme"
	>
		<ion-select-option value="">{{ $t(k('all')) }}</ion-select-option>
		<ion-select-option
			v-for="one in themes"
			:key="one"
			:value="one"
		>
			{{ $t(k(`theme.${one}`)) }}
		</ion-select-option>
	</ion-select>

	<ul class="ideas">
		<li
			v-for="one in shown"
			:key="one.original"
		>
			<button
				type="button"
				class="idea"
				dir="auto"
				data-testid="library-idea"
				:class="{ taken: isTaken(one) }"
				:aria-pressed="isTaken(one)"
				@click="toggle(one)"
			>
				<strong class="name">{{ isTaken(one) ? '✓' : '+' }} {{ one.name }}</strong>
				<em v-if="one.skillName">{{ $t(one.skillName) }}{{ hasSkill(one.skillId!) ? ` ${rank(one) > 0 ? '+' : ''}${rank(one)}` : '' }}</em>
				<em v-else-if="one.approach">{{ $t(k(`approach.${one.approach}`)) }}</em>
				<em v-else-if="one.type">{{ $t(k(`type.${one.type}`)) }}</em>
				<span v-if="one.description">{{ one.description }}</span>
				<small>{{ one.book ?? $t(k('own')) }}</small>
			</button>
		</li>
	</ul>
	<p
		v-if="!shown.length"
		class="empty"
	>
		{{ $t(k('nothing')) }}
	</p>

	<details
		class="authors"
		data-testid="library-authors"
	>
		<summary>{{ $t(k('authors')) }}</summary>
		<p>{{ $t(k('changes')) }}</p>
		<p
			v-for="notice in NOTICES"
			:key="notice"
			dir="ltr"
			lang="en"
		>
			{{ notice }}
		</p>
	</details>
</template>

<style scoped>
.search {
	padding: 0;
}
.ideas {
	list-style: none;
	margin: 0.5rem 0 0;
	padding: 0;
	display: grid;
	gap: 0.75rem;
}
.idea {
	width: 100%;
	display: grid;
	gap: 0.25rem;
	padding: 1rem;
	text-align: start;
	font-size: 1rem;
	color: inherit;
	background: none;
	border: 1px solid var(--ion-color-medium);
	border-radius: 4px;
	cursor: pointer;
}
.idea.taken {
	border-color: var(--ion-color-primary);
	background: color-mix(in srgb, var(--ion-color-primary) 15%, transparent);
}
.name {
	font-size: 1.125rem;
}
.idea em,
.authors {
	font-size: 0.875rem;
}
.idea small {
	opacity: 0.7;
}
.empty {
	text-align: center;
	opacity: 0.7;
}
.authors {
	margin-top: 1.5rem;
	overflow-wrap: anywhere;
}
</style>
