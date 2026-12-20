import { createRoute, redirect } from '@tanstack/react-router'
import { rootRoute } from './root'

// os endereços antigos das listas viram âncoras da home (links já compartilhados continuam funcionando)
const toAnchor = (path: string, hash: string) =>
  createRoute({ getParentRoute: () => rootRoute, path, beforeLoad: () => { throw redirect({ to: '/', hash, replace: true }) } })

export const legacyRoutes = [toAnchor('/projetos', 'projetos'), toAnchor('/certificados', 'certificados')]
