import { useEffect, useState } from 'react'
import { useApp } from '../context/AppContext'
import { ArrowUpIcon } from './icons'
import { cx } from '../helpers'

// botão fixo no canto: aparece depois de rolar uma tela e leva de volta ao topo
export function BackToTop() {
  const { t } = useApp()
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.9)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <button type="button" aria-label={t.toTop} title={t.toTop} tabIndex={show ? 0 : -1}
      className={cx('fixed right-[max(20px,env(safe-area-inset-right))] bottom-[max(20px,env(safe-area-inset-bottom))] z-40 grid size-11 place-items-center rounded-full bg-accent p-0 text-on-accent [box-shadow:0_12px_26px_-12px_color-mix(in_srgb,var(--accent)_70%,transparent)] transition-[opacity,translate,visibility,background-color] duration-300 motion-reduce:duration-200', show ? 'visible translate-y-0 opacity-100 hover:-translate-y-[3px] hover:bg-[color-mix(in_srgb,var(--accent)_84%,var(--fg))] focus-visible:-translate-y-[3px] focus-visible:bg-[color-mix(in_srgb,var(--accent)_84%,var(--fg))] motion-reduce:hover:translate-y-0' : 'invisible translate-y-3 opacity-0')}
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' })}>
      <ArrowUpIcon />
    </button>
  )
}
