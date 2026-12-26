import type { ReactNode } from 'react'
import { cx } from '../helpers'

// bloco padrão das páginas: um fio, o título na primeira das quatro colunas e o conteúdo nas outras três, com a primeira linha de texto dos dois na mesma altura
// (media: o conteúdo começa por imagem, então alinha pelo topo). Em telas largas o título acompanha a rolagem até o fim da seção. Com as="h1" é a abertura da página, sem o fio
export function Section({ id, title, as: Title = 'h2', media, className, children }: { id?: string; title: string; as?: 'h1' | 'h2'; media?: boolean; className?: string; children: ReactNode }) {
  return (
    <section id={id} data-scroll className={cx('wrap grid scroll-mt-28 gap-x-8 gap-y-7 min-[900px]:grid-cols-4', media ? 'items-start' : 'min-[900px]:items-baseline', Title === 'h2' && 'rule pt-6', className)}>
      <Title className="section-title show min-[900px]:sticky min-[900px]:top-28">{title}</Title>
      <div className="min-w-0 min-[900px]:col-span-3">{children}</div>
    </section>
  )
}
