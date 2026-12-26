import type { CSSProperties } from 'react'
import { useApp } from '../context/AppContext'
import { Banner } from './Banner'
import { ArrowIcon } from './icons'
import { Img } from './Img'
import { Link } from './Link'
import { Roll } from './Roll'
import { cx, projectPath } from '../helpers'
import type { Project } from '../types'

// o cartão inteiro é o link. "wide" é o da home: em telas largas o nome fica no alto da primeira coluna, os detalhes no pé dela e a tela ocupa as outras três
export function ProjectCard({ project, wide }: { project: Project; wide?: boolean }) {
  const { lang, t } = useApp()
  return (
    <Link to={projectPath(project)} className={cx('group block', wide && 'min-[900px]:grid min-[900px]:grid-cols-4 min-[900px]:gap-x-8')} style={{ '--stage': project.color } as CSSProperties}>
      <span className={cx('media', wide && 'min-[900px]:order-1 min-[900px]:col-span-3')}>
        {project.images?.length ? <Img src={project.images[0]} alt="" loading="lazy" sizes={wide ? '(min-width:900px) min(892px,73vw), 95vw' : '(min-width:640px) min(379px,31vw), 95vw'} /> : <Banner text={project.banner?.[lang] ?? project.type} />}
      </span>
      <div className={cx('say', wide ? 'show [--i:4] mt-6 min-[640px]:[--i:-9] min-[900px]:mt-0 min-[900px]:flex min-[900px]:flex-col' : 'mt-5')}>
        <h3 className={wide ? 'text-[length:clamp(1.75rem,2.6vw,2.25rem)] leading-[1.1] font-[450] tracking-[-.03em]' : 'text-[1.125rem] leading-[1.4] font-medium tracking-[-.01em]'}><Roll text={project.title[lang]} /></h3>
        <span className={cx('block leading-[1.55] text-pretty text-mute', wide ? 'mt-3 min-[900px]:mt-auto' : 'mt-1.5')}>{project.description[lang][0]}</span>
        <span className="mt-3 block text-[.875rem] text-mute">{project.tag}</span>
        {wide && <span className="link mt-5"><span className="u">{t.viewProject}</span><ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" /></span>}
      </div>
    </Link>
  )
}
