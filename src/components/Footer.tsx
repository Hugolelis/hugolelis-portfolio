import { useApp } from '../context/AppContext'
import { GithubIcon, LinkedinIcon, MailIcon } from './icons'
import { Link } from './Link'
import { cx } from '../helpers'

const hover = 'transition-colors duration-200 hover:text-accent'

export function Footer() {
  const { t } = useApp()
  const pages = [
    { to: '/', name: t.home },
    { to: '/#projetos', name: t.projects },
    { to: '/#livros', name: t.books },
    { to: '/#certificados', name: t.certs },
    { to: '/sobre', name: t.about },
  ]
  return (
    <footer className="wrap flex animate-[fade_1s_ease_.2s_both] flex-col gap-8 border-t border-line pt-10 pb-6 text-[14px] text-mute motion-reduce:animate-none max-[560px]:gap-6 max-[560px]:pt-7 max-[560px]:pb-[18px] max-[560px]:text-[13px]">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-6 max-[700px]:grid-cols-1 max-[700px]:gap-5">
        <div className="flex flex-col gap-0.5">
          <b className="font-semibold tracking-[-.03em] text-fg">hugolelis<span className="text-accent">.</span></b>
          <span className="font-mono text-[.7rem] leading-[normal] tracking-[.06em] uppercase">{t.role}</span>
        </div>
        <nav className="flex gap-6 max-[700px]:flex-wrap max-[700px]:gap-x-5 max-[700px]:gap-y-3" aria-label="Footer">
          {pages.map(p => <Link key={p.to} to={p.to} className={hover}>{p.name}</Link>)}
        </nav>
        <nav className="flex justify-end gap-5 max-[700px]:justify-start [&_svg]:size-5">
          <a className={cx('flex', hover)} href="https://github.com/Hugolelis" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><GithubIcon /></a>
          <a className={cx('flex', hover)} href="https://www.linkedin.com/in/hugolelis/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><LinkedinIcon /></a>
          <a className={cx('flex', hover)} href="mailto:hugodelelis05@gmail.com" aria-label={t.mail} title={t.mail}><MailIcon /></a>
        </nav>
      </div>
      <div className="flex justify-between gap-4 border-t border-line pt-5 font-mono text-[.72rem] leading-[normal] tracking-[.03em] max-[560px]:flex-col max-[560px]:gap-1.5">
        <span>© {new Date().getFullYear()} Hugo Lelis</span>
        <span>{t.built}</span>
      </div>
    </footer>
  )
}
