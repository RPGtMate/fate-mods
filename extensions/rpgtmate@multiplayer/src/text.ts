import { shallowRef } from 'vue'
import type { Composer } from 'vue-i18n'
import type en from '../translations/en.json'

const MOD = 'rpgtmate@multiplayer'
export type Key = Exclude<keyof typeof en, 'names' | 'description'>
type Name = keyof (typeof en)['names']

/** The app's own translator, taken when the page is drawn for the first time. */
const i18n = shallowRef<Pick<Composer, 't' | 'te' | 'locale'>>()
export const useTranslator = (given: Pick<Composer, 't' | 'te' | 'locale'>) => void (i18n.value = given)

const known = (key: string) => !!i18n.value && (i18n.value.te(key) || i18n.value.te(key, 'en'))
export const t = (key: Key, ...parts: (string | number)[]) => i18n.value?.t(`${MOD}.${key}`, parts) ?? key
/** A word of the rules. */
export const tr = (name: Name) => i18n.value?.t(`${MOD}.names.${name}`) ?? name
export const nameKey = (name: Name) => `${MOD}.names.${name}`
/** What another phone or mod calls something: a translation key, or simply a name. */
export const label = (text: string) => (known(text) ? i18n.value!.t(text) : text)
export const why = (prefix: 'refused' | 'link', code: string) => (known(`${MOD}.${prefix}_${code}`) ? t(`${prefix}_${code}` as Key) : code)
export const lang = () => i18n.value?.locale.value ?? 'en'
export const rtl = () => ['ar', 'fa', 'he'].includes(lang())

const NAMES: Record<string, [string[], string[]]> = {
	ru: [['Сонный', 'Храбрый', 'Тайный', 'Липкий', 'Грозный', 'Лунный', 'Мятый', 'Бодрый', 'Хитрый', 'Пушистый'], ['Пельмень', 'Кабачок', 'Барсук', 'Чайник', 'Дракон', 'Огурец', 'Тапок', 'Енот', 'Пончик', 'Хомяк']],
	en: [['Sleepy', 'Brave', 'Secret', 'Sticky', 'Mighty', 'Lunar', 'Crumpled', 'Cheerful', 'Sly', 'Fluffy'], ['Dumpling', 'Turnip', 'Badger', 'Teapot', 'Dragon', 'Pickle', 'Slipper', 'Raccoon', 'Donut', 'Hamster']]
}
const pick = (from: string[]) => from[Math.floor(Math.random() * from.length)]!
/** Two funny words. Only Russian and English have adjectives; elsewhere two different nouns need no agreement. */
export function funnyName(): string {
	const pair = NAMES[lang()]
	if (pair) return pair.map(pick).join(' ')
	const words = t('funny').split(','), first = pick(words)
	return `${first} ${pick(words.filter(w => w !== first))}`
}
