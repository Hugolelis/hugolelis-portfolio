import { useState, type ImgHTMLAttributes } from 'react'
import { cx } from '../helpers'

// imagem com um anel girando no lugar até carregar; o pai precisa ser position:relative
export function Img({ alt, className = '', ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [done, setDone] = useState(false)
  return (
    <>
      {!done && <span className="absolute top-1/2 left-1/2 -mt-3.5 -ml-3.5 size-7 animate-spin rounded-full border-2 border-[color-mix(in_srgb,var(--fg)_18%,transparent)] border-t-fg" aria-hidden="true" />}
      <img {...props} alt={alt} className={cx(className, !done && 'opacity-0')}
        // já em cache pode estar pronta antes do onLoad; no erro o anel também sai, senão giraria para sempre
        ref={el => { if (el?.complete) setDone(true) }} onLoad={() => setDone(true)} onError={() => setDone(true)} />
    </>
  )
}
