import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { TOP_BY_MAJOR } from '@/data/schools'
import { useStored } from '@/hooks/useStored'
import { replyKey } from '@/lib/chat'
import { cn } from '@/lib/utils'

// Scripted answers (no AI API). The log stores keys so it re-translates on language change.
export default function Chatbot() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [log, setLog] = useStored('chat', [])
  const logRef = useRef(null)

  useEffect(() => {
    const box = logRef.current
    const last = box?.lastElementChild
    if (last) box.scrollTop += last.getBoundingClientRect().top - box.getBoundingClientRect().top - 12
  }, [log, open])

  const majors = t('majors', { returnObjects: true })
  const label = (key) => (key[0] === 'm' ? majors[Number(key[1])] : t('chat.' + key))
  const answer = (key) => {
    if (key === 'sch') return t('chat.schText')
    if (key === 'prep') return t('chat.prepText')
    if (key === 'other') return t('chat.hello')
    if (key === 'fallback') return t('chat.fallback')
    const i = Number(key[1])
    const rows = TOP_BY_MAJOR[i].map((s, n) => `${n + 1}. ${s[i18n.language]}${s.partner ? ' ★' : ''}`)
    return `${majors[i]} ${t('chat.majorTop')}\n\n${rows.join('\n')}\n\n${t('chat.partner')}\n${t('chat.majorNote')}`
  }
  const ask = (key, text) => setLog((l) => [...l, { me: true, key, text }, { me: false, key }])
  const submit = (e) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return
    ask(replyKey(text), text)
    setDraft('')
  }

  const messages = [{ me: false, key: 'other' }, ...log]
  const last = messages[messages.length - 1].key
  const chips = [...(last === 'other' ? ['m0', 'm1', 'm2', 'm3', 'm4'] : ['other']), 'sch', 'prep']

  return (
    <div className="fixed right-4 bottom-24 z-50 flex flex-col items-end gap-3">
      {open && (
        <div role="dialog" aria-label={t('chat.title')} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
          className="flex h-[min(560px,calc(100dvh-180px))] w-[min(380px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl bg-card shadow-2xl">
          <div className="flex items-center justify-between gap-2 bg-primary py-3 pr-3 pl-4 text-white">
            <div>
              <div className="text-[15px] font-bold">{t('chat.title')}</div>
              <div className="text-xs text-blue-100">{t('chat.sub')}</div>
            </div>
            <Button variant="ghost" size="icon" className="size-11 text-white hover:bg-white/10 hover:text-white" aria-label={t('chat.close')} onClick={() => setOpen(false)}><X /></Button>
          </div>
          <div ref={logRef} aria-live="polite" className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto bg-slate-50 p-4">
            {messages.map((m, i) => (
              <div key={i} className={cn('max-w-[90%] rounded-xl px-3.5 py-2.5 text-sm whitespace-pre-line shadow-xs', m.me ? 'self-end bg-primary text-white' : 'self-start bg-white')}>
                {m.me ? m.text || label(m.key) : answer(m.key)}
              </div>
            ))}
          </div>
          <div className="flex max-h-32 flex-wrap gap-1.5 overflow-y-auto px-3 py-2.5">
            {chips.map((key) => (
              <button key={key} type="button" onClick={() => ask(key)} className="min-h-9 rounded-full bg-accent px-3 text-xs font-semibold text-accent-foreground">{label(key)}</button>
            ))}
          </div>
          <form onSubmit={submit} className="flex gap-2 px-3 pb-3">
            <Input autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} aria-label={t('chat.placeholder')} placeholder={t('chat.placeholder')} className="h-11" />
            <Button type="submit" className="h-11">{t('chat.send')}</Button>
          </form>
        </div>
      )}
      <Button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="h-14 rounded-full bg-brand-purple px-6 text-[15px] font-bold shadow-xl hover:bg-brand-purple/90">{t('chat.open')}</Button>
    </div>
  )
}
