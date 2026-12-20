import { createRootRoute, createRoute, createRouter, lazyRouteComponent, redirect } from '@tanstack/react-router'
import App from './App'
import { Home } from './pages/Home'

// a home é a página de entrada, então vai no pacote principal; Sobre e Projeto só baixam quando visitadas
const root = createRootRoute({ component: App, notFoundComponent: Home }) // endereço desconhecido cai na home, como antes
const home = createRoute({ getParentRoute: () => root, path: '/', component: Home })
const about = createRoute({ getParentRoute: () => root, path: '/sobre', component: lazyRouteComponent(() => import('./pages/About'), 'About') })
const project = createRoute({
  getParentRoute: () => root,
  path: '/projetos/$slug',
  remountDeps: ({ params }) => params.slug, // o sorteio dos "outros projetos" refaz a cada projeto aberto
  component: lazyRouteComponent(() => import('./pages/Project'), 'Project'),
})
// os endereços antigos das listas viram âncoras da home (links já compartilhados continuam funcionando)
const legacy = (path: string, hash: string) =>
  createRoute({ getParentRoute: () => root, path, beforeLoad: () => { throw redirect({ to: '/', hash, replace: true }) } })

export const router = createRouter({
  routeTree: root.addChildren([home, about, project, legacy('/projetos', 'projetos'), legacy('/certificados', 'certificados')]),
  scrollRestoration: true,
  defaultHashScrollIntoView: { behavior: 'smooth' },
})
