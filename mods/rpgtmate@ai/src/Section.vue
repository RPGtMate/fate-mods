<script setup lang="ts">
import { computed } from 'vue'
import { SheetSection, type Character } from '@fate-app/mod-types'
import { k, tools } from './state'
import Tools from './Tools.vue'

const character = defineModel<Character>({ required: true })
const any = computed(() => tools.value.some(tool => tool.place === 'sheet'))
</script>

<template>
	<!-- Without a mod that does something for characters there is nothing to show. -->
	<SheetSection
		v-if="any"
		:title="$t(k('title'))"
	>
		<Tools
			v-model="character"
			place="sheet"
		/>
	</SheetSection>
</template>
