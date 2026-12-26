const clamp = (n: number) => Math.min(1, Math.max(0, n))
// até que --in os efeitos de cada bloco vão (motion.css e books.css); passou disso, ele está pronto e não é mais tocado
const full = (el: HTMLElement) => (el.id === 'livros' ? 580 : el.matches('.foot') ? 640 : el.matches('.media,.deck>*,ul>.show') ? 560 : 420)
const HEADER = 64 // altura do topo fixo: o que passa por baixo dele já saiu da tela

// Liga a rolagem ao CSS. Cada [data-scroll], e cada linha de .rows, recebe duas variáveis:
//   --in   quantos px o elemento já subiu desde a borda de baixo da tela
//   --out  de 0 a 1, quanto dele já saiu por cima ou foi coberto pelo irmão seguinte; só para data-scroll="out" (abertura da home e baralho de projetos)
// Escrever nelas refaz o estilo de tudo o que há dentro do elemento, então só escreve em quem mudou
// O que cada um faz com elas está em theme/components/motion.css. É JS porque o Firefox ainda não tem animation-timeline.
export function scrollMotion() {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return
  let frame = 0
  const update = () => {
    frame = 0
    // no fim da página não há mais o que rolar: os últimos 200px completam o que faltar
    const end = Math.max(0, 600 - 3 * (document.documentElement.scrollHeight - innerHeight - scrollY))
    const els = [...document.querySelectorAll<HTMLElement>('[data-scroll],.rows>*')]
    // mede todos antes de escrever em qualquer um: assim o navegador calcula o layout uma vez só por quadro
    const vars = els.map(el => {
      const box = el.getBoundingClientRect()
      const rise = Math.min(full(el), Math.max(0, innerHeight - box.top) + end).toFixed(0)
      if (el.dataset.scroll !== 'out') return { '--in': rise }
      const next = el.nextElementSibling?.getBoundingClientRect().top ?? Infinity
      return { '--in': rise, '--out': clamp(Math.max(HEADER - box.top, box.bottom - next) / (box.height || 1)).toFixed(3) }
    })
    els.forEach((el, i) => Object.entries(vars[i]).forEach(([name, value]) => {
      if (el.style.getPropertyValue(name) !== value) el.style.setProperty(name, value)
    }))
  }
  const ask = () => { frame ||= requestAnimationFrame(update) }
  const size = new ResizeObserver(update) // trocar de página ou carregar uma imagem muda a altura do documento, sem evento de rolagem
  size.observe(document.body)
  window.addEventListener('scroll', ask, { passive: true })
  window.addEventListener('resize', ask)
  return () => {
    cancelAnimationFrame(frame)
    size.disconnect()
    window.removeEventListener('scroll', ask)
    window.removeEventListener('resize', ask)
  }
}
