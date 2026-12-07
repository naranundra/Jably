import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const LINKS = [['about', 'navAbout'], ['schools', 'navSchools'], ['ai', 'navAi'], ['budget', 'budget.nav'], ['process', 'navProcess'], ['why', 'navWhy']]

export default function Header() {
  const { t, i18n } = useTranslation()
  return (
    <header className="sticky top-0 z-40 bg-background shadow-[0_2px_12px_rgb(15_23_42/0.08)]">
      <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-3 px-5 py-3">
        <a href="#about"><img src="/images/jably.svg" alt="JABLY" className="h-11 w-16 object-contain sm:w-24" /></a>
        <nav className="order-last flex w-full gap-6 overflow-x-auto text-sm font-medium whitespace-nowrap text-slate-700 [scrollbar-width:none] lg:order-none lg:w-auto">
          {LINKS.map(([id, key]) => <a key={id} href={'#' + id} className="hover:text-primary">{t(key)}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg bg-muted p-1">
            {['mn', 'kr'].map((lng) => (
              <button key={lng} type="button" aria-pressed={i18n.language === lng} onClick={() => i18n.changeLanguage(lng)}
                className={cn('h-9 min-w-11 rounded-md text-xs font-semibold uppercase', i18n.language === lng && 'bg-background shadow-xs')}>
                {lng}
              </button>
            ))}
          </div>
          <Button asChild className="h-11 px-3 sm:px-4"><a href="#contact">{t('cta')}</a></Button>
        </div>
      </div>
    </header>
  )
}
