import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/card'

// Cards appear one by one on the way down and hide again on the way back up.
function useScrollReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const list = ref.current
    const items = [...list.children]
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.intersectionRatio >= 0.35 && !e.target.dataset.shown).forEach((e, i) => {
        e.target.style.transitionDelay = `${i * 200}ms`
        e.target.dataset.shown = 'true'
      })
      entries.filter((e) => !e.isIntersecting && e.boundingClientRect.top > 0 && e.target.dataset.shown).reverse().forEach((e, i) => {
        e.target.style.transitionDelay = `${i * 120}ms`
        delete e.target.dataset.shown
      })
    }, { threshold: [0, 0.35] })
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])
  return ref
}

export default function Process() {
  const { t } = useTranslation()
  const ref = useScrollReveal()
  return (
    <section id="process" className="mx-auto max-w-[1160px] scroll-mt-28 lg:scroll-mt-16 px-5 py-20">
      <h2 className="mb-8 text-center text-3xl font-bold">{t('processTitle')}</h2>
      <ol ref={ref} className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
        {t('steps', { returnObjects: true }).map(([title, text], i) => (
          <li key={i} className="translate-y-12 opacity-0 transition-[opacity,translate] duration-600 data-shown:translate-y-0 data-shown:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none">
            <Card className="h-full gap-2.5 px-6 shadow-soft">
              <span className="flex size-10 items-center justify-center rounded-full bg-primary font-bold text-white">{i + 1}</span>
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="text-sm text-muted-foreground">{text}</p>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  )
}
