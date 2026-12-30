import type { FateExtensionHost } from '@fate-app/mod-types'

export type Medium = 'wifi' | 'bluetooth'
/** `text`: only of a message, which is JSON with the channel and the data. */
export type PhoneEvent = { type: string; medium: Medium; id?: string; name?: string; code?: string; text?: string; on?: boolean; error?: string; address?: string }
type At = { medium: Medium; id: string }
/** The app's own part in Java, `NearbyPlugin.java` (docs/NEARBY.md). Nothing is searched for, announced or opened until `start`. */
type Phones = {
	start(options: { medium: Medium; name: string; visible: boolean }): Promise<void>
	stop(options: { medium: Medium }): Promise<void>
	connect(options: At): Promise<void>
	accept(options: At): Promise<void>
	disconnect(options: At): Promise<void>
	send(options: At & { text: string }): Promise<void>
	addListener(event: 'event', listener: (event: PhoneEvent) => void): Promise<unknown>
}

let plugin: Phones | undefined
const listeners = new Set<(event: PhoneEvent) => void>()

/** Undefined where the app has no such part: on the web, on an iPhone and in an app without it. Single play works there too. */
export const phones = () => plugin
export function usePhones(host: FateExtensionHost): void {
	// The browser tests put a make-believe plugin in its place, to run several phones on one computer.
	plugin = (globalThis as { fakeNearby?: Phones }).fakeNearby ?? host.native<Phones>('Nearby')
	void plugin?.addListener('event', event => {
		for (const listener of listeners) listener(event)
	})
}
export function listen(listener: (event: PhoneEvent) => void): () => void {
	listeners.add(listener)
	return () => void listeners.delete(listener)
}
