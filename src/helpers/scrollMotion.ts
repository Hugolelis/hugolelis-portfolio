const clamp = (n: number) => Math.min(1, Math.max(0, n))
const HEADER = 64 // altura do topo fixo: o que passa por baixo dele já saiu da tela

// Liga a rolagem ao CSS. Cada [data-scroll], e cada linha de .rows, recebe duas variáveis:
//   --in   quantos px o elemento já subiu desde a borda de baixo da tela
//   --out  de 0 a 1, quanto dele já saiu por cima ou foi coberto pelo irmão seguinte (o baralho de projetos)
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
      const next = el.nextElementSibling?.getBoundingClientRect().top ?? Infinity
      return [Math.max(0, innerHeight - box.top) + end, clamp(Math.max(HEADER - box.top, box.bottom - next) / (box.height || 1))]
    })
    els.forEach((el, i) => {
      el.style.setProperty('--in', vars[i][0].toFixed(0))
      el.style.setProperty('--out', vars[i][1].toFixed(3))
    })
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
