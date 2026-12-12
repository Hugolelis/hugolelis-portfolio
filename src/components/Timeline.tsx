import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { useInView } from '../hooks/useInView'
import { Reveal } from './Reveal'
import { timeline } from '../data'
import { Expandable } from './Expandable'
import type { TimelineEntry } from '../types'

// linha do tempo vertical, do mais recente para o mais antigo (o cargo atual é o que quem avalia procura primeiro).
// Os detalhes (o que fez e as tecnologias) ficam atrás de "Ver detalhes"; só o cargo mais recente já abre aberto um marcador por entrada (cheio enquanto está em andamento) com período, tipo e texto ao lado.
// O que fez e as tecnologias aparecem direto, sem abrir/fechar (só nas entradas que têm isso)
function Item({ entry, defaultOpen }: { entry: TimelineEntry; defaultOpen: boolean }) {
  const { t, lang } = useApp()
  const [open, setOpen] = useState(defaultOpen)
  const { ref, inView } = useInView<HTMLLIElement>(0.1, '0px 0px -60px')
  const details = entry.details?.[lang] ?? []
  const skills = entry.skills ?? []
  const category = { work: t.tlWork, education: t.tlEducation, competition: t.tlCompetition }[entry.category]
  return (
    <li ref={ref} className={`tl-item reveal${inView ? ' in' : ''}${entry.current ? ' current' : ''}`}>
      <span className="tl-dot" aria-hidden="true" />
      <div className="tl-body">
        <div className="tl-meta">
          <span>{entry.period[lang]}</span>
          <span className="tl-cat">{category}</span>
          {entry.current && <span className="tl-now">{t.tlPresent}</span>}
        </div>
        <h3 className="tl-org">{entry.org[lang]}</h3>
        <span className="tl-role">{entry.role[lang]}</span>
        <ul className="tl-desc">{entry.description[lang].map(l => <li key={l}>{l}</li>)}</ul>
        {details.length > 0 && (
          <>
            {/* o botão fica logo abaixo do resumo e não muda de lugar: os detalhes abrem embaixo dele */}
            <button type="button" className="tl-toggle" aria-expanded={open} onClick={() => setOpen(o => !o)}>
              {open ? t.tlLess : t.tlMore}<i aria-hidden="true" />
            </button>
            <Expandable expanded={open}>
              <ul className="tl-more">{details.map(l => <li key={l}>{l}</li>)}</ul>
              {skills.length > 0 && <ul className="tl-skills">{skills.map(s => <li key={s} className="chip">{s}</li>)}</ul>}
            </Expandable>
          </>
        )}
      </div>
    </li>
  )
}

export function Timeline() {
  const { t } = useApp()
  return (
    <section className="tl">
      <Reveal><h2 className="label">{t.tlTitle}</h2></Reveal>
      <ol className="tl-list">
        {timeline.map((e, i) => <Item key={e.id} entry={e} defaultOpen={i === 0} />)}
      </ol>
    </section>
  )
}
