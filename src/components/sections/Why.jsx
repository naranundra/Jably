import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/card'

export default function Why() {
  const { t } = useTranslation()
  return (
    <section id="why" className="mx-auto max-w-[1160px] scroll-mt-28 lg:scroll-mt-16 px-5 py-20">
      <h2 className="mb-8 text-center text-3xl font-bold">{t('whyTitle')}</h2>
      <img src="/images/band.jpg" alt={t('photoAlt')} className="mb-8 h-64 w-full rounded-2xl object-cover" />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
        {t('whys', { returnObjects: true }).map(([title, text], i) => (
          <Card key={i} className="gap-2 bg-slate-50 px-6 shadow-soft">
            <div className="mb-2 h-1.5 w-8 rounded-full bg-brand-purple" />
            <h3 className="text-lg font-bold">{title}</h3>
            <p className="text-sm text-muted-foreground">{text}</p>
          </Card>
        ))}
      </div>
    </section>
  )
}
