import { useTranslation } from 'react-i18next'
import { SCHOOLS } from '@/data/schools'

export default function Schools() {
  const { t, i18n } = useTranslation()
  return (
    <section id="schools" className="scroll-mt-28 lg:scroll-mt-16 overflow-hidden py-16">
      <div className="mb-6 px-5 text-center">
        <h2 className="text-3xl font-bold">{t('schoolsTitle')}</h2>
        <p className="mt-2 text-muted-foreground">{t('schoolsSub')}</p>
      </div>
      <div className="flex w-max animate-marquee pt-2 pb-7 hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} className={'flex gap-4 pr-4 motion-reduce:flex-wrap motion-reduce:justify-center' + (copy ? ' motion-reduce:hidden' : '')}>
            {SCHOOLS.map((s) => (
              <li key={s.logo} className="flex w-48 flex-none flex-col items-center gap-2.5 rounded-xl border bg-card px-3 py-4 shadow-soft">
                <img src={s.logo} alt="" className="h-16 w-30 object-contain" />
                <span className="text-center text-[13px] font-semibold">{s[i18n.language]}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
