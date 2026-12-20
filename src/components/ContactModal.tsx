import { useEffect, useState } from 'react'
import { useApp } from '../context/AppContext'
import { FileIcon, GithubIcon, LinkedinIcon, MailIcon } from './icons'
import { PdfModal } from './PdfModal'

const row = 'group grid w-full cursor-pointer grid-cols-[24px_1fr_auto_16px] items-center gap-4 px-1 py-[18px] text-left transition-[padding] duration-[250ms] hover:pl-4'

export function ContactModal({ onClose }: { onClose: () => void }) {
  const { t } = useApp()
  const [cvOpen, setCvOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const key = (e: KeyboardEvent) => e.key === 'Escape' && !cvOpen && onClose()
    document.addEventListener('keydown', key)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', key)
    }
  }, [onClose, cvOpen])

  const links = [
    { href: 'https://github.com/Hugolelis', icon: <GithubIcon />, name: 'GitHub', desc: t.ghd, extra: { target: '_blank', rel: 'noreferrer' } },
    { href: 'https://www.linkedin.com/in/hugolelis/', icon: <LinkedinIcon />, name: 'LinkedIn', desc: t.lid, extra: { target: '_blank', rel: 'noreferrer' } },
    { href: 'mailto:hugodelelis05@gmail.com', icon: <MailIcon />, name: t.mail, desc: t.maild, extra: {} },
    { href: '/Hugolelis_cv.pdf', icon: <FileIcon />, name: t.cv, desc: t.cvd, extra: {}, preview: true },
  ]

  return (
    <>
      <div className="overlay" onClick={onClose} role="presentation">
        <div className="modal h-auto max-h-[calc(100dvh_-_3rem)] max-w-[460px] max-[768px]:w-full" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={t.contact}>
          <div className="mhead">
            <span className="text-[.95rem]">{t.contact}</span>
            <div className="flex gap-2"><button className="mbtn" onClick={onClose} title={t.close}>✕</button></div>
          </div>
          <ul className="m-0 w-full px-6 pt-1 pb-4">
            {links.map(l => {
              const content = (
                <>
                  {l.icon}
                  <b className="text-[16px] font-medium">{l.name}</b>
                  <small className="text-[14px] text-mute">{l.desc}</small>
                  <i className="text-mute not-italic transition-[translate,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg">↗</i>
                </>
              )
              return (
                <li key={l.href} className="border-b border-line last:border-b-0">
                  {l.preview
                    ? <button type="button" className={row} onClick={() => setCvOpen(true)}>{content}</button>
                    : <a href={l.href} className={row} {...l.extra}>{content}</a>}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      {cvOpen && <PdfModal name={t.cv} issuer="Hugo de Lelis" file="/Hugolelis_cv.pdf" onClose={() => setCvOpen(false)} />}
    </>
  )
}
