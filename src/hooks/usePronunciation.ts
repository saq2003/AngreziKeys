/**
 * AngreziKeys: no remote pronunciation service.
 *
 * The original fetched every word's audio from a remote dictionary
 * service (Youdao), leaking each practiced word (and the user's IP) to
 * it, and only used the browser's speechSynthesis
 * as a fallback for some languages. Now:
 *
 * 1. Languages whose sounds are already bundled with the site
 *    (`public/sounds/<lang>/`, see SITE_SOUND_LANGUAGES, plus pt-br and the
 *    Russian stress twins) keep playing those local files — no network.
 * 2. Everything else (including English uk/us, the AngreziKeys main path)
 *    is read by the browser's own speechSynthesis voice via
 *    `@/utils/systemVoice`, which was already the fallback engine.
 * 3. If a bundled file is missing/fails, speechSynthesis is the fallback.
 *
 * Public API is unchanged: `prepareVoice`, `speakWord`,
 * `generateWordSoundSrc`, `getTwinSoundSrc`, default
 * `usePronunciationSound`, and `usePreloadPronunciationSound` keep their
 * names, signatures and return shape. `generateWordSoundSrc` now returns
 * only a same-origin path or '' (meaning: use the system voice).
 *
 * Speech-only variant: if bundled mp3s are ever dropped too, make
 * `generateWordSoundSrc` and `getTwinSoundSrc` return '' unconditionally;
 * the hook then speaks every word and nothing else changes.
 */
import { useStableCallback } from './useStableCallback'
import { type WordSource, useWordAccent } from './useWordAccent'
import { pronunciationConfigAtom, pronunciationIsOpenAtom } from '@/store'
import type { PronunciationType } from '@/typings'
import { kanaReading } from '@/utils/kana'
import { SITE_SOUND_LANGUAGES, toSoundFile, toSpoken, toTwin } from '@/utils/spokenWord'
import { hasVoice, speakText, stopSpeaking, unlockVoice } from '@/utils/systemVoice'
import { Howl } from 'howler'
import { useAtomValue } from 'jotai'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

/** The system voice that reads words of each pronunciation type. */
const VOICE_LOCALES: Record<PronunciationType, string> = {
  uk: 'en-GB',
  us: 'en-US',
  romaji: 'ja-JP',
  zh: 'zh-CN',
  ja: 'ja-JP',
  de: 'de-DE',
  fr: 'fr-FR',
  es: 'es-ES',
  it: 'it-IT',
  // The dictionary has the spelling of Portugal. The voices of Brazil sound different.
  pt: 'pt-PT',
  'pt-br': 'pt-BR',
  // As before (the old service had no Kazakh): Russian reads hapin/kk closest.
  // kk keeps its own locale so a real Kazakh voice is used when present.
  hapin: 'ru-RU',
  kk: 'kk-KZ',
  id: 'id-ID',
  ko: 'ko-KR',
  ru: 'ru-RU',
}

/** The voice locale for this type, or undefined if the browser has no such voice. */
const getVoiceLocale = (type: PronunciationType) => {
  const locale = VOICE_LOCALES[type]
  return locale && hasVoice(locale) !== false ? locale : undefined
}

type VoiceOptions = Omit<Parameters<typeof speakText>[1], 'locale'>

/** For a click on a word that may have to wait for its voice. */
export const prepareVoice = (type: PronunciationType) => void (getVoiceLocale(type) && unlockVoice())

/** Reads the word with a voice of the system. Returns false if there is none for its language. */
export function speakWord(word: string, type: PronunciationType, options: VoiceOptions, notation?: string): boolean {
  const locale = getVoiceLocale(type)
  if (!locale) return false
  const cleaned = toSpoken(word, type)
  if (!cleaned) return false
  // A Japanese voice reads kana, not romaji.
  const text = type === 'romaji' ? kanaReading(cleaned, notation) : cleaned
  speakText(text, { ...options, locale })
  return true
}

/** The address of a sound that is on this site. */
const getOwnSound = (spoken: string, type: string) => `${import.meta.env.BASE_URL}sounds/${type}/${toSoundFile(spoken)}`

/**
 * The bundled sound for this word, or '' when the system voice should read
 * it. Never returns a remote URL.
 */
export function generateWordSoundSrc(word: string, pronunciation: PronunciationType, _notation?: string): string {
  const cleaned = toSpoken(word, pronunciation)
  if (!cleaned) return ''
  if (pronunciation === 'pt-br' || SITE_SOUND_LANGUAGES.has(pronunciation)) {
    return getOwnSound(cleaned, pronunciation)
  }
  return ''
}

/** The sound of this site for a word whose letters can be read in two ways, or nothing for other words. */
export function getTwinSoundSrc(type: PronunciationType, notation?: string): string {
  const twin = toTwin(type, notation)
  return twin ? getOwnSound(twin, 'ru') : ''
}

/**
 * `canUsePreloaded` is for the word in practice only. Elsewhere, it would take the sound away from that word.
 * `source` is for words that may be on show while another dictionary is practiced, or that come from several ones.
 * `isPaused` is for a break in the practice of the word. It ends a reading, also one that still waits for its sound. A user
 * who asks for the word during the break hears it once, even when words are repeated.
 */
export default function usePronunciationSound(
  word: string,
  isLoop?: boolean,
  notation?: string,
  canUsePreloaded = false,
  source?: WordSource,
  isPaused = false,
) {
  const pronunciationConfig = useAtomValue(pronunciationConfigAtom)
  const type = useWordAccent(source)
  const loop = !isPaused && (typeof isLoop === 'boolean' ? isLoop : pronunciationConfig.isLoop)
  const loopRef = useRef(loop)
  loopRef.current = loop
  const [isPlaying, setIsPlaying] = useState(false)
  const [speechFailed, setSpeechFailed] = useState(false)

  // Only a bundled file, if this language has them; '' means system voice.
  const src = useMemo(
    () => (word ? getTwinSoundSrc(type, notation) || generateWordSoundSrc(word, type, notation) : ''),
    [word, type, notation],
  )
  const voiceLocale = getVoiceLocale(type)

  const [sound, setSound] = useState<Howl | null>(null)
  const soundRef = useRef<Howl | null>(null)
  /** The bundled file failed; the system voice reads the word instead. */
  const localFailedRef = useRef(false)
  /** Read the word as soon as its bundled sound is there. */
  const isWantedRef = useRef(false)
  /** The reading by the voice that goes on now. Another word on the page can cut it off. */
  const readingRef = useRef<object | null>(null)
  const latestRef = useRef(pronunciationConfig)
  latestRef.current = pronunciationConfig

  const stopVoice = useCallback(() => {
    if (!readingRef.current) return
    readingRef.current = null
    stopSpeaking()
    setIsPlaying(false)
  }, [])

  // It stays the same, so that `play` changes with the sound only: whoever waits for the sound plays it then.
  const speak = useStableCallback(() => {
    const { volume, rate } = latestRef.current
    const reading = {}
    readingRef.current = reading
    const onStopped = () => {
      if (readingRef.current !== reading) return
      readingRef.current = null
      setIsPlaying(false)
    }
    const hasFound = speakWord(
      word,
      type,
      {
        volume,
        rate,
        onStart: () => {
          setSpeechFailed(false)
          setIsPlaying(true)
        },
        onEnd: () => {
          onStopped()
          if (loopRef.current) speak()
        },
        onFailure: () => {
          onStopped()
          setSpeechFailed(true)
        },
        onStop: onStopped,
      },
      notation,
    )
    if (!hasFound) {
      onStopped()
      if (word) setSpeechFailed(true)
    }
  })

  useEffect(() => {
    localFailedRef.current = false
    isWantedRef.current = false
    setSpeechFailed(false)
    if (!src) {
      soundRef.current = null
      setSound(null)
      return
    }
    const howl = (canUsePreloaded && takePreloadedSound(src)) || new Howl({ src: [src], html5: true, format: ['mp3'] })
    soundRef.current = howl
    howl.on('play', () => setIsPlaying(true))
    howl.on('end', () => {
      setIsPlaying(false)
      if (loopRef.current && !localFailedRef.current) howl.play()
    })
    howl.on('pause', () => setIsPlaying(false))
    howl.on('stop', () => setIsPlaying(false))
    howl.on('load', () => {
      if (!isWantedRef.current) return
      isWantedRef.current = false
      howl.play()
    })
    howl.on('loaderror', () => {
      // No bundled sound for this word: the system voice reads it.
      localFailedRef.current = true
      if (!isWantedRef.current) return
      isWantedRef.current = false
      speak()
    })
    setSound(howl)
    return () => {
      stopVoice()
      howl.off()
      howl.unload()
      if (soundRef.current === howl) soundRef.current = null
      setSound(null)
      setIsPlaying(false)
    }
    // `speak` is stable; settings are applied to the sound below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src])

  useEffect(() => {
    if (!voiceLocale) return
    window.addEventListener('touchend', unlockVoice, { once: true, capture: true })
    return () => window.removeEventListener('touchend', unlockVoice, { capture: true })
  }, [voiceLocale])

  useEffect(() => {
    sound?.volume(pronunciationConfig.volume)
    sound?.rate(pronunciationConfig.rate)
  }, [pronunciationConfig.volume, pronunciationConfig.rate, sound])

  const play = useCallback(() => {
    if (!word) return
    const howl = soundRef.current
    if (howl && !localFailedRef.current) {
      stopVoice()
      if (howl.state() === 'loaded') {
        if (!howl.playing()) howl.play()
      } else {
        // Play when loaded; if loading fails, the loaderror handler speaks.
        isWantedRef.current = true
        if (howl.state() === 'unloaded') howl.load()
      }
      return
    }
    speak()
  }, [word, speak, stopVoice])

  const stop = useCallback(() => {
    isWantedRef.current = false
    stopVoice()
    const howl = soundRef.current
    if (howl && howl.state() !== 'unloaded' && howl.playing()) howl.stop()
    setIsPlaying(false)
  }, [stopVoice])

  useEffect(() => {
    if (isPaused) stop()
  }, [isPaused, stop])

  /** When the practice begins or goes on. The user may have asked for the word just before, and a second reading would echo it. */
  const playUnlessPlaying = useCallback(() => {
    if (readingRef.current || soundRef.current?.playing()) return
    play()
  }, [play])

  /**
   * Reads the word once more, for a mistake. A reading that is still going on, or still loading, is not cut off:
   * several mistakes in a row would only play the beginning again and again. Returns whether it has been read.
   */
  const playAgain = useCallback(() => {
    if (!word || readingRef.current) return false
    const howl = soundRef.current
    if (howl && !localFailedRef.current && (howl.playing() || howl.state() === 'loading')) return false
    play()
    return true
  }, [word, play])

  const isLoaded = useCallback(() => {
    if (!word) return false
    const howl = soundRef.current
    if (howl && !localFailedRef.current) return howl.state() === 'loaded'
    return getVoiceLocale(type) !== undefined
  }, [word, type])

  const hasFailed = speechFailed || (!!word && !src && !voiceLocale)
  const reload = useCallback(() => {
    setSpeechFailed(false)
    const howl = soundRef.current
    if (howl && !localFailedRef.current && howl.state() === 'unloaded') howl.load()
    else play()
  }, [play])

  return {
    play,
    playUnlessPlaying,
    playAgain,
    stop,
    isPlaying,
    isLoaded,
    hasFailed,
    reload,
    isReady: !!word && (sound !== null || voiceLocale !== undefined),
  }
}

/** The bundled sound of the next word, loaded ahead so it plays without a delay. System-voice words need no preload. */
let preloaded: { src: string; howl: Howl } | null = null

function discardPreloadedSound() {
  preloaded?.howl.unload()
  preloaded = null
}

/** Hands the sound over. From then on, the caller unloads it. */
function takePreloadedSound(src: string): Howl | null {
  if (preloaded?.src !== src) return null
  const { howl } = preloaded
  preloaded = null
  return howl
}

export function usePreloadPronunciationSound(
  word: string | undefined,
  notation: string | undefined,
  isTyping: boolean,
  source?: WordSource,
) {
  const type = useWordAccent(source)
  const isOpen = useAtomValue(pronunciationIsOpenAtom)
  const src = word && isOpen ? getTwinSoundSrc(type, notation) || generateWordSoundSrc(word, type, notation) : ''

  useEffect(() => {
    if (!src) discardPreloadedSound()
    else if (isTyping && preloaded?.src !== src) {
      discardPreloadedSound()
      preloaded = { src, howl: new Howl({ src: [src], html5: true, format: ['mp3'] }) }
    }
  }, [src, isTyping])

  useEffect(() => discardPreloadedSound, [])
}
