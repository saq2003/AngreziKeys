import { useTranslation } from 'react-i18next'

/** What this site is, in one line or two. */
export default function Slogan() {
  const { t } = useTranslation()
  return <span className="text-balance break-keep">{t('about.slogan')}</span>
}
