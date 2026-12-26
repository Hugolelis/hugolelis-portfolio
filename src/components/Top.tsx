import { useEffect, useRef, useState, type TouchEvent } from 'react'
import { useLocation } from '@tanstack/react-router'
import { useApp } from '../context/AppContext'
import { pages } from '../data'
import { Link } from './Link'
import { ArrowIcon, CloseIcon, Logo, MenuIcon, MoonIcon, SunIcon } from './icons'
import { cx } from '../helpers'

const tool = 'grid size-10 place-items-center text-[.875rem] font-medium text-mute transition-colors duration-200 hover:text-fg'

// topo fixo, na mesma grade da página: nome na primeira coluna, menu no eixo do conteúdo, idioma e tema no fim.
// Em telas estreitas o menu é uma gaveta que sobe de baixo (<dialog> nativo: Esc, botão voltar, foco preso e rolagem travada de graça)
export function Top() {
  const { lang, theme, t, toggleLang, toggleTheme } = useApp()
  const path = useLocation({ select: l => l.pathname }).replace(/\/$/, '')
  const [scrolled, setScrolled] = useState(false)
  const [spy, setSpy] = useState('') // seção que está na tela
  const menu = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const show = () => {
    menu.current?.showModal()
    menu.current?.focus() // senão o navegador põe o foco (e o contorno dele) na alça
    setOpen(true)
  }
  const close = () => menu.current?.close()

  // a gaveta acompanha o dedo para baixo; solta depois de 70px, fecha, antes disso volta
  const from = useRef(0)
  const pull = (e: TouchEvent) => Math.max(0, e.changedTouches[0].clientY - from.current)
  const grab = (e: TouchEvent) => { from.current = e.touches[0].clientY + e.currentTarget.scrollTop }
  const drag = (e: TouchEvent<HTMLDialogElement>) => { e.currentTarget.style.cssText = `translate:0 ${pull(e)}px;transition:none` }
  const drop = (e: TouchEvent<HTMLDialogElement>) => {
    e.currentTarget.style.cssText = ''
    if (pull(e) > 70) close()
  }

  // com a página rolada, o topo ganha um fio embaixo para se separar do conteúdo que passa por baixo;
  // o item do menu acompanha a seção que cruza 40% da altura da janela (no fim da página vale o contato, que pode ser curto demais para chegar lá)
  useEffect(() => {
    const read = () => {
      setScrolled(window.scrollY > 8)
      const mid = window.innerHeight * 0.4
      const end = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setSpy(end ? 'contato' : ['projetos', 'certificados', 'livros', 'contato'].find(id => {
        const r = document.getElementById(id)?.getBoundingClientRect()
        return r && r.top <= mid && r.bottom > mid
      }) ?? '')
    }
    // medir a cada evento de rolagem pesava no celular: dez vezes por segundo bastam para o destaque do menu
    let wait = 0
    const on = () => { wait ||= window.setTimeout(() => { wait = 0; read() }, 100) }
    read()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      clearTimeout(wait)
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [path])

  const current = spy || (path.startsWith('/projetos/') ? 'projetos' : path.slice(1))
  // o contato fecha todas as páginas, então o link leva ao fim da página em que se está
  const items = [...pages, { to: `${path || '/'}#contato`, key: 'contact' } as const].map(i => ({ ...i, on: i.to.endsWith(current || '-') }))

  return (
    <header className={cx('sticky top-0 z-50 border-b bg-bg transition-colors duration-300', scrolled ? 'border-line' : 'border-transparent')}>
      <div className="wrap grid h-16 grid-cols-[1fr_auto] items-center gap-x-8 min-[900px]:grid-cols-4">
        <Link to="/" className="flex items-center gap-3 justify-self-start font-medium tracking-[-.01em]"><Logo />Hugo Lelis</Link>
        <nav className="hidden gap-8 text-[.9375rem] min-[900px]:col-span-2 min-[900px]:flex" aria-label={t.menu}>
          {items.map(i => <Link key={i.key} to={i.to} className={cx('transition-colors duration-200 hover:text-fg', i.on ? 'text-fg' : 'text-mute')}>{t[i.key]}</Link>)}
        </nav>
        <div className="-mr-3 flex justify-self-end">
          <button className={tool} onClick={toggleLang} title={t.langTitle} aria-label={t.langTitle}>{lang === 'pt' ? 'EN' : 'PT'}</button>
          <button className={tool} onClick={toggleTheme} title={t.themeTitle} aria-label={t.themeTitle}>{theme === 'dark' ? <SunIcon /> : <MoonIcon />}</button>
          <button className={cx(tool, 'min-[900px]:hidden')} onClick={show} aria-haspopup="dialog" aria-expanded={open} aria-label={t.menu}>{open ? <CloseIcon /> : <MenuIcon />}</button>
        </div>
      </div>

      {/* a alça é um botão: fecha com um toque e também arrastando a gaveta para baixo */}
      <dialog ref={menu} tabIndex={-1} className="menu" aria-label={t.menu} onClose={() => setOpen(false)} onClick={e => e.target === e.currentTarget && close()} onTouchStart={grab} onTouchMove={drag} onTouchEnd={drop} onTouchCancel={drop}>
        <div className="px-6 pb-5">
          <button type="button" className="mx-auto grid h-7 w-20 place-items-center" onClick={close} aria-label={t.close}><span className="h-1 w-9 rounded-full bg-line" /></button>
          <nav aria-label={t.menu}>
            {items.map(i => (
              <Link key={i.key} to={i.to} onClick={close} className="flex h-[3.625rem] items-center justify-between border-t border-line text-[1.25rem] tracking-[-.015em] first:border-t-0 landscape:h-12">{t[i.key]}{i.on && <span className="text-[.875rem] tracking-normal text-mute">{t.here}</span>}</Link>
            ))}
          </nav>
          <div className="flex gap-7 border-t border-line pt-4">
            <a className="link" href="https://www.linkedin.com/in/hugolelis/" target="_blank" rel="noreferrer">LinkedIn<ArrowIcon className="-rotate-45" /></a>
            <a className="link" href="https://github.com/Hugolelis" target="_blank" rel="noreferrer">GitHub<ArrowIcon className="-rotate-45" /></a>
          </div>
        </div>
      </dialog>
    </header>
  )
}
