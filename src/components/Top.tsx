import { useEffect, useRef, useState } from 'react'
import { useLocation } from '@tanstack/react-router'
import { ContactModal } from './ContactModal'
import { useApp } from '../context/AppContext'
import { Link } from './Link'
import { ChatIcon, Logo, MenuIcon, MoonIcon, SunIcon } from './icons'
import { cx } from '../helpers'

const items = [
  { to: '/', key: 'home' },
  { to: '/#projetos', key: 'projects' },
  { to: '/#livros', key: 'books' },
  { to: '/#certificados', key: 'certs' },
  { to: '/sobre', key: 'about' },
] as const

const tool = 'inline-flex h-[34px] min-w-[34px] items-center justify-center whitespace-nowrap rounded-full border border-line font-mono text-[12px] leading-[normal] font-medium text-fg transition-[border-color] duration-200 hover:border-fg'

// topo fixo: logo e nome à esquerda, as 5 seções ao centro (hambúrguer em telas menores) e as ações à direita
export function Top() {
  const { lang, theme, t, toggleLang, toggleTheme } = useApp()
  const path = useLocation({ select: l => l.pathname }).replace(/\/$/, '') || '/'
  const [contactOpen, setContactOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [spy, setSpy] = useState('') // seção da home que está na tela
  const menuRef = useRef<HTMLDivElement>(null)
  const headRef = useRef<HTMLElement>(null)

  // com a página rolada, o topo ganha um fio embaixo para se separar do conteúdo que passa por baixo;
  // o fio laranja (--p, de 0 a 1) mostra quanto da página já foi lido: feito aqui, e não com scroll-timeline do CSS, porque o Firefox não suporta;
  // na home, o item do menu acompanha a seção que cruza 40% da altura da janela
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 8)
      const max = document.documentElement.scrollHeight - window.innerHeight
      headRef.current?.style.setProperty('--p', String(max > 0 ? Math.min(1, window.scrollY / max) : 0))
      const mid = window.innerHeight * 0.4
      setSpy(['projetos', 'livros', 'certificados'].find(id => {
        const r = document.getElementById(id)?.getBoundingClientRect()
        return r && r.top <= mid && r.bottom > mid
      }) ?? '')
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [path])

  // fecha o menu ao clicar fora ou com Esc
  useEffect(() => {
    if (!menuOpen) return
    const down = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false)
    }
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('pointerdown', down)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', down)
      document.removeEventListener('keydown', key)
    }
  }, [menuOpen])

  const isActive = (to: string) => {
    const hash = to.split('#')[1]
    if (hash) return (path === '/' && spy === hash) || (hash === 'projetos' && path.startsWith('/projetos/'))
    if (to === '/') return path === '/' && !spy
    return path === to
  }

  return (
    <>
      <header ref={headRef} className={cx('sticky top-0 z-50 flex w-full animate-[fade_1s_ease_.2s_both] items-center justify-between border-b bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] px-[max(24px,calc((100%_-_1040px)/2))] py-3 text-[14px] text-mute [backdrop-filter:blur(12px)] transition-[border-color] duration-[250ms] after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:bg-accent after:[transform:scaleX(var(--p,0))] motion-reduce:animate-none min-[961px]:grid min-[961px]:grid-cols-[1fr_auto_1fr]', scrolled ? 'border-line' : 'border-transparent')}>
        <Link to="/" className="flex items-center gap-2.5 whitespace-nowrap text-fg transition-opacity duration-200 hover:opacity-70 min-[961px]:justify-self-start" aria-label="Hugo Lelis"><Logo /><b className="text-[15px] font-semibold tracking-[-.03em] max-[560px]:hidden" aria-hidden="true">hugolelis<span className="text-accent">.</span></b></Link>
        {/* telas largas: links no topo, como em qualquer site; telas pequenas usam o menu hambúrguer */}
        <nav className="hidden gap-1 min-[961px]:flex" aria-label={t.menu}>
          {items.map(i => (
            <Link key={i.to} to={i.to} className={cx('relative whitespace-nowrap px-3 py-[5px] text-[13.5px] transition-colors duration-200 hover:text-fg motion-safe:after:absolute motion-safe:after:inset-x-3 motion-safe:after:bottom-0 motion-safe:after:h-px motion-safe:after:origin-left motion-safe:after:bg-accent motion-safe:after:transition-transform motion-safe:after:duration-[350ms] motion-safe:after:ease-[cubic-bezier(.16,1,.3,1)] motion-safe:hover:after:scale-x-100', isActive(i.to) ? 'text-fg motion-safe:after:scale-x-100' : 'text-mute motion-safe:after:scale-x-0')}>{t[i.key]}</Link>
          ))}
        </nav>
        <div className="flex gap-2 min-[961px]:justify-self-end">
          <button className={cx(tool, 'w-[34px] gap-2 px-0 min-[961px]:w-auto min-[961px]:rounded-md min-[961px]:border-fg min-[961px]:bg-fg min-[961px]:px-3.5 min-[961px]:font-sans min-[961px]:text-[13px] min-[961px]:text-bg min-[961px]:hover:opacity-85')} onClick={() => setContactOpen(true)} title={t.contact} aria-label={t.contact}>
            <ChatIcon /><span className="hidden min-[961px]:inline">{t.contact}</span>
          </button>
          <button className={cx(tool, 'px-2.5')} onClick={toggleLang} title={t.langTitle}>{lang === 'pt' ? 'EN' : 'PT'}</button>
          <button className={cx(tool, 'w-[34px] px-0')} onClick={toggleTheme} title={t.themeTitle} aria-label={t.themeTitle}>{theme === 'dark' ? <SunIcon /> : <MoonIcon />}</button>
          <div className="relative flex min-[961px]:hidden" ref={menuRef}>
            <button className={cx(tool, 'w-[34px] px-0')} onClick={() => setMenuOpen(o => !o)} aria-expanded={menuOpen} aria-label={t.menu} title={t.menu}>
              <MenuIcon open={menuOpen} />
            </button>
            {menuOpen && (
              <nav className="absolute top-[calc(100%_+_10px)] right-0 z-[60] flex w-[210px] animate-[fade_.15s_ease_both] flex-col rounded-[14px] border border-line bg-surface p-1.5 [box-shadow:0_12px_32px_rgba(0,0,0,.18)]" aria-label={t.menu}>
                {items.map(i => (
                  <Link key={i.to} to={i.to} onClick={() => setMenuOpen(false)}
                    className={cx('flex items-center justify-between whitespace-nowrap rounded-[9px] px-3.5 py-[11px] text-[15px] text-fg transition-colors duration-150 hover:bg-[color-mix(in_srgb,var(--fg)_8%,transparent)]', isActive(i.to) ? 'font-semibold after:size-[7px] after:rounded-full after:bg-accent' : '')}>
                    {t[i.key]}
                  </Link>
                ))}
              </nav>
            )}
          </div>
        </div>
      </header>
      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
    </>
  )
}
