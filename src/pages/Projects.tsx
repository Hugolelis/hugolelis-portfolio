import { Reveal } from '../components/Reveal'
import { ProjectCard } from '../components/ProjectCard'
import { useApp } from '../context/AppContext'
import { projects } from '../data'

// seção da home (âncora #projetos); cada card abre a página do projeto
export function Projects() {
  const { t } = useApp()
  return (
    <div className="page" id="projetos">
      <section>
        <Reveal>
          <div className="head"><h2 className="sec">{t.projects}</h2></div>
        </Reveal>
        <ul className="gallery flex">
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </ul>
      </section>
    </div>
  )
}
