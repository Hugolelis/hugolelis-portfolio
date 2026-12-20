import { Link } from '../components/Link'
import { useApp } from '../context/AppContext'

// endereço sem rota, ou projeto que não existe. O Vercel responde 200 a todo caminho (vercel.json), então o noindex
// impede que a busca indexe esta tela como se fosse uma página de verdade
export function NotFound() {
  const { t } = useApp()
  return (
    <div className="page flex flex-col items-center justify-center text-center">
      <meta name="robots" content="noindex" />
      <div className="rise flex flex-col items-center">
        <span className="mb-[26px] block font-mono text-[.72rem] leading-[normal] tracking-[.22em] text-accent uppercase">404</span>
        <h1 className="mb-4 max-w-[26ch] text-[length:clamp(1.6rem,3.2vw,2.3rem)] leading-[1.12] font-light tracking-[-.035em] text-balance">{t.notFoundTitle}</h1>
        <p className="mb-9 max-w-[46ch] text-[.95rem] leading-[1.6] text-mute">{t.notFoundText}</p>
        <Link to="/" className="btn btn-solid w-auto px-6">{t.notFoundHome}</Link>
      </div>
    </div>
  )
}
