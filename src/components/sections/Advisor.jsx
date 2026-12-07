import { useTranslation } from 'react-i18next'
import SelectField from '@/components/SelectField'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { SCHOOLS } from '@/data/schools'
import { useStored } from '@/hooks/useStored'
import { matchSchools } from '@/lib/match'
import { cn } from '@/lib/utils'

const LEVELS = [['high', 'bg-primary text-white'], ['mid', 'bg-accent text-accent-foreground'], ['low', 'bg-slate-200 text-slate-700']]
const TOPIK = ['—', 'TOPIK 1', 'TOPIK 2', 'TOPIK 3', 'TOPIK 4', 'TOPIK 5', 'TOPIK 6']

export default function Advisor() {
  const { t, i18n } = useTranslation()
  const [form, setForm] = useStored('advisor', { gpa: '80', topik: '3', major: '1', note: '', done: false })
  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }))
  const gpa = Number(form.gpa)
  const valid = form.gpa !== '' && gpa >= 0 && gpa <= 100

  return (
    <section id="ai" className="scroll-mt-28 lg:scroll-mt-16 bg-blue-950 text-white">
      <div className="mx-auto max-w-[1160px] px-5 py-20">
        <div className="mb-8 max-w-2xl">
          <span className="text-sm font-bold text-purple-300">{t('aiKicker')}</span>
          <h2 className="mt-1 mb-2 text-3xl font-bold">{t('aiTitle')}</h2>
          <p className="text-slate-300">{t('aiSub')}</p>
        </div>
        <div className="flex flex-wrap items-start gap-6">
          <Card className="min-w-0 flex-[1_1_320px] px-6">
            <form className="grid gap-4" onSubmit={(e) => { e.preventDefault(); set('done')(true) }}>
              <div className="grid gap-2">
                <Label htmlFor="gpa">{t('fGpa')}</Label>
                <Input id="gpa" type="number" min="0" max="100" step="0.1" required className="h-11" value={form.gpa} onChange={(e) => set('gpa')(e.target.value)} />
              </div>
              <SelectField label={t('fTopik')} value={form.topik} onChange={set('topik')} options={TOPIK} />
              <SelectField label={t('fMajor')} value={form.major} onChange={set('major')} options={t('majors', { returnObjects: true })} />
              <div className="grid gap-2">
                <Label htmlFor="note">{t('fNote')}</Label>
                <Textarea id="note" rows={3} placeholder={t('fNotePh')} value={form.note} onChange={(e) => set('note')(e.target.value)} />
              </div>
              <Button type="submit" className="h-12 bg-brand-purple font-bold hover:bg-brand-purple/90">{t('analyze')}</Button>
            </form>
          </Card>
          <div aria-live="polite" className="flex min-w-0 flex-[999_1_320px] flex-col gap-3 rounded-xl bg-white/5 p-6 shadow-2xl">
            {form.done && valid ? (
              <>
                <h3 className="font-bold">{t('resultTitle')}</h3>
                {matchSchools(SCHOOLS, gpa, Number(form.topik)).map(({ school, rank }) => (
                  <div key={school.logo} className="flex items-center gap-3.5 rounded-lg bg-white px-4 py-3 text-foreground">
                    <img src={school.logo} alt="" className="size-11 flex-none object-contain" />
                    <span className="min-w-0 flex-1 text-sm font-semibold">{school[i18n.language]}</span>
                    <span className={cn('flex-none rounded-full px-2.5 py-0.5 text-xs font-bold', LEVELS[rank][1])}>{t(LEVELS[rank][0])}</span>
                  </div>
                ))}
              </>
            ) : (
              <p className="py-20 text-center text-slate-300">{t('aiEmpty')}</p>
            )}
            <p className="text-xs text-slate-300">{t('disclaimer')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
