import { Link } from '../components/Link'
import { Section } from '../components/Section'
import { useApp } from '../context/AppContext'

// endereço sem rota, ou projeto que não existe. O Vercel responde 200 a todo caminho (vercel.json), então o noindex
// impede que a busca indexe esta tela como se fosse uma página de verdade
export function NotFound() {
  const { t } = useApp()
  return (
    <Section as="h1" title={t.notFoundTitle} className="rise pt-[clamp(48px,8vw,112px)]">
      <meta name="robots" content="noindex" />
      <p className="lead max-w-[34ch]">{t.notFoundText}</p>
      <Link to="/" className="btn mt-9">{t.notFoundHome}</Link>
    </Section>
  )
}
