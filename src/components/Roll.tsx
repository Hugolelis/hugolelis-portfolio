import { Fragment, type CSSProperties } from 'react'

// texto letra por letra, para a animação do hover (.roll em theme/components/buttons.css); as palavras ficam inteiras na quebra de linha
// e quem usa leitor de tela recebe o texto de uma vez só (select-none: senão copiar o e-mail traria os dois textos)
export const Roll = ({ text }: { text: string }) => (
  <>
    <span className="sr-only select-none">{text}</span>
    <span className="roll" aria-hidden="true">
      {text.split(' ').map((word, w, all) => {
        const before = all.slice(0, w).join('').length
        return <Fragment key={w}>{w > 0 && ' '}<span>{[...word].map((c, i) => <span key={i} data-c={c} style={{ '--i': before + i } as CSSProperties}>{c}</span>)}</span></Fragment>
      })}
    </span>
  </>
)
