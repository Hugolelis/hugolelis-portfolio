import type { CSSProperties } from 'react'
import { Closing } from '../components/Closing'
import { Reveal } from '../components/Reveal'
import { Timeline } from '../components/Timeline'
import { stack } from '../data'
import { useApp } from '../context/AppContext'
import { interests } from '../i18n'

// cada bloco da página: coluna de 680px, com o mesmo espaço entre eles
const block = 'mb-[4.5rem] w-[min(680px,100%)] text-left'
const label = 'mb-6 flex items-baseline text-[1.05rem] leading-[normal] font-semibold tracking-[-.02em] text-fg'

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
      <section className="mx-auto max-w-[680px]">
        <Reveal>
          <div className="text-center">
            <span className="mt-[clamp(44px,8vw,72px)] mb-[26px] block font-mono text-[.72rem] leading-[normal] tracking-[.22em] text-accent uppercase max-[560px]:mb-[18px] max-[560px]:[@media(max-height:700px)]:mb-3">{t.about}</span>
            <h1 className="mx-auto mb-11 max-w-[26ch] text-[length:clamp(1.6rem,3.2vw,2.3rem)] leading-[1.12] font-light tracking-[-.035em] text-balance">{t.aboutTitle}</h1>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mb-[4.5rem]">
            <p className="max-w-[60ch] text-[1.05rem] leading-[1.8] text-[color-mix(in_srgb,var(--fg)_80%,var(--bg))]">{t.aboutText}</p>
          </div>
        </Reveal>
        <Reveal>
        <section className={block}>
          <h2 className={label}>{t.interestsLabel}</h2>
          <ul className="chips">
            {list.map((i, n) => <li key={i} className="chip" style={{ '--k': n } as CSSProperties}>{i}</li>)}
          </ul>
        </section>
        </Reveal>
        <Reveal>
        <section className={block}>
          <h2 className={label}>{t.stackLabel}</h2>
          {/* uma linha por grupo: dá para varrer o que ele usa em cada camada sem ler as dez etiquetas */}
          <dl className="flex flex-col gap-[.9rem]">
            {groups.map(g => (
              <div key={g.label} className="grid grid-cols-[170px_1fr] items-center gap-x-4 gap-y-2 max-[560px]:grid-cols-1">
                <dt className="font-mono text-[.72rem] leading-[normal] tracking-[.06em] text-mute uppercase">{g.label}</dt>
                <dd><ul className="chips">{g.items.map((x, n) => <li key={x} className="chip" style={{ '--k': n } as CSSProperties}>{x}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        </section>
        </Reveal>
        <Timeline />
        <Closing tight />
      </section>
    </div>
  )
}
