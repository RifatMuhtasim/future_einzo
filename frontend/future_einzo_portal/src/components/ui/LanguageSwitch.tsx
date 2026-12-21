import type { Locale } from '../../api/types'
import { useI18n } from '../../i18n/I18nContext'
import { cx } from './cx'

const OPTIONS: { value: Locale; label: string; lang: string }[] = [
  { value: 'bn', label: 'বাংলা', lang: 'bn' },
  { value: 'en', label: 'English', lang: 'en' },
]

/** বাংলা / English segmented switch. Each label is in its own language (and
 * marked with lang) so a visitor can always find theirs. */
export function LanguageSwitch({ tone = 'light', className }: { tone?: 'light' | 'dark'; className?: string }) {
  const { locale, setLocale, t } = useI18n()
  return (
    <div
      role="group"
      aria-label={t.common.language}
      className={cx(
        'inline-flex shrink-0 rounded-lg p-0.5',
        tone === 'light' ? 'bg-surface-muted ring-1 ring-line' : 'bg-white/10 ring-1 ring-white/20',
        className,
      )}
    >
      {OPTIONS.map((option) => {
        const active = locale === option.value
        return (
          <button
            key={option.value}
            type="button"
            lang={option.lang}
            aria-pressed={active}
            onClick={() => setLocale(option.value)}
            className={cx(
              'min-h-8 rounded-md px-2.5 text-sm font-medium transition-colors',
              tone === 'light'
                ? active
                  ? 'bg-surface text-ink shadow-xs'
                  : 'text-ink-muted hover:text-ink'
                : active
                  ? 'bg-white text-ink'
                  : 'text-white/85 hover:text-white',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
