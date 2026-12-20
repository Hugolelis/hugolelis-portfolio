import { createRoute, lazyRouteComponent } from '@tanstack/react-router'
import { rootRoute } from './root'

export const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/sobre',
  component: lazyRouteComponent(() => import('../../pages/About'), 'About'), // só baixa quando visitada
})
