import { createRoute } from '@tanstack/react-router'
import { Home } from '../../pages/Home'
import { rootRoute } from './root'

// a home é a página de entrada, então vai no pacote principal
export const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: Home })
