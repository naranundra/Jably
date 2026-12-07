import { useTranslation } from 'react-i18next'

const SOCIAL = [
  ['Instagram', 'https://www.instagram.com/ktag.official/'],
  ['Facebook', 'https://www.facebook.com/p/K-Tag-61565031760153/'],
  ['LinkedIn', 'https://www.linkedin.com/company/jably-official/'],
]

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="bg-slate-900 text-sm text-slate-300">
      <div className="mx-auto flex max-w-[1160px] flex-wrap justify-between gap-8 px-5 py-12">
        <div className="flex max-w-sm flex-col items-start gap-3">
          <span className="rounded-lg bg-white px-3 py-1.5"><img src="/images/jably.svg" alt="JABLY" className="h-10 w-22 object-contain" /></span>
          <strong className="text-white">JABLY</strong>
          <p>{t('footer')}</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <strong className="text-white">{t('contactTitle')}</strong>
          <a href="mailto:contact@jably.co.kr">contact@jably.co.kr</a>
          <a href="tel:+827043480150">+82 70-4348-0150</a>
          <span>{t('address')}</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <strong className="text-white">SNS</strong>
          {SOCIAL.map(([name, href]) => <a key={name} href={href} target="_blank" rel="noreferrer">{name}</a>)}
        </div>
      </div>
      <div className="border-t border-slate-700 p-4 pb-24 text-center text-xs">© 2026 JABLY. All rights reserved.</div>
    </footer>
  )
}
