/** Each side shows that it knows the game's secret for this phone, without sending it: a false host must not be able to collect it. */
export const nonce = () => crypto.randomUUID()
export async function proof(secret: string, side: 'host' | 'phone', game: string, device: string, nonces: string[]): Promise<string> {
	const bytes = (value: string) => new TextEncoder().encode(value)
	const key = await crypto.subtle.importKey('raw', bytes(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
	const mac = await crypto.subtle.sign('HMAC', key, bytes(JSON.stringify([side, game, device, ...nonces])))
	return btoa(String.fromCharCode(...new Uint8Array(mac)))
}
