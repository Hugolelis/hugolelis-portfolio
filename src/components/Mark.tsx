// o H do logo como peça montada (pilares, viga, pilares), visto de frente e um pouco do alto: giro de 30°, inclinação de 20°.
// Ao abrir a página as partes se encaixam; conforme ela rola, se separam (theme/components/mark.css)
const DEPTH = 6, COURSE = 6
const cos = Math.cos(Math.PI / 6), sin = Math.sin(Math.PI / 6), tiltCos = Math.cos(Math.PI / 9), tiltSin = Math.sin(Math.PI / 9)
const at = (x: number, y: number, z: number) => `${(x * cos - y * sin).toFixed(2)},${((x * sin + y * cos) * tiltSin - z * tiltCos).toFixed(2)}`

function Block({ x, z, w, beam }: { x: number; z: number; w: number; beam?: boolean }) {
  const r = x + w, top = z + COURSE
  return (
    <g className={beam ? 'beam' : 'post'}>
      <polygon className="t" points={`${at(x, 0, top)} ${at(r, 0, top)} ${at(r, DEPTH, top)} ${at(x, DEPTH, top)}`} />
      <polygon className="f" points={`${at(x, DEPTH, top)} ${at(r, DEPTH, top)} ${at(r, DEPTH, z)} ${at(x, DEPTH, z)}`} />
      <polygon className="s" points={`${at(r, DEPTH, top)} ${at(r, 0, top)} ${at(r, 0, z)} ${at(r, DEPTH, z)}`} />
    </g>
  )
}

export const Mark = ({ className }: { className?: string }) => (
  <svg viewBox="-3 -16.92 20.33 22.12" className={`mark ${className ?? ''}`} aria-hidden="true">
    {/* de trás para a frente: o que é desenhado depois cobre o que veio antes */}
    <g className="low"><Block x={0} z={0} w={5} /><Block x={15} z={0} w={5} /></g>
    <Block x={0} z={COURSE} w={20} beam />
    <g className="high"><Block x={0} z={COURSE * 2} w={5} /><Block x={15} z={COURSE * 2} w={5} /></g>
  </svg>
)
