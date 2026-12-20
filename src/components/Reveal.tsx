import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '../hooks/useInView'
import { cx } from '../helpers'

// anima ao entrar na tela e de novo a cada passagem, como no site anterior
// rootMargin: para blocos de texto, que precisam entrar mais na tela antes de animar, senão a animação toca fora da vista
export function Reveal({ children, delay = 0, rootMargin, className = '' }: { children: ReactNode; delay?: number; rootMargin?: string; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(undefined, rootMargin)
  return (
    <div ref={ref} className={cx('reveal', inView && 'in', className)} style={{ '--d': `${delay}s` } as CSSProperties}>
      {children}
    </div>
  )
}
