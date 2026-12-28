type Schema = { type?: string; enum?: unknown[]; properties?: Record<string, Schema>; required?: string[]; items?: Schema; minItems?: number; maxItems?: number }

/** The JSON object in an answer, also when the model has put something around it. */
export function cleaned(text: string): unknown {
	const plain = text.replace(/<think>[\s\S]*?<\/think>/g, '')
	const from = plain.indexOf('{')
	const to = plain.lastIndexOf('}')
	try {
		return from < 0 ? undefined : JSON.parse(plain.slice(from, to + 1))
	} catch {
		return undefined
	}
}

/** The small part of JSON Schema that the tools use. Not every service keeps to a schema, so each answer is checked. */
export function fits(value: unknown, schema: Schema): boolean {
	if (schema.enum && !schema.enum.includes(value)) return false
	switch (schema.type) {
		case 'object': {
			if (!value || typeof value !== 'object' || Array.isArray(value)) return false
			const given = value as Record<string, unknown>
			return (schema.required ?? []).every(key => key in given) && Object.entries(schema.properties ?? {}).every(([key, one]) => !(key in given) || fits(given[key], one))
		}
		case 'array':
			return Array.isArray(value) && value.length >= (schema.minItems ?? 0) && value.length <= (schema.maxItems ?? Infinity) && value.every(one => fits(one, schema.items ?? {}))
		case 'string':
			return typeof value === 'string' && !!value.trim()
		case 'integer':
			return Number.isInteger(value)
		case 'boolean':
			return typeof value === 'boolean'
		default:
			return true
	}
}
