import atomWithSafeStorage from './atomWithSafeStorage'
import { readStoredValue } from './readStoredValue'
import { safeStorage } from '@/utils/safeStorage'
import type { WritableAtom } from 'jotai'
import { atom } from 'jotai'
import type { RESET } from 'jotai/vanilla/utils/constants'

type SetStateActionWithReset<Value> = Value | typeof RESET | ((prev: Value) => Value | typeof RESET)

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/**
 * A saved config that is not an object (`null`, an array, a string from an old
 * version or a restored backup), or whose fields have the wrong type, falls
 * back to the defaults field by field instead of crashing the page.
 */
function sanitizeConfig<T extends Record<string, unknown>>(config: unknown, defaultValue: T): T {
  if (!isPlainObject(config)) return defaultValue
  let isChanged = false
  const clean: Record<string, unknown> = { ...config }
  for (const key of Object.keys(defaultValue)) {
    const value = config[key]
    const fallback = defaultValue[key]
    const isUsable =
      value !== undefined &&
      typeof value === typeof fallback &&
      Array.isArray(value) === Array.isArray(fallback) &&
      (typeof fallback !== 'number' || Number.isFinite(value as number))
    if (!isUsable) {
      clean[key] = fallback
      isChanged = true
    }
  }
  return isChanged ? (clean as T) : (config as T)
}

export default function atomForConfig<T extends Record<string, unknown>>(
  key: string,
  defaultValue: T,
): WritableAtom<T, [SetStateActionWithReset<T>], void> {
  const storageAtom = atomWithSafeStorage(key, readStoredValue(key, defaultValue))
  return atom((get) => {
    const config = get(storageAtom)
    const newConfig = sanitizeConfig(config, defaultValue)

    if (newConfig !== config) {
      const jsonString = JSON.stringify(newConfig)
      safeStorage.setItem(key, jsonString)
    }

    return newConfig
  }, storageAtom.write)
}
