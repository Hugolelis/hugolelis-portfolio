import { createRootRoute } from '@tanstack/react-router'
import App from '../../App'
import { NotFound } from '../../pages/NotFound'

// moldura de todas as páginas (topo, rodapé) e a página 404 para qualquer endereço sem rota
export const rootRoute = createRootRoute({ component: App, notFoundComponent: NotFound })
