import { useEffect } from 'react'
import { BackToTop } from './components/BackToTop'
import { Footer } from './components/Footer'
import { Top } from './components/Top'
import { About } from './pages/About'
import { Home } from './pages/Home'
import { Project } from './pages/Project'
import { navigate, scrollToHash, usePath } from './router'

// os endereços antigos das listas viram âncoras da home (links já compartilhados continuam funcionando)
const legacy: Record<string, string> = { '/projetos': '/#projetos', '/certificados': '/#certificados' }

export default function App() {
  const path = usePath().replace(/\/$/, '') || '/'
  useEffect(() => { if (legacy[path]) navigate(legacy[path], true) }, [path])
  useEffect(() => { if (window.location.hash) scrollToHash() }, []) // abrir /#certificados direto já cai na seção
  const page =
    path === '/sobre' ? <About /> :
    path.startsWith('/projetos/') ? <Project key={path} slug={path.slice('/projetos/'.length)} /> :
    <Home />
  return (
    <>
      <Top />
      <main className="route">{page}</main>
      <Footer />
      <BackToTop />
    </>
  )
}
