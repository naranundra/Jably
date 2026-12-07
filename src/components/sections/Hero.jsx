import { useTranslation } from 'react-i18next'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const NUMBERS = ['33', '39', '6', '17K+']

export default function Hero() {
  const { t } = useTranslation()
  const labels = t('stats', { returnObjects: true })
  return (
    <section id="about" className="scroll-mt-28 lg:scroll-mt-16 bg-blue-50">
      <div className="mx-auto flex max-w-[1160px] flex-wrap items-center gap-12 px-5 py-16">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col items-start gap-5">
          <Badge className="bg-accent px-3.5 py-1 text-[13px] font-bold text-accent-foreground">{t('badge')}</Badge>
          <h1 className="text-[clamp(34px,4.6vw,56px)] leading-tight font-extrabold tracking-tight">
            {t('h1a')} <span className="text-primary">{t('h1b')}</span>
          </h1>
          <p className="max-w-lg text-[17px] text-muted-foreground">{t('intro')}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild className="h-12 px-6"><a href="#ai">{t('heroAi')}</a></Button>
            <Button asChild variant="outline" className="h-12 border-input px-6"><a href="#contact">{t('cta')}</a></Button>
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_320px]">
          <img src="/images/consult.jpg" alt={t('photoAlt')} className="aspect-4/3 w-full rounded-2xl border-b-8 border-b-brand-purple object-cover" />
        </div>
      </div>
      <div className="mx-auto grid max-w-[1160px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4 px-5 pb-14">
        {NUMBERS.map((n, i) => (
          <Card key={n} className="gap-0 px-6 py-5 shadow-soft">
            <div className="text-3xl font-extrabold text-primary">{n}</div>
            <div className="text-sm text-muted-foreground">{labels[i]}</div>
          </Card>
        ))}
      </div>
    </section>
  )
}
