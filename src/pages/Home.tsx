import { useEffect, useState } from 'react'
import { Books } from '../components/Books'
import { Closing } from '../components/Closing'
import { GithubIcon } from '../components/icons'
import { HeroNet } from '../components/HeroNet'
import { Link } from '../components/Link'
import { PdfModal } from '../components/PdfModal'
import { Certificates } from './Certificates'
import { Projects } from './Projects'
import { useApp } from '../context/AppContext'
import { cx } from '../helpers'

// os três atalhos do hero dividem a linha; no celular ocupam a largura toda, lado a lado
const cta = 'w-32 max-[560px]:min-w-0 max-[560px]:flex-1 max-[560px]:px-2 max-[560px]:w-auto'

export function Home() {
  const { t, lang } = useApp()
  // a entrada palavra a palavra só vale na abertura. Trocar de idioma encerra a entrada na hora:
  // as palavras são novas (outra quantidade), e com a entrada ainda ativa elas animavam de novo
  const [intro, setIntro] = useState(true)
  const [introLang, setIntroLang] = useState(lang)
  const [cvOpen, setCvOpen] = useState(false)
  if (lang !== introLang) { setIntroLang(lang); setIntro(false) }
  useEffect(() => { const id = setTimeout(() => setIntro(false), 2600); return () => clearTimeout(id) }, [])
  let i = 0
  // cada palavra entra em sequência; a segunda frase fica em tom mais suave
  const words = (s: string, cls = '') =>
    s.split(' ').map((w, n, all) => <span key={i} className={cx('w inline-block whitespace-pre', cls)} style={{ '--i': i++ } as React.CSSProperties}>{w}{n < all.length - 1 && ' '}</span>) // sem espaço no fim, senão a linha fica fora do centro
  return (
    <>
    <section className="home relative flex min-h-[calc(100dvh_-_67px)] flex-none flex-col items-center justify-center px-6 py-8 text-center max-[560px]:pb-[92px] max-[560px]:[@media(min-height:640px)]:pb-[calc(9vh_+_76px)]">
      <HeroNet />
      <h1 className={cx(intro && 'intro', 'max-w-[760px] text-[length:clamp(1.35rem,6.9vw,2.05rem)] leading-[1.15] font-light tracking-[-.035em] text-balance max-[560px]:[@media(max-height:700px)]:text-[length:clamp(1.3rem,6.9vw,1.6rem)] min-[561px]:max-w-[1000px] min-[561px]:text-[length:clamp(2.4rem,5.4vw,4.6rem)] min-[561px]:leading-[1.1]')} aria-label={`${t.h1a} ${t.h1b}`}>
        <span aria-hidden="true">
          <span className="block">{words(t.h1a)}</span>
          <span className="block">{words(t.h1b, 'text-accent')}</span>
        </span>
      </h1>
      {/* o negrito do nome é 600: era o mais pesado que o Google Fonts carregava, e a fonte local aceitaria 800 */}
      <p className="mt-[clamp(22px,4vh,40px)] text-[length:clamp(17px,1.5vw,21px)] font-semibold tracking-[-.02em] text-fg" style={{ '--d': 8 } as React.CSSProperties}>Hugo Lelis</p>
      {/* o que faço em uma linha e os dois atalhos que um recrutador procura primeiro */}
      <p className="mt-2.5 max-w-[64ch] text-[length:clamp(14px,1.1vw,16px)] leading-[1.55] text-balance text-mute" style={{ '--d': 9 } as React.CSSProperties}>{t.pitch}</p>
      <div className="mt-[clamp(18px,3vh,28px)] flex flex-wrap justify-center gap-2.5 max-[560px]:w-full max-[560px]:max-w-[360px] max-[560px]:flex-nowrap max-[560px]:gap-2" style={{ '--d': 10 } as React.CSSProperties}>
        <button type="button" className={cx('btn btn-solid', cta)} onClick={() => setCvOpen(true)}>{t.cv}</button>
        <Link to="/sobre" className={cx('btn btn-ghost', cta)}>{t.about}</Link>
        <a className={cx('btn btn-ghost', cta)} href="https://github.com/Hugolelis" target="_blank" rel="noreferrer"><GithubIcon size={16} />GitHub</a>
      </div>
      <button className="scrolldown absolute inset-x-0 bottom-4 mx-auto grid size-11 place-items-center rounded-full border border-line bg-bg p-0 [box-shadow:0_0_0_12px_var(--bg)] transition-[border-color] duration-200 hover:border-accent [@media(min-height:640px)]:bottom-[9vh] [@media(max-height:500px)]:hidden" style={{ '--d': 11 } as React.CSSProperties} aria-label={t.scrollDown} title={t.scrollDown}
        onClick={e => e.currentTarget.parentElement?.nextElementSibling?.scrollIntoView({ behavior: 'smooth' })}>
        <i aria-hidden="true" />
      </button>
    </section>
    <Projects />
    <div className="page scroll-mt-[30px]" id="livros"><section className="shelfhome mx-auto max-w-[680px] min-[769px]:max-w-none"><Books /></section></div>
    <Certificates />
    <div className="page"><Closing /></div>
    {cvOpen && <PdfModal name={t.cv} issuer="Hugo de Lelis" file="/Hugolelis_cv.pdf" onClose={() => setCvOpen(false)} />}
    </>
  )
}
