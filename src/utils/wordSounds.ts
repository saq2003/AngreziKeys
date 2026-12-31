/**
 * AngreziKeys: no remote pronunciation service.
 *
 * The original downloaded each sentence word's audio from a remote
 * dictionary service (Youdao). This replacement keeps
 * every export and signature used by `sentenceVoice.ts`, `useExampleReader`
 * and `useReadAloud`, but reads with the browser's speechSynthesis voice
 * (`@/utils/systemVoice`) instead. Nothing leaves the device except
 * whatever the browser's own (possibly online) voice service does — the
 * same caveat as all speechSynthesis use in this app; `systemVoice`
 * already prefers local voices.
 *
 * Behaviour notes vs. the original:
 * - `playText` speaks the whole text as one utterance instead of chaining
 *   per-word clips (better prosody; `onEnd(true)` on start-finish,
 *   `onEnd(false)` if no voice could read it).
 * - `playWord`'s `onSettled(hasSound)` now reports whether a system voice
 *   for the language exists and started, which is what `sentenceVoice`
 *   uses to decide the 'words'/'unavailable' mode.
 * - Preloading is a no-op: there is nothing to download.
 */
import { getSpokenWords } from './spokenWords'
import { hasVoice, speakText, stopSpeaking, unlockVoice } from './systemVoice'
import type { LanguageType } from '@/typings'

type PlayOptions = { volume: number; rate: number; isBritish: boolean }

const LOCALES: Partial<Record<LanguageType, string>> = {
  zh: 'zh-CN',
  ja: 'ja-JP',
  romaji: 'ja-JP',
  de: 'de-DE',
  fr: 'fr-FR',
  es: 'es-ES',
  it: 'it-IT',
  pt: 'pt-PT',
  kk: 'kk-KZ',
  hapin: 'ru-RU',
  id: 'id-ID',
  ko: 'ko-KR',
  ru: 'ru-RU',
}

let language: LanguageType = 'en'
export function setWordLanguage(next: LanguageType) {
  language = next
}

const getLocale = (isBritish: boolean) => LOCALES[language] ?? (isBritish ? 'en-GB' : 'en-US')

/** Makes the browser ready to speak without a key or a click. To be called during the first key or click. */
export function unlockWordSounds() {
  unlockVoice()
}

/** Nothing to preload: the system voice needs no download. Kept for callers. */
export function preloadWords(_sentence: string, _isBritish: boolean) {}

export const hasLoadedWords = () => hasVoice(getLocale(false)) !== false

let playId = 0

export function stopWord() {
  playId += 1
  stopSpeaking()
}

/** Plays a word of a sentence. `onSettled` tells whether a voice could read it. */
export function playWord(word: string, options: PlayOptions, onSettled: (hasSound: boolean) => void) {
  const parts = getSpokenWords(word, language)
  if (parts.length === 0) return onSettled(false)
  speak(parts.join(' '), options, onSettled)
}

/** Plays all words of a text. `onEnd` tells whether there was any sound, unless something else was played before the end. */
export function playText(text: string, options: PlayOptions, onEnd: (hasSound: boolean) => void) {
  speak(text, options, onEnd)
}

function speak(text: string, { volume, rate, isBritish }: PlayOptions, onDone: (hasSound: boolean) => void) {
  playId += 1
  const id = playId
  const locale = getLocale(isBritish)
  if (hasVoice(locale) === false) return onDone(false)
  let settled = false
  const settle = (hasSound: boolean) => {
    if (settled || playId !== id) return
    settled = true
    onDone(hasSound)
  }
  speakText(text, {
    volume,
    rate,
    locale,
    onStart: () => settle(true),
    onEnd: () => settle(true),
    onFailure: () => settle(false),
    onStop: () => settle(false),
  })
}

export function unloadWords() {
  stopWord()
}
