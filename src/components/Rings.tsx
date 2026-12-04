import type { CSSProperties } from 'react'

// fundo do hero: camadas concêntricas em volta da frase, com um ponto percorrendo cada uma
const START = [-40, 140, 40, -135] // onde cada ponto começa, em graus

export function Rings() {
  return (
    <svg className="rings" viewBox="-400 -400 800 800" width="800" height="800" aria-hidden="true">
      {START.map((deg, i) => {
        const r = 155 + i * 50
        return (
          <g key={i}>
            <circle r={r} />
            <g transform={`rotate(${deg})`}>
              <g className="orbit" style={{ '--i': i } as CSSProperties}><circle className="dot" cx={r} r="3.5" /></g>
            </g>
          </g>
        )
      })}
    </svg>
  )
}
