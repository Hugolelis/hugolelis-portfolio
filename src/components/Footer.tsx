import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { pages } from '../data'
import { ArrowIcon } from './icons'
import { Link } from './Link'
import { Mark } from './Mark'
import { PdfModal } from './PdfModal'
import { Roll } from './Roll'

const out = { target: '_blank', rel: 'noreferrer' }
const mail = 'hugodelelis05@gmail.com'

// fim de todas as páginas, um painel sempre escuro que espelha a abertura da home: a frase grande e o H, que lá se abre com a rolagem e aqui se monta.
// O PDF fica fora do painel para abrir no tema da página
export function Footer() {
  const { t } = useApp()
  const [cvOpen, setCvOpen] = useState(false)
  return (
    <footer id="contato" className="mt-(--gap) scroll-mt-16">
      <div data-theme="dark" data-scroll className="foot bg-bg text-fg">
        <div className="wrap pt-[clamp(72px,8vw,120px)]">
          <div className="grid items-center gap-x-8 gap-y-14 min-[640px]:grid-cols-[1fr_164px] min-[900px]:grid-cols-4">
            <div className="min-[900px]:col-span-3">
              <h2 data-scroll className="max-w-[15em] text-[length:clamp(2rem,4.4vw,4rem)] leading-[1.1] font-[450] tracking-[-.035em] text-balance"><span className="ink">{t.contactText}</span></h2>
              <a data-scroll href={`mailto:${mail}`} className="show group mt-10 inline-flex items-center gap-3 text-[length:clamp(1.25rem,2.2vw,1.75rem)] leading-[1.3] tracking-[-.02em] [--stage:var(--mute)]">
                <Roll text={mail} /><ArrowIcon className="size-[.9em] transition-transform duration-500 group-hover:translate-x-1.5" />
              </a>
            </div>
            <Mark className="w-full max-w-[164px] min-[900px]:max-w-none" />
          </div>
          <div data-scroll className="rule mt-[clamp(64px,7vw,104px)] grid grid-cols-2 gap-x-8 gap-y-10 pt-7 pb-[clamp(48px,5vw,72px)] text-[.9375rem] min-[900px]:grid-cols-4">
            <nav className="show" aria-label={t.pages}>
              <p className="text-mute">{t.pages}</p>
              <ul className="mt-2 grid gap-1">{pages.map(p => <li key={p.to}><Link to={p.to} className="link">{t[p.key]}</Link></li>)}</ul>
            </nav>
            <div className="show [--i:1]">
              <p className="text-mute">{t.social}</p>
              <ul className="mt-2 grid gap-1">
                <li><a className="link" href="https://www.linkedin.com/in/hugolelis/" {...out}>LinkedIn<ArrowIcon className="-rotate-45" /></a></li>
                <li><a className="link" href="https://github.com/Hugolelis" {...out}>GitHub<ArrowIcon className="-rotate-45" /></a></li>
              </ul>
            </div>
            <div className="show [--i:2]">
              <p className="text-mute">{t.cv}</p>
              <button type="button" className="link mt-2" onClick={() => setCvOpen(true)}>{t.viewPdf}</button>
            </div>
            <button type="button" className="show link self-end justify-self-end whitespace-nowrap [--i:3]" onClick={() => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' })}>{t.toTop}<ArrowIcon className="-rotate-90" /></button>
          </div>
          <div data-scroll className="rule flex flex-wrap justify-between gap-x-8 gap-y-1 py-6 text-[.875rem] text-mute">
            <span>© {new Date().getFullYear()} Hugo Lelis</span>
            <span>{t.built}</span>
          </div>
        </div>
      </div>
      {cvOpen && <PdfModal name={t.cv} issuer="Hugo de Lelis" file="/Hugolelis_cv.pdf" onClose={() => setCvOpen(false)} />}
    </footer>
  )
}
