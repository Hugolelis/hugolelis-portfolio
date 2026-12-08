import { useState, type ImgHTMLAttributes } from 'react'

// imagem com um anel girando no lugar até carregar; o pai precisa ser position:relative
export function Img({ alt, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [done, setDone] = useState(false)
  return (
    <>
      {!done && <span className="imgload" aria-hidden="true" />}
      <img {...props} alt={alt} className={done ? undefined : 'pending'}
        // já em cache pode estar pronta antes do onLoad; no erro o anel também sai, senão giraria para sempre
        ref={el => { if (el?.complete) setDone(true) }} onLoad={() => setDone(true)} onError={() => setDone(true)} />
    </>
  )
}
