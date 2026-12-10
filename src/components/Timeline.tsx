import { useApp } from '../context/AppContext'
import { timeline } from '../data'
import type { TimelineEntry } from '../types'

// os dados vêm do mais novo para o mais antigo; a lista lê de cima para baixo como trajetória
const ordered = [...timeline].reverse()

// linha do tempo vertical: um marcador por entrada (cheio enquanto está em andamento) com período, tipo e texto ao lado.
// O que fez e as tecnologias aparecem direto, sem abrir/fechar (só nas entradas que têm isso)
function Item({ entry }: { entry: TimelineEntry }) {
  const { t, lang } = useApp()
  const details = entry.details?.[lang] ?? []
  const skills = entry.skills ?? []
  const category = { work: t.tlWork, education: t.tlEducation, competition: t.tlCompetition }[entry.category]
  return (
    <li className={`tl-item${entry.current ? ' current' : ''}`}>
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
        {details.length > 0 && <ul className="tl-more">{details.map(l => <li key={l}>{l}</li>)}</ul>}
        {skills.length > 0 && <ul className="tl-skills">{skills.map(s => <li key={s} className="chip">{s}</li>)}</ul>}
      </div>
    </li>
  )
}

export function Timeline() {
  const { t } = useApp()
  return (
    <section className="tl">
      <h2 className="label"><span>{t.tlTitle}</span><span className="n">{ordered.length}</span></h2>
      <ol className="tl-list">
        {ordered.map(e => <Item key={e.id} entry={e} />)}
      </ol>
    </section>
  )
}
