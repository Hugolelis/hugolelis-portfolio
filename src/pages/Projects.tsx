import type { FocusEvent } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { useApp } from '../context/AppContext'
import { projects } from '../data'

// voltar com Shift+Tab põe o foco num cartão que já está embaixo de outro, e para o navegador ele continua na tela: rola até o ponto em que ele aparece
const uncover = (e: FocusEvent<HTMLUListElement>) => {
  const deck = e.currentTarget, card = e.target.closest('li')!, next = card.nextElementSibling
  if (!next || !e.target.matches(':focus-visible') || next.getBoundingClientRect().top >= card.getBoundingClientRect().bottom) return
  const step = (deck.offsetHeight - card.offsetHeight) / (deck.children.length - 1) // cartões de mesma altura, com o mesmo espaço entre eles
  window.scrollBy(0, deck.getBoundingClientRect().top + [...deck.children].indexOf(card) * step - 96)
}

// seção da home (âncora #projetos), na ordem de data/projects.ts. Em telas largas é um baralho: cada projeto prende na tela e o seguinte
// desliza por cima (.deck em theme/components/motion.css); nas estreitas, um embaixo do outro
export function Projects() {
  const { t } = useApp()
  return (
    <section id="projetos" data-scroll className="wrap rule scroll-mt-28 pt-6">
      <h2 className="section-title show">{t.projects}</h2>
      <ul className="deck mt-8 min-[900px]:mt-10" onFocus={uncover}>
        {projects.map(p => <li key={p.id} data-scroll="out"><ProjectCard project={p} wide /></li>)}
      </ul>
    </section>
  )
}
