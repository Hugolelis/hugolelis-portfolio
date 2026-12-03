import { Footer } from './components/Footer'
import { Top } from './components/Top'
import { About } from './pages/About'
import { Blog, BlogPost } from './pages/Blog'
import { Certificates } from './pages/Certificates'
import { Home } from './pages/Home'
import { Project } from './pages/Project'
import { Projects } from './pages/Projects'
import { usePath } from './router'

export default function App() {
  const path = usePath().replace(/\/$/, '') || '/'
  const page =
    path === '/projetos' ? <Projects /> :
    path === '/certificados' ? <Certificates /> :
    path === '/sobre' ? <About /> :
    path === '/blog' ? <Blog /> :
    path.startsWith('/blog/') ? <BlogPost key={path} slug={path.slice('/blog/'.length)} /> :
    path.startsWith('/projetos/') ? <Project key={path} slug={path.slice('/projetos/'.length)} /> :
    <Home />
  return (
    <>
      <Top />
      <main className="route">{page}</main>
      <Footer />
    </>
  )
}
