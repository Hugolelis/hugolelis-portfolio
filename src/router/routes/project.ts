import { createRoute, lazyRouteComponent } from '@tanstack/react-router'
import { rootRoute } from './root'

export const projectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/projetos/$slug',
  remountDeps: ({ params }) => params.slug, // o sorteio dos "outros projetos" refaz a cada projeto aberto
  component: lazyRouteComponent(() => import('../../pages/Project'), 'Project'), // só baixa quando visitada
})
