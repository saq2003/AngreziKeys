import { readIndex, register } from './customDictionaryIndex'
import type { Dictionary, DictionaryResource } from '@/typings/index'
import { calcChapterCount, splitChapters } from '@/utils'

// AngreziKeys is IELTS-focused only. Non-IELTS and Chinese dictionaries were removed.
export const dictionaryResources: DictionaryResource[] = [
  {
    id: 'angrezikeys-ielts',
    name: 'AngreziKeys IELTS',
    description: 'IELTS ke 3,575 important words, Hindi + Hinglish meaning, simple English aur example ke saath',
    category: 'IELTS',
    tags: ['IELTS', 'Hindi', 'Hinglish'],
    url: '/dicts/angrezikeys-ielts.json',
    length: 3575,
    language: 'en',
    languageCategory: 'en',
  },
  {
    id: 'angrezikeys-ielts-listening',
    name: 'AngreziKeys IELTS Listening',
    description: 'IELTS Listening ke liye chune hue words, Hindi + Hinglish meaning ke saath',
    category: 'IELTS',
    tags: ['IELTS', 'Listening', 'Hindi'],
    url: '/dicts/angrezikeys-ielts-listening.json',
    length: 1048,
    language: 'en',
    languageCategory: 'en',
  },
  {
    id: 'angrezikeys-ielts-reading',
    name: 'AngreziKeys IELTS Reading',
    description: 'IELTS Reading ke liye chune hue words, Hindi + Hinglish meaning ke saath',
    category: 'IELTS',
    tags: ['IELTS', 'Reading', 'Hindi'],
    url: '/dicts/angrezikeys-ielts-reading.json',
    length: 1367,
    language: 'en',
    languageCategory: 'en',
  },
]

export const dictionaries: Dictionary[] = dictionaryResources.map(({ chapters, ...resource }) => {
  const sections = chapters && splitChapters(chapters)
  return {
    ...resource,
    sections,
    chapterCount: sections?.length ?? calcChapterCount(resource.length),
  }
})

export const idDictionaryMap: Record<string, Dictionary> = Object.fromEntries(dictionaries.map((dict) => [dict.id, dict]))

register(idDictionaryMap, readIndex())
