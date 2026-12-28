import type { Component } from 'vue'
import type { Character, FateContext } from '@fate-app/mod-types'

/** What this extension gives to the mods that have it in their `dependencies`: `const ai = host.use<Ai>('rpgtmate@ai')`. */

export type AiRequest = {
	system: string
	prompt: string
	/** JSON Schema of the answer, with an object at the top. Keep it small: models on a phone get it too. */
	schema: Record<string, unknown>
	maxTokens: number
	temperature: number
	signal: AbortSignal
}

/** Known reasons have a text for the user; anything else is shown as it is. */
export const REASONS = ['setup', 'offline', 'key', 'limit', 'credit', 'busy', 'answer', 'memory', 'model'] as const
export type AiReason = (typeof REASONS)[number]

/** Where answers come from. */
export type AiProvider = {
	id: string
	/** Translation keys, complete with the id of the mod. */
	name: string
	about: string
	/** Can it answer now? Read inside a `computed`, so use reactive state. */
	ready(): boolean
	/** Its part of the AI page. */
	settings: Component
	/** The answer as JSON text. Throws `ai.error(reason)`. */
	ask(request: AiRequest): Promise<string>
}

/** Something the AI has proposed. Nothing changes until the user takes it. */
export type AiDraft = {
	title: string
	text?: string
	/** Small print, such as a skill or a source. */
	note?: string
	/** The user may correct the title and the text before taking it. */
	editable?: boolean
	/** Gets the draft with the corrections. `character` is the live one of the sheet; undefined for a tool of the game. */
	take(draft: AiDraft, character: Character | undefined): void | Promise<void>
}

export type AiField = { id: string; label: string; hint?: string; options?: { value: string; label: string }[] }

export type AiWork = {
	/** A copy: changes go through the drafts. */
	character?: Character
	/** What its mods have put into the context of the sheet. */
	context?: FateContext
	/** The filled-in fields. */
	values: Record<string, string>
	locale: string
	/** The character in a few lines of plain text, for a prompt. */
	about: string
	/** Translates a key. */
	t(key: string, values?: Record<string, unknown>): string
	/** Asks the chosen AI. The answer fits the schema. Everything that is to be read by people comes in the language of the app. */
	ask<T>(request: { task: string; schema: Record<string, unknown>; maxTokens?: number; temperature?: number }): Promise<T>
}

/** One thing the AI can do. It needs no page of its own: the extension shows the button, the fields and the drafts. */
export type AiTool = {
	id: string
	title: string
	icon: string
	/** `sheet`: on the character sheet. `game`: where an extension for games shows `ai.Tools`. */
	place: 'sheet' | 'game'
	/** Not shown when false. */
	fits?(character: Character): boolean
	fields?(work: Pick<AiWork, 'character' | 'context' | 't'>): AiField[]
	run(work: AiWork): Promise<AiDraft[]>
}

export type Ai = {
	addProvider(provider: AiProvider): void
	addTool(tool: AiTool): void
	error(reason: AiReason): Error
	/** The buttons of all tools of a place: `<component :is="ai.Tools" place="game" />`. */
	Tools: Component
}
