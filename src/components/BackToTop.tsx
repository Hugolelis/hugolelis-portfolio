import { useEffect, useState } from 'react'
import { useApp } from '../context/AppContext'
import { ArrowUpIcon } from './icons'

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
    <button type="button" className={`totop${show ? ' show' : ''}`} aria-label={t.toTop} title={t.toTop} tabIndex={show ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' })}>
      <ArrowUpIcon />
    </button>
  )
}
