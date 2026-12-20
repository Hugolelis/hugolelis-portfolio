import { Reveal } from '../components/Reveal'
import { ProjectCard } from '../components/ProjectCard'
import { useApp } from '../context/AppContext'
import { projects } from '../data'

// seção da home (âncora #projetos); cada card abre a página do projeto
export function Projects() {
  const { t } = useApp()
  return (
    <div className="page scroll-mt-[30px]" id="projetos">
      <section>
        <Reveal>
          <div className="text-center"><h2 className="sec">{t.projects}</h2></div>
        </Reveal>
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-14 max-[640px]:gap-10 [&>li]:w-[calc((100%_-_4rem)/3)] max-[900px]:[&>li]:w-[calc((100%_-_2rem)/2)] max-[640px]:[&>li]:w-full">
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </ul>
      </section>
    </div>
  )
}
