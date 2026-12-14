import { useEffect, useRef, useState } from 'react'
import { ContactModal } from './ContactModal'
import { useApp } from '../context/AppContext'
import { Link } from './Link'
import { ChatIcon, Logo, MenuIcon, MoonIcon, SunIcon } from './icons'
import { usePath } from '../router'

const items = [
  { to: '/', key: 'home' },
  { to: '/#projetos', key: 'projects' },
  { to: '/#certificados', key: 'certs' },
  { to: '/sobre', key: 'about' },
] as const

// topo fixo: logo e nome à esquerda, as 4 seções ao centro (hambúrguer em telas menores) e as ações à direita
export function Top() {
  const { lang, theme, t, toggleLang, toggleTheme } = useApp()
  const path = usePath().replace(/\/$/, '') || '/'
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
      setSpy(['projetos', 'certificados'].find(id => {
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
      <header ref={headRef} className={`top${scrolled ? ' scrolled' : ''}`}>
        <Link to="/" className="logo" aria-label="Hugo Lelis"><Logo /><b aria-hidden="true">hugolelis<span className="dot">.</span></b></Link>
        {/* telas largas: links no topo, como em qualquer site; telas pequenas usam o menu hambúrguer */}
        <nav className="topnav" aria-label={t.menu}>
          {items.map(i => (
            <Link key={i.to} to={i.to} className={isActive(i.to) ? 'on' : undefined}>{t[i.key]}</Link>
          ))}
        </nav>
        <div className="tools">
          <button className="contact" onClick={() => setContactOpen(true)} title={t.contact} aria-label={t.contact}>
            <ChatIcon /><span>{t.contact}</span>
          </button>
          <button onClick={toggleLang} title={t.langTitle}>{lang === 'pt' ? 'EN' : 'PT'}</button>
          <button className="icon" onClick={toggleTheme} title={t.themeTitle} aria-label={t.themeTitle}>{theme === 'dark' ? <SunIcon /> : <MoonIcon />}</button>
          <div className="menuwrap" ref={menuRef}>
            <button className="icon" onClick={() => setMenuOpen(o => !o)} aria-expanded={menuOpen} aria-label={t.menu} title={t.menu}>
              <MenuIcon open={menuOpen} />
            </button>
            {menuOpen && (
              <nav className="menu" aria-label={t.menu}>
                {items.map(i => (
                  <Link key={i.to} to={i.to} className={isActive(i.to) ? 'on' : undefined} onClick={() => setMenuOpen(false)}>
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
