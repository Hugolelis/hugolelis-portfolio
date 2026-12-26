import { useState, type ImgHTMLAttributes } from 'react'
import { cx } from '../helpers'

// imagem que aparece aos poucos quando termina de carregar; até lá fica o fundo do painel
export function Img({ alt, className = '', ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [done, setDone] = useState(false)
  return (
    <img {...props} alt={alt} className={cx(className, !done && 'opacity-0')}
      // já em cache pode estar pronta antes do onLoad; no erro também aparece, para o texto alternativo não sumir
      ref={el => { if (el?.complete) setDone(true) }} onLoad={() => setDone(true)} onError={() => setDone(true)} />
  )
}
