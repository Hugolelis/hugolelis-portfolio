import { useEffect, useState } from 'react'
import { Books } from '../components/Books'
import { Certificates } from './Certificates'
import { Projects } from './Projects'
import { useApp } from '../context/AppContext'

export function Home() {
  const { t } = useApp()
  // a entrada palavra a palavra só vale na abertura; depois disso, trocar de idioma não reanima a frase
  const [intro, setIntro] = useState(true)
  useEffect(() => { const id = setTimeout(() => setIntro(false), 2600); return () => clearTimeout(id) }, [])
  // no celular o cargo vira duas linhas limpas, sem o ponto solto no fim da primeira
  const [roleA] = t.role.split(' · ')
  let i = 0
  // cada palavra entra em sequência; a segunda frase fica em tom mais suave
  const words = (s: string, cls?: string) =>
    s.split(' ').map((w, n, all) => <span key={i} className={cls ? `w ${cls}` : 'w'} style={{ '--i': i++ } as React.CSSProperties}>{w}{n < all.length - 1 && ' '}</span>) // sem espaço no fim, senão a linha fica fora do centro
  // posição do cursor para os pontos do hero acenderem em volta dele
  const spot = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <>
    <section className="home" onPointerMove={spot}>
      <p className="eyebrow role"><span>{roleA}</span><i aria-hidden="true"> · </i><span>Hugo Lelis</span></p>
      <h1 className={intro ? 'intro' : undefined} aria-label={`${t.h1a} ${t.h1b}`}>
        <span aria-hidden="true">
          <span className="ph">{words(t.h1a)}</span>
          <span className="ph">{words(t.h1b, 'dim')}</span>
        </span>
      </h1>
    </section>
    <Projects compact />
    <Certificates compact />
    <div className="page"><section className="narrow about shelfhome"><Books /></section></div>
    </>
  )
}
