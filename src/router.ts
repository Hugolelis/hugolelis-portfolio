import { useEffect, useState } from 'react'

// Navegação mínima no cliente: muda a URL e avisa o <App>. O vercel.json manda todo caminho para o index.html.
const NAV = 'app:navigate'

// rola até a âncora da URL (#projetos...) ou ao topo; o setTimeout espera o React montar a página nova
export function scrollToHash(smooth = false) {
  setTimeout(() => {
    const id = window.location.hash.slice(1)
    const el = id ? document.getElementById(id) : null
    const behavior = smooth ? 'smooth' : 'auto'
    if (el) el.scrollIntoView({ behavior })
    else window.scrollTo({ top: 0, behavior })
  }, 0)
}

// "/#projetos" vai para a home já na seção; na mesma página a rolagem é suave, entre páginas é direta
export function navigate(to: string, replace = false) {
  const url = new URL(to, window.location.href)
  const samePage = url.pathname === window.location.pathname
  window.history[replace ? 'replaceState' : 'pushState'](null, '', to)
  window.dispatchEvent(new Event(NAV))
  if (url.hash) scrollToHash(samePage)
  else window.scrollTo({ top: 0, behavior: samePage ? 'smooth' : 'auto' })
}

export function usePath() {
  const [path, setPath] = useState(window.location.pathname)
  useEffect(() => {
    const sync = () => setPath(window.location.pathname)
    window.addEventListener('popstate', sync)
    window.addEventListener(NAV, sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener(NAV, sync)
    }
  }, [])
  return path
}
