import { useTranslation } from 'react-i18next'
import SelectField from '@/components/SelectField'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { DORM, LIVING, RENT, TUITION } from '@/data/budget'
import { useStored } from '@/hooks/useStored'

const won = (n) => '₩' + n.toLocaleString('en-US')

export default function Budget() {
  const { t } = useTranslation()
  const [form, setForm] = useStored('budget', { program: '0', housing: '1', living: '0', rate: '2.5' })
  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }))
  const list = (key) => t('budget.' + key, { returnObjects: true })
  const housing = Number(form.housing)
  const lines = [
    ['tuition', TUITION[Number(form.program)] * 2],
    ...(housing < DORM.length ? [['dorm', DORM[housing] * 2], ['breaks', RENT * 4]] : [['rent', RENT * 12]]),
    ['life', LIVING[Number(form.living)] * 12],
  ]
  const total = lines.reduce((sum, [, value]) => sum + value, 0)

  return (
    <section id="budget" className="scroll-mt-28 lg:scroll-mt-16 bg-purple-50">
      <div className="mx-auto max-w-[1160px] px-5 py-20">
        <div className="mb-8 text-center">
          <h2 className="mb-2 text-3xl font-bold">{t('budget.title')}</h2>
          <p className="text-muted-foreground">{t('budget.sub')}</p>
        </div>
        <div className="flex flex-wrap items-start gap-6">
          <Card className="min-w-0 flex-[1_1_320px] gap-4 px-6 shadow-soft">
            <SelectField label={t('budget.fProgram')} value={form.program} onChange={set('program')} options={list('programs')} />
            <SelectField label={t('budget.fHousing')} value={form.housing} onChange={set('housing')} options={list('housings')} />
            <SelectField label={t('budget.fLiving')} value={form.living} onChange={set('living')} options={list('livings')} />
            <div className="grid gap-2">
              <Label htmlFor="rate">{t('budget.fRate')}</Label>
              <Input id="rate" type="number" min="0" step="0.01" className="h-11" value={form.rate} onChange={(e) => set('rate')(e.target.value)} />
            </div>
          </Card>
          <Card aria-live="polite" className="min-w-0 flex-[999_1_320px] gap-3 px-6 shadow-soft">
            {lines.map(([key, value]) => (
              <div key={key} className="flex flex-wrap justify-between gap-2">
                <span className="text-muted-foreground">{t('budget.' + key)}</span>
                <span className="font-semibold">{won(value)}</span>
              </div>
            ))}
            <div className="mt-2 rounded-lg bg-purple-800 p-5 text-white">
              <div className="text-sm text-purple-100">{t('budget.total')}</div>
              <div className="text-4xl font-extrabold">{won(total)}</div>
              <div className="text-lg font-semibold">≈ {Math.round(total * Math.max(0, Number(form.rate) || 0)).toLocaleString('en-US')} ₮</div>
            </div>
            <p className="text-xs text-muted-foreground">{t('budget.note')}</p>
          </Card>
        </div>
      </div>
    </section>
  )
}
