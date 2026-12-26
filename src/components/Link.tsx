import { Link as RouterLink } from '@tanstack/react-router'
import type { AnchorHTMLAttributes } from 'react'

// "/#projetos" vira a página "/" com a âncora; o resto das props vai direto para o <a>
export function Link({ to, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const [path, hash] = to.split('#')
  // o router ignora um clique no endereço em que já está: sem isto, o link não traria a seção (ou o topo) de volta depois de rolar para longe
  const again = (e: React.MouseEvent<HTMLAnchorElement>) => {
    rest.onClick?.(e)
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button || location.pathname !== (path || '/') || location.hash !== (hash ? `#${hash}` : '')) return
    e.preventDefault() // sem navegar: o router reposicionaria a página no topo e cancelaria a rolagem
    if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  // a âncora conta para saber qual link é o da página atual; sem ela, todos os que levam a seções da home seriam marcados de uma vez
  return <RouterLink to={path} hash={hash} activeOptions={{ exact: true, includeHash: true }} {...rest} onClick={again} />
}
