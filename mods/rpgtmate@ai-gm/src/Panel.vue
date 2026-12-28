<script setup lang="ts">
import { ai } from './tool'
</script>

<template>
	<component
		:is="ai.Tools"
		place="game"
	/>
</template>
