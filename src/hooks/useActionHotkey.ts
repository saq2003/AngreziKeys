import { useStableCallback } from './useStableCallback'
import { hotkeyConfigAtom } from '@/store'
import type { HotkeyAction } from '@/utils/hotkeys'
import { isBrowserReservedHotkey, isDialogOpen } from '@/utils/hotkeys'
import { useAtomValue } from 'jotai'
import { useEffect, useRef } from 'react'
import { useHotkeys } from 'react-hotkeys-hook'

/** Run the callback when the user presses the hotkey of the action. A dialog has its own hotkeys only with `isInDialog`. */
export function useActionHotkey(
  action: HotkeyAction,
  callback: (event: KeyboardEvent) => void,
  isIgnored?: (event: KeyboardEvent) => boolean,
  isInDialog = false,
) {
  const hotkey = useAtomValue(hotkeyConfigAtom)[action]
  const ignoreEventWhen = useStableCallback((event: KeyboardEvent) => (!isInDialog && isDialogOpen()) || !!isIgnored?.(event))
  useHotkeys(
    hotkey,
    callback,
    {
      // A reserved combo from a saved config can never fire; do not bind it.
      enabled: hotkey !== '' && !isBrowserReservedHotkey(hotkey),
      enableOnFormTags: true,
      preventDefault: true,
      ignoreEventWhen,
    },
    [callback],
  )
}

/** The `KeyboardEvent.key` of a hotkey token, where it differs from the token. */
const KEY_OF_TOKEN: Record<string, string> = {
  ctrl: 'control',
  space: ' ',
  comma: ',',
  period: '.',
  slash: '/',
  semicolon: ';',
  quote: "'",
  bracketleft: '[',
  bracketright: ']',
  backslash: '\\',
  backquote: '`',
  minus: '-',
  equal: '=',
}

/** Whether this keyup releases one of the hotkey's own keys (`tab`, `ctrl+j`, `ctrl+shift+arrowleft`). */
function isReleaseOf(event: KeyboardEvent, hotkey: string): boolean {
  const key = event.key.toLowerCase()
  const code = event.code.toLowerCase()
  return hotkey
    .split('+')
    .some((token) => key === (KEY_OF_TOKEN[token] ?? token) || code === token || code === `key${token}` || code === `digit${token}`)
}

/**
 * Report true while the hotkey is held, and false once any of its keys is released. Tab goes to the next control of
 * the page unless `needsTab` returns true.
 */
export function useHoldHotkey(action: HotkeyAction, onChange: (isHeld: boolean) => void, needsTab: () => boolean) {
  const isHeldRef = useRef(false)
  const heldHotkeyRef = useRef('')
  const hotkey = useAtomValue(hotkeyConfigAtom)[action]
  const hotkeyRef = useRef(hotkey)
  hotkeyRef.current = hotkey
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  useActionHotkey(
    action,
    () => {
      isHeldRef.current = true
      heldHotkeyRef.current = hotkeyRef.current
      onChangeRef.current(true)
    },
    (event) => event.key === 'Tab' && !needsTab(),
  )

  useEffect(() => {
    const release = (event?: KeyboardEvent) => {
      if (!isHeldRef.current) return
      // Another key going up is not this hotkey being released: Tab is still down.
      if (event && !isReleaseOf(event, heldHotkeyRef.current)) return
      isHeldRef.current = false
      onChangeRef.current(false)
    }
    const onKeyUp = (event: KeyboardEvent) => release(event)
    const onBlur = () => release()
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', onBlur)
    return () => {
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onBlur)
    }
  }, [])
}
