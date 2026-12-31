/**
 * AngreziKeys: telemetry removed. The original sent every promotion event to
 * both Vercel Analytics and Google
 * Analytics (`window.gtag`). This stub keeps the export and signature so
 * callers (Gallery-N DictRequest) need no change, and sends nothing.
 */
export const trackPromotionEvent = (_event: string, _properties: Record<string, string>) => {}
