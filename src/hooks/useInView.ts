import { useEffect, useRef, useState } from 'react'

// true enquanto o elemento está na tela (volta a false ao sair, então a animação repete a cada passagem).
// No celular (≤768px) toca só na primeira vez: repetir a cada rolagem faz o layout pular.
export function useInView<T extends HTMLElement>(threshold = 0.08, rootMargin = '0px') {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const once = window.matchMedia('(max-width:768px)').matches
    // o observador pode entregar mais de uma leitura do mesmo elemento de uma vez (ex.: a página rola logo depois de montar);
    // vale a última, a mais recente. Com a primeira, o elemento ficava preso em "fora da tela" e a seção aparecia preta
    const io = new IntersectionObserver(entries => {
      const e = entries[entries.length - 1]
      setInView(e.isIntersecting)
      if (once && e.isIntersecting) io.disconnect()
    }, { threshold, rootMargin })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold, rootMargin])

  return { ref, inView }
}
