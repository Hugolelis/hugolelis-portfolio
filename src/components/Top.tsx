import { useEffect, useRef, useState } from 'react'
import { useLocation } from '@tanstack/react-router'
import { useApp } from '../context/AppContext'
import { pages } from '../data'
import { Link } from './Link'
import { CloseIcon, Logo, MenuIcon, MoonIcon, SunIcon } from './icons'
import { cx } from '../helpers'

const tool = 'grid size-10 place-items-center text-[.875rem] font-medium text-mute transition-colors duration-200 hover:text-fg'

// topo fixo, na mesma grade da página: nome na primeira coluna, menu no eixo do conteúdo, idioma e tema no fim.
// Em telas estreitas o menu vira uma folha que desce do topo
export function Top() {
  const { lang, theme, t, toggleLang, toggleTheme } = useApp()
  const path = useLocation({ select: l => l.pathname }).replace(/\/$/, '')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [spy, setSpy] = useState('') // seção que está na tela
  const headRef = useRef<HTMLElement>(null)

  // com a página rolada, o topo ganha um fio embaixo para se separar do conteúdo que passa por baixo;
  // o item do menu acompanha a seção que cruza 40% da altura da janela (no fim da página vale o contato, que pode ser curto demais para chegar lá)
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 8)
      const mid = window.innerHeight * 0.4
      const end = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setSpy(end ? 'contato' : ['projetos', 'certificados', 'livros', 'contato'].find(id => {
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
      if (!headRef.current?.contains(e.target as Node)) setMenuOpen(false)
    }
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('pointerdown', down)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', down)
      document.removeEventListener('keydown', key)
    }
  }, [menuOpen])

  const current = spy || (path.startsWith('/projetos/') ? 'projetos' : path.slice(1))
  // o contato fecha todas as páginas, então o link leva ao fim da página em que se está
  const links = (cls: string) => [...pages, { to: `${path || '/'}#contato`, key: 'contact' } as const].map(i => (
    <Link key={i.key} to={i.to} onClick={() => setMenuOpen(false)} className={cx(cls, i.to.endsWith(current || '-') ? 'text-fg' : 'text-mute')}>{t[i.key]}</Link>
  ))

  return (
    <header ref={headRef} className={cx('sticky top-0 z-50 border-b bg-bg transition-colors duration-300', scrolled || menuOpen ? 'border-line' : 'border-transparent')}>
      <div className="wrap grid h-16 grid-cols-[1fr_auto] items-center gap-x-8 min-[900px]:grid-cols-4">
        <Link to="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 justify-self-start font-medium tracking-[-.01em]"><Logo />Hugo Lelis</Link>
        <nav className="hidden gap-8 text-[.9375rem] min-[900px]:col-span-2 min-[900px]:flex" aria-label={t.menu}>
          {links('transition-colors duration-200 hover:text-fg')}
        </nav>
        <div className="-mr-3 flex justify-self-end">
          <button className={tool} onClick={toggleLang} title={t.langTitle} aria-label={t.langTitle}>{lang === 'pt' ? 'EN' : 'PT'}</button>
          <button className={tool} onClick={toggleTheme} title={t.themeTitle} aria-label={t.themeTitle}>{theme === 'dark' ? <SunIcon /> : <MoonIcon />}</button>
          <button className={cx(tool, 'min-[900px]:hidden')} onClick={() => setMenuOpen(o => !o)} aria-expanded={menuOpen} aria-label={t.menu}>{menuOpen ? <CloseIcon /> : <MenuIcon />}</button>
        </div>
      </div>
      {menuOpen && (
        <nav className="absolute inset-x-0 top-full border-b border-line bg-bg px-6 pt-2 pb-6 min-[900px]:hidden" aria-label={t.menu}>
          <div className="wrap flex w-full flex-col">{links('border-t border-line py-4 text-[1.375rem] leading-[1.3] tracking-[-.015em] first:border-t-0')}</div>
        </nav>
      )}
    </header>
  )
}
