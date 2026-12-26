import { useState, type ImgHTMLAttributes } from 'react'
import { cx } from '../helpers'

// print de projeto. O navegador escolhe entre a cópia de 1280px (nome-1280.webp), que serve celulares e telas comuns e ocupa um quarto da memória,
// e a original de 2560px. Aparece aos poucos quando termina de carregar; até lá fica o fundo do painel
export function Img({ src, alt, className = '', ...props }: ImgHTMLAttributes<HTMLImageElement> & { src: string; sizes: string }) {
  const [done, setDone] = useState(false)
  return (
    <img {...props} srcSet={`${src.replace('.webp', '-1280.webp')} 1280w, ${src} 2560w`} src={src} alt={alt} className={cx(className, !done && 'opacity-0')}
      // já em cache pode estar pronta antes do onLoad
      ref={el => { if (el?.complete) setDone(true) }} onLoad={() => setDone(true)}
      // sem a cópia menor (projeto novo), volta para a original; se nem ela abrir, aparece assim mesmo, para o texto alternativo não sumir
      onError={e => { if (e.currentTarget.srcset) e.currentTarget.srcset = ''; else setDone(true) }} />
  )
}
