import type { CSSProperties } from 'react'
import { Closing } from '../components/Closing'
import { Reveal } from '../components/Reveal'
import { Timeline } from '../components/Timeline'
import { stack } from '../data'
import { useApp } from '../context/AppContext'
import { interests } from '../i18n'

export function About() {
  const { t, lang } = useApp()
  const list = interests[lang]
  const groups = [
    { label: t.stackLang, items: stack.languages },
    { label: t.stackDb, items: stack.databases },
    { label: t.stackInfra, items: stack.infra },
  ]
  return (
    <div className="page">
      <section className="narrow about">
        <Reveal>
          <div className="head">
            <span className="eyebrow">{t.about}</span>
            <h1 className="title">{t.aboutTitle}</h1>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="about-bio">
            <img className="avatar" src="/avatar.jpg" alt="Hugo Lelis" />
            <p className="about-text">{t.aboutText}</p>
          </div>
        </Reveal>
        <Reveal>
        <section className="tl">
          <h2 className="label">{t.interestsLabel}</h2>
          <ul className="chips">
            {list.map((i, n) => <li key={i} className="chip" style={{ '--k': n } as CSSProperties}>{i}</li>)}
          </ul>
        </section>
        </Reveal>
        <Reveal>
        <section className="tl">
          <h2 className="label">{t.stackLabel}</h2>
          {/* uma linha por grupo: dá para varrer o que ele usa em cada camada sem ler as dez etiquetas */}
          <dl className="stack">
            {groups.map(g => (
              <div key={g.label}>
                <dt>{g.label}</dt>
                <dd><ul className="chips">{g.items.map((x, n) => <li key={x} className="chip" style={{ '--k': n } as CSSProperties}>{x}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        </section>
        </Reveal>
        <Timeline />
        <Closing />
      </section>
    </div>
  )
}
