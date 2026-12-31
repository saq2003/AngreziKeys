import { readIndex, register } from './customDictionaryIndex'
import type { Dictionary, DictionaryResource } from '@/typings/index'
import { calcChapterCount, splitChapters } from '@/utils'

// AngreziKeys is IELTS-focused only. Non-IELTS and Chinese dictionaries were removed.
export const dictionaryResources: DictionaryResource[] = [
  {
    id: 'angrezikeys-ielts-part1',
    name: 'AngreziKeys IELTS Part 1',
    description: 'IELTS words part 1 of 5, Hindi + Hinglish meaning, simple English and example',
    category: 'IELTS',
    tags: ['IELTS', 'Hindi', 'Hinglish'],
    url: '/dicts/angrezikeys-ielts-part1.json',
    length: 4000,
    language: 'en',
    languageCategory: 'en',
  },
  {
    id: 'angrezikeys-ielts-part2',
    name: 'AngreziKeys IELTS Part 2',
    description: 'IELTS words part 2 of 5, Hindi + Hinglish meaning, simple English and example',
    category: 'IELTS',
    tags: ['IELTS', 'Hindi', 'Hinglish'],
    url: '/dicts/angrezikeys-ielts-part2.json',
    length: 4000,
    language: 'en',
    languageCategory: 'en',
  },
  {
    id: 'angrezikeys-ielts-part3',
    name: 'AngreziKeys IELTS Part 3',
    description: 'IELTS words part 3 of 5, Hindi + Hinglish meaning, simple English and example',
    category: 'IELTS',
    tags: ['IELTS', 'Hindi', 'Hinglish'],
    url: '/dicts/angrezikeys-ielts-part3.json',
    length: 4000,
    language: 'en',
    languageCategory: 'en',
  },
  {
    id: 'angrezikeys-ielts-part4',
    name: 'AngreziKeys IELTS Part 4',
    description: 'IELTS words part 4 of 5, Hindi + Hinglish meaning, simple English and example',
    category: 'IELTS',
    tags: ['IELTS', 'Hindi', 'Hinglish'],
    url: '/dicts/angrezikeys-ielts-part4.json',
    length: 3575,
    language: 'en',
    languageCategory: 'en',
  },
  {
    id: 'angrezikeys-ielts-part5',
    name: 'AngreziKeys IELTS Part 5',
    description: 'IELTS words part 5 of 5, Hindi + Hinglish meaning, simple English and example',
    category: 'IELTS',
    tags: ['IELTS', 'Hindi', 'Hinglish'],
    url: '/dicts/angrezikeys-ielts-part5.json',
    length: 4125,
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
