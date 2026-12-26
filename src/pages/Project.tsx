import { useState, type CSSProperties } from 'react'
import { useParams } from '@tanstack/react-router'
import { Banner } from '../components/Banner'
import { Gallery } from '../components/Gallery'
import { Link } from '../components/Link'
import { ProjectCard } from '../components/ProjectCard'
import { Section } from '../components/Section'
import { NotFound } from './NotFound'
import { ArrowIcon } from '../components/icons'
import { useApp } from '../context/AppContext'
import { projects } from '../data'
import { projectSlug, shuffle } from '../helpers'
import type { Project as ProjectType } from '../types'

// três outros projetos, em ordem aleatória; sorteado uma vez por visita à página
const pickOthers = (current: ProjectType | undefined) => shuffle(projects.filter(p => p !== current)).slice(0, 3)

export function Project() {
  const { slug } = useParams({ strict: false })
  const { t, lang } = useApp()
  const project = projects.find(p => projectSlug(p) === slug)
  const [others] = useState(() => pickOthers(project))

  if (!project) return <NotFound />

  const [lead, ...more] = project.description[lang]
  return (
    <>
      <div className="rise wrap pt-8" style={{ '--stage': project.color } as CSSProperties}>
        <Link to="/#projetos" className="link text-mute"><ArrowIcon className="rotate-180" />{t.projects}</Link>
        <div className="mt-[clamp(40px,6vw,80px)] grid gap-x-8 gap-y-6 min-[900px]:grid-cols-4 min-[900px]:items-baseline">
          <h1 className="text-[length:clamp(2.25rem,3.5vw,3rem)] leading-[1.06] font-[450] tracking-[-.035em]">{project.title[lang]}</h1>
          <div className="min-[900px]:col-span-3">
            <p className="lead max-w-[36ch]">{lead}.</p>
            {more.map(l => <p key={l} className="mt-6 max-w-[60ch] text-[1.0625rem] text-pretty text-mute">{l}.</p>)}
            {project.link && <a className="btn mt-8" href={project.link} target="_blank" rel="noreferrer">{t.viewCode}<ArrowIcon className="-rotate-45" /></a>}
          </div>
        </div>
        <div className="mt-[clamp(48px,6vw,80px)] grid gap-x-8 gap-y-8 min-[900px]:grid-cols-4">
          <dl className="grid grid-cols-2 content-start gap-x-8 gap-y-5 text-[.9375rem] max-[899px]:order-1 min-[900px]:grid-cols-1">
            <div><dt className="text-mute">{t.year}</dt><dd>{project.year}</dd></div>
            <div><dt className="text-mute">{t.type}</dt><dd>{project.type}</dd></div>
            <div className="max-[899px]:col-span-2"><dt className="text-mute">{t.stackTitle}</dt>{project.tag.split(' · ').map(x => <dd key={x} className="max-[899px]:inline max-[899px]:after:content-[',_'] max-[899px]:last:after:content-none">{x}</dd>)}</div>
          </dl>
          <div className="min-w-0 min-[900px]:col-span-3">
            {project.images?.length ? <Gallery images={project.images} title={project.title[lang]} /> : <div className="media"><Banner text={project.banner?.[lang] ?? project.type} /></div>}
          </div>
        </div>
      </div>

      <Section title={t.problem}><p data-scroll className="max-w-[60ch] text-[1.125rem] leading-[1.65] text-pretty"><span className="ink">{project.caseStudy.problem[lang]}</span></p></Section>
      <Section title={t.decision}>
        <p data-scroll className="max-w-[60ch] text-[1.125rem] leading-[1.65] text-pretty"><span className="ink">{project.caseStudy.decision[lang]}</span></p>
        <ul className="mt-10 grid gap-x-8 gap-y-3 text-[.9375rem] text-mute min-[640px]:grid-cols-3">{project.caseStudy.facts.map(f => <li key={f} data-scroll className="rule pt-3"><span className="show block">{f}</span></li>)}</ul>
      </Section>
      <Section title={t.features}>
        <dl className="rows">
          {project.features[lang].map(item => {
            const [term, ...rest] = item.split(': ')
            return <div key={item}><dt className="font-medium text-fg">{term}</dt><dd className="text-mute">{rest.join(': ')}</dd></div>
          })}
        </dl>
      </Section>
      <Section title={t.others} media>
        <ul className="grid gap-x-8 gap-y-12 min-[640px]:grid-cols-3">{others.map(p => <li key={p.id} data-scroll className="show"><ProjectCard project={p} /></li>)}</ul>
      </Section>
    </>
  )
}
