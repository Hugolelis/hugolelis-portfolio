import { useState } from 'react'
import { useParams } from '@tanstack/react-router'
import { Banner } from '../components/Banner'
import { Gallery } from '../components/Gallery'
import { Link } from '../components/Link'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { GithubIcon } from '../components/icons'
import { useApp } from '../context/AppContext'
import { projects } from '../data'
import { projectSlug } from '../utils/projectSlug'
import type { Project as ProjectType } from '../types'

// até 4 outros projetos, em ordem aleatória (Fisher-Yates); sorteado uma vez por visita à página
function pickOthers(current: ProjectType | undefined) {
  const pool = projects.filter(p => p !== current)
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, 4)
}

export function Project() {
  const { slug } = useParams({ strict: false })
  const { t, lang } = useApp()
  const project = projects.find(p => projectSlug(p) === slug)
  const [others] = useState(() => pickOthers(project))

  if (!project) {
    return (
      <div className="page">
        <p className="mt-12 mb-[3.25rem] max-w-[46ch] text-[.95rem] leading-[1.6] text-mute">{t.notFound}</p>
      </div>
    )
  }

  return (
    <div className="page">
      <section className="mx-auto max-w-[680px]">
        {/* topo da página: entra em sequência ao abrir; as seções de baixo animam ao rolar */}
        <div className="rise">
          <Link to="/#projetos" className="group mt-7 inline-flex items-center gap-2 text-[14px] text-mute transition-colors duration-200 hover:text-fg"><span className="transition-transform duration-200 group-hover:-translate-x-[3px]" aria-hidden="true">←</span> {t.back}</Link>
          <span className="mt-[22px] mb-3 block font-mono text-[.75rem] leading-[normal] tracking-[.12em] text-accent uppercase">{project.type} · {project.year}</span>
          <h1 className="mb-2 text-[length:clamp(2.2rem,6vw,3.25rem)] leading-[1.1] font-light tracking-[-.04em]">{project.title[lang]}</h1>
          <span className="font-mono text-[.8rem] leading-[normal] text-mute">{project.tag}</span>
        </div>
        <div className="rise d1 mt-6 flex max-w-[62ch] flex-col gap-[.6rem] text-[1.02rem] leading-[1.7] text-mute">{project.description[lang].map(l => <p key={l}>{l}</p>)}</div>
        {project.link && (
          <div className="rise d2 mt-7 flex flex-wrap gap-3">
            <a className="btn btn-solid min-h-[46px] w-auto px-[1.4rem]" href={project.link} target="_blank" rel="noreferrer">
              <GithubIcon size={16} /> {t.viewCode}
            </a>
          </div>
        )}
        {project.images?.length
          ? <Gallery images={project.images} title={project.title[lang]} />
          : <div className="rise d3 relative mt-12 flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[10px] border border-line bg-surface p-4"><Banner text={project.banner?.[lang] ?? project.type} /></div>}

        <div className="mt-14"><Reveal>
          <h2 className="mb-[.85rem] font-mono text-[.72rem] leading-[normal] tracking-[.08em] text-accent uppercase">{t.problem}</h2>
          <p className="max-w-[62ch] text-[.98rem] leading-[1.75] text-mute">{project.caseStudy.problem[lang]}</p>
        </Reveal></div>

        <div className="mt-14"><Reveal>
          <h2 className="mb-[.85rem] font-mono text-[.72rem] leading-[normal] tracking-[.08em] text-accent uppercase">{t.decision}</h2>
          <p className="max-w-[62ch] text-[.98rem] leading-[1.75] text-mute">{project.caseStudy.decision[lang]}</p>
          <ul className="mt-6 flex flex-wrap gap-[.6rem]">{project.caseStudy.facts.map(f => <li key={f} className="rounded-md border border-line bg-[color-mix(in_srgb,var(--mute)_10%,transparent)] px-[.8rem] py-[.35rem] font-mono text-[.72rem] leading-[normal] text-mute">{f}</li>)}</ul>
        </Reveal></div>

        <div className="mt-14"><Reveal>
          <h2 className="mb-[.85rem] font-mono text-[.72rem] leading-[normal] tracking-[.08em] text-accent uppercase">{t.features}</h2>
          <ul className="flex flex-col">
            {project.features[lang].map(item => {
              const [lead, ...rest] = item.split(': ')
              return <li key={item} className="grid grid-cols-[minmax(0,200px)_1fr] gap-6 border-t border-line py-[.9rem] text-[.92rem] leading-[1.6] last:border-b max-[640px]:grid-cols-1 max-[640px]:gap-[.2rem]"><strong className="font-medium">{lead}</strong><span className="text-mute">{rest.join(': ')}</span></li>
            })}
          </ul>
        </Reveal></div>

        <section className="mt-20 border-t border-line pt-10">
          <Reveal><h2 className="mb-7 text-center font-mono text-[.72rem] leading-[normal] tracking-[.08em] text-accent uppercase">{t.others}</h2></Reveal>
          <ul className="mx-auto grid max-w-[680px] grid-cols-2 gap-x-6 gap-y-10 max-[640px]:grid-cols-1">
            {others.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
          </ul>
        </section>
      </section>
    </div>
  )
}
