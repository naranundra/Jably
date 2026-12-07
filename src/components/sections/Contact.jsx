import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { submitLead } from '@/lib/leads'

export default function Contact() {
  const { t, i18n } = useTranslation()
  const [status, setStatus] = useState('idle') // idle | sending | sent | local | error

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const result = await submitLead({ ...Object.fromEntries(new FormData(form)), lang: i18n.language })
      form.reset()
      setStatus(result)
    } catch {
      setStatus('error') // keep what the visitor typed so they can retry
    }
  }

  const message = { sent: 'sentOk', local: 'sent', error: 'sendError' }[status]

  return (
    <section id="contact" className="scroll-mt-28 bg-purple-800 text-white lg:scroll-mt-16">
      <div className="mx-auto flex max-w-[1160px] flex-wrap items-center gap-8 px-5 py-16">
        <div className="min-w-0 flex-[1_1_320px]">
          <h2 className="mb-2 text-3xl font-bold">{t('ctaTitle')}</h2>
          <p className="text-purple-100">{t('ctaSub')}</p>
        </div>
        <form onSubmit={submit} className="grid min-w-0 flex-[1_1_320px] gap-2.5">
          <Input name="name" required maxLength={100} autoComplete="name" aria-label={t('name')} placeholder={t('name')} className="h-12 bg-white text-foreground" />
          <Input name="phone" type="tel" required maxLength={30} autoComplete="tel" aria-label={t('phone')} placeholder={t('phone')} className="h-12 bg-white text-foreground" />
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <Button type="submit" disabled={status === 'sending'} className="h-13 bg-white text-base font-bold text-purple-800 hover:bg-purple-50">
            {t(status === 'sending' ? 'sending' : 'cta')}
          </Button>
          <p className="text-xs text-purple-100">{t('privacy')}</p>
          <p role="status" className="text-sm font-semibold">{message && t(message)}</p>
        </form>
      </div>
    </section>
  )
}
