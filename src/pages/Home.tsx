import { useEffect, useState } from 'react'
import { Books } from '../components/Books'
import { Closing } from '../components/Closing'
import { GithubIcon } from '../components/icons'
import { HeroNet } from '../components/HeroNet'
import { Link } from '../components/Link'
import { PdfModal } from '../components/PdfModal'
import { Certificates } from './Certificates'
import { Projects } from './Projects'
import { useApp } from '../context/AppContext'

export function Home() {
  const { t, lang } = useApp()
  // a entrada palavra a palavra só vale na abertura. Trocar de idioma encerra a entrada na hora:
  // as palavras são novas (outra quantidade), e com a entrada ainda ativa elas animavam de novo
  const [intro, setIntro] = useState(true)
  const [introLang, setIntroLang] = useState(lang)
  const [cvOpen, setCvOpen] = useState(false)
  if (lang !== introLang) { setIntroLang(lang); setIntro(false) }
  useEffect(() => { const id = setTimeout(() => setIntro(false), 2600); return () => clearTimeout(id) }, [])
  let i = 0
  // cada palavra entra em sequência; a segunda frase fica em tom mais suave
  const words = (s: string, cls?: string) =>
    s.split(' ').map((w, n, all) => <span key={i} className={cls ? `w ${cls}` : 'w'} style={{ '--i': i++ } as React.CSSProperties}>{w}{n < all.length - 1 && ' '}</span>) // sem espaço no fim, senão a linha fica fora do centro
  return (
    <>
    <section className="home">
      <HeroNet />
      <h1 className={intro ? 'intro' : undefined} aria-label={`${t.h1a} ${t.h1b}`}>
        <span aria-hidden="true">
          <span className="ph">{words(t.h1a)}</span>
          <span className="ph">{words(t.h1b, 'dim')}</span>
        </span>
      </h1>
      <p className="by" style={{ '--d': 8 } as React.CSSProperties}>Hugo Lelis</p>
      {/* o que faço em uma linha e os dois atalhos que um recrutador procura primeiro */}
      <p className="pitch" style={{ '--d': 9 } as React.CSSProperties}>{t.pitch}</p>
      <div className="cta" style={{ '--d': 10 } as React.CSSProperties}>
        <button type="button" className="btn solid" onClick={() => setCvOpen(true)}>{t.cv}</button>
        <Link to="/sobre" className="btn ghost">{t.about}</Link>
        <a className="btn ghost" href="https://github.com/Hugolelis" target="_blank" rel="noreferrer"><GithubIcon size={16} />GitHub</a>
      </div>
      <button className="scrolldown" style={{ '--d': 11 } as React.CSSProperties} aria-label={t.scrollDown} title={t.scrollDown}
        onClick={e => e.currentTarget.parentElement?.nextElementSibling?.scrollIntoView({ behavior: 'smooth' })}>
        <i aria-hidden="true" />
      </button>
    </section>
    <Projects />
    <Certificates />
    <div className="page"><section className="narrow shelfhome"><Books /></section></div>
    <div className="page"><Closing /></div>
    {cvOpen && <PdfModal name={t.cv} issuer="Hugo de Lelis" file="/Hugolelis_cv.pdf" onClose={() => setCvOpen(false)} />}
    </>
  )
}
