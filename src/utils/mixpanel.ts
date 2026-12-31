/**
 * AngreziKeys: telemetry removed. This file keeps every export of the original
 * `src/utils/mixpanel.ts` (types, function names, signatures, hook return
 * shapes) so no caller changes, but nothing is sent anywhere: every
 * `record*` function and both uploader hooks are no-ops.
 *
 * The only real implementation left is `getUtcStringForMixpanel`, which is
 * not telemetry: callers use it as a plain UTC timestamp for a word's
 * start/end time (see WordPanel Word component), so it must keep working.
 */
import type { TypingState } from '@/pages/Typing/store/type'
import type { InfoPanelType } from '@/typings'
import type { PronunciationType } from '@/typings'
import type { WordResult } from '@/utils/clueGuess/game'
import { useCallback } from 'react'

export type openInfoPanelLocation = 'footer' | 'resultScreen'
export function recordOpenInfoPanelAction(_type: InfoPanelType, _location: openInfoPanelLocation) {}

export type shareType = 'open' | 'download' | 'copy' | 'share'
/** `style` is which of the share pictures was saved or copied. */
export function recordShareAction(_type: shareType, _style?: string) {}

export function recordMissedPracticeAction(_total: number) {}

export function recordChapterReview(_counts: { total: number; typed: number; recalled: number }) {}

export function recordAutoReviewSwitch(
  _isOpen: boolean,
  _source: 'header' | 'phone' | 'results' | 'settings',
  _isInReview = false,
) {}

export function recordFinishedText(_type: 'sentences' | 'article') {}

export function recordChapterText(_action: 'open' | 'finish') {}

export function recordClueGuess(_result: WordResult, _isDaily: boolean) {}

export type analysisType = 'open'
export function recordAnalysisAction(_type: analysisType) {}

export type errorBookType = 'open' | 'detail'
export function recordErrorBookAction(_type: errorBookType) {}

export type DonationSource = 'invite' | 'footer' | 'header' | 'resultScreen' | 'about' | 'yearReview'
export type DonationEvent = {
  action:
    | 'show'
    | 'amount'
    | 'confirm'
    | 'close'
    | 'mute'
    | 'save-card'
    | 'open-card'
    | 'open-alipay'
    | 'copy-link'
    | 'open-wechat'
    | 'save-code'
    | 'return'
  source: DonationSource
  scene?: string
  amount?: number | 'custom'
  isDefaultAmount?: boolean
  isSupporter: boolean
  reason?: string
}

export function recordDonationAction(_event: DonationEvent) {}

export type ModeInfo = {
  modeDictation: boolean
  modeListening: boolean
  modeDark: boolean
  modeShuffle: boolean

  enabledKeyboardSound: boolean
  enabledPhotonicsSymbol: boolean
  enabledSingleWordLoop: boolean

  pronunciationAuto: boolean
  pronunciationOption: PronunciationType | 'none'
}

export type WordLogUpload = ModeInfo & {
  headword: string
  timeStart: string
  timeEnd: string
  countInput: number
  countCorrect: number
  countTypo: number
  order: number
  chapter: string
  wordlist: string
}

export type ChapterLogUpload = ModeInfo & {
  chapter: string
  wordlist: string
  timeEnd: string
  duration: number
  countInput: number
  countCorrect: number
  countTypo: number
  modeAutoReview: boolean
}

export function useMixPanelWordLogUploader(_typingState: TypingState) {
  return useCallback(
    (_wordLog: { headword: string; timeStart: string; timeEnd: string; countInput: number; countCorrect: number; countTypo: number }) => {},
    [],
  )
}

export function useMixPanelChapterLogUploader(_typingState: TypingState) {
  return useCallback(() => {}, [])
}

export function recordDataAction(_action: {
  type: 'export' | 'import'
  size: number
  wordCount: number
  chapterCount: number
}) {}

/** Kept real: a UTC timestamp helper, used for word start/end times. */
export function getUtcStringForMixpanel() {
  const now = new Date()
  const isoString = now.toISOString()
  const utcString = isoString.substring(0, 19).replace('T', ' ')

  return utcString
}
