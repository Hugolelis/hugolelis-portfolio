import { Link as RouterLink } from '@tanstack/react-router'
import type { AnchorHTMLAttributes } from 'react'

// "/#projetos" vira a página "/" com a âncora; o resto das props vai direto para o <a>
export function Link({ to, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const [path, hash] = to.split('#')
  return <RouterLink to={path} hash={hash} {...rest} />
}
