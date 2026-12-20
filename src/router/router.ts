import { createRouter } from '@tanstack/react-router'
import { aboutRoute } from './routes/about'
import { homeRoute } from './routes/home'
import { legacyRoutes } from './routes/legacy'
import { projectRoute } from './routes/project'
import { rootRoute } from './routes/root'

export const router = createRouter({
  routeTree: rootRoute.addChildren([homeRoute, aboutRoute, projectRoute, ...legacyRoutes]),
  scrollRestoration: true,
  defaultHashScrollIntoView: { behavior: 'smooth' },
})
