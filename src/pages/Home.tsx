import { useEffect, useState } from 'react'
import { Books } from '../components/Books'
import { Blog } from './Blog'
import { Certificates } from './Certificates'
import { Projects } from './Projects'
import { useApp } from '../context/AppContext'

export function Home() {
  const { t } = useApp()
  // a entrada palavra a palavra só vale na abertura; depois disso, trocar de idioma não reanima a frase
  const [intro, setIntro] = useState(true)
  useEffect(() => { const id = setTimeout(() => setIntro(false), 2600); return () => clearTimeout(id) }, [])
  let i = 0
  // cada palavra entra em sequência; a segunda frase fica em tom mais suave
  const words = (s: string, cls?: string) =>
    s.split(' ').map((w, n, all) => <span key={i} className={cls ? `w ${cls}` : 'w'} style={{ '--i': i++ } as React.CSSProperties}>{w}{n < all.length - 1 && ' '}</span>) // sem espaço no fim, senão a linha fica fora do centro
  return (
    <>
    <section className="home">
      <p className="eyebrow">{t.role}</p>
      <h1 className={intro ? 'intro' : undefined} aria-label={`${t.h1a} ${t.h1b}`}>
        <span aria-hidden="true">
          <span className="ph">{words(t.h1a)}</span>
          <span className="ph">{words(t.h1b, 'dim')}</span>
        </span>
      </h1>
      <p className="by" style={{ '--d': 8 } as React.CSSProperties}>Hugo Lelis</p>
      <button className="scrolldown" style={{ '--d': 9 } as React.CSSProperties} aria-label={t.scrollDown} title={t.scrollDown}
        onClick={e => e.currentTarget.parentElement?.nextElementSibling?.scrollIntoView({ behavior: 'smooth' })}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
      </button>
    </section>
    <Projects compact />
    <Certificates compact />
    <Blog compact />
    <div className="page"><section className="narrow about shelfhome"><Books /></section></div>
    </>
  )
}
