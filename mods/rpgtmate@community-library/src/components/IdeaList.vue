<script setup lang="ts">
import { computed, inject, ref, type Ref } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Character, FateContext } from '@fate-app/mod-types'
import { IonSearchbar, IonSelect, IonSelectOption } from '@ionic/vue'
import { getIdeas, NOTICES, type Idea, type Kind } from '../library'

const { kind, character } = defineProps<{ kind: Kind; character: Character }>()
const emit = defineEmits<{ add: [idea: Idea] }>()

const { locale } = useI18n()
const context = inject<Ref<FateContext>>('context')!
const text = ref('')
const theme = ref('')

const skills = computed(() => context.value.shared['sonder@core-skills']?.skills)
const rank = (idea: Idea) => (idea.skillId && character.skills?.[idea.skillId]) || 0
const taken = computed(() => new Set((kind === 'aspect' ? character.aspects : character.stunts)?.map(one => one.name)))
const isTaken = (idea: Idea) => taken.value.has(idea.name) || taken.value.has(idea.original)

/** Stunts only for skills that this character can have (the app cannot show a stunt of an unknown skill), the best skills first. */
const usable = computed(() =>
	getIdeas(kind, locale.value)
		.filter(one => !one.skillId || skills.value?.has(one.skillId))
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
		:placeholder="$t('rpgtmate@community-library.search')"
		data-testid="library-search"
	/>
	<ion-select
		v-model="theme"
		interface="popover"
		:label="$t('rpgtmate@community-library.setting')"
		data-testid="library-theme"
	>
		<ion-select-option value="">{{ $t('rpgtmate@community-library.all') }}</ion-select-option>
		<ion-select-option
			v-for="one in themes"
			:key="one"
			:value="one"
		>
			{{ $t(`rpgtmate@community-library.theme.${one}`) }}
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
				:disabled="isTaken(one)"
				@click="emit('add', one)"
			>
				<strong class="name">{{ isTaken(one) ? '✓' : '+' }} {{ one.name }}</strong>
				<em v-if="one.skillId">{{ $t(skills!.get(one.skillId)!.name) }} {{ rank(one) > 0 ? `+${rank(one)}` : rank(one) }}</em>
				<em v-else-if="one.type">{{ $t(`rpgtmate@community-library.type.${one.type}`) }}</em>
				<span v-if="one.description">{{ one.description }}</span>
				<small>{{ one.book ?? $t('rpgtmate@community-library.own') }}</small>
			</button>
		</li>
	</ul>
	<p
		v-if="!shown.length"
		class="empty"
	>
		{{ $t('rpgtmate@community-library.nothing') }}
	</p>

	<details
		class="authors"
		data-testid="library-authors"
	>
		<summary>{{ $t('rpgtmate@community-library.authors') }}</summary>
		<p>{{ $t('rpgtmate@community-library.changes') }}</p>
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
.idea:disabled {
	opacity: 0.5;
	cursor: default;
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
