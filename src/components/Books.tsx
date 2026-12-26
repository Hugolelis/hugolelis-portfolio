import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { useApp } from '../context/AppContext'
import { books } from '../data'
import { Section } from './Section'
import { cx } from '../helpers'

// Estante com os livros de lombada para fora. Clique para puxar um livro (ele gira e mostra a capa),
// clique de novo para guardar. Setas navegam entre os livros e Esc guarda.
export function Books() {
  const { t, lang } = useApp()
  const [open, setOpen] = useState<number | null>(0)
  const [used, setUsed] = useState(false)
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const pick = (i: number | null) => { setUsed(true); setOpen(i) }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') return pick(null)
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const dir = e.key === 'ArrowRight' ? 1 : -1
    const start = open ?? (dir === 1 ? -1 : books.length)
    const next = (start + dir + books.length) % books.length
    pick(next)
    refs.current[next]?.focus()
  }

  return (
    <Section id="livros" title={t.books} media>
      {/* os livros ficam em pé sobre a linha, que é a tábua da estante; os dados do escolhido apoiam na mesma linha */}
      <div className="grid items-end gap-x-8 border-line min-[640px]:grid-cols-3 min-[640px]:border-b">
        <div className={cx('bshelf max-[639px]:border-b max-[639px]:border-line min-[640px]:col-span-2', used && 'used')} onKeyDown={onKeyDown}>
          {books.map((b, i) => (
            <button
              key={b.cover}
              ref={el => { refs.current[i] = el }}
              type="button"
              className={cx('bslot', open === i && 'open')}
              aria-pressed={open === i}
              aria-label={`${b.title[lang]}, ${b.author}`}
              style={{ '--c': b.color, '--i': i } as CSSProperties}
              onClick={() => pick(open === i ? null : i)}
            >
              <span className="bk">
                <span className="bk-front">
                  <img src={(lang === 'en' && b.coverEn) || b.cover} alt="" loading="lazy" decoding="async" draggable={false} />
                </span>
                <span className="bk-spine"><span className="bk-stitle">{b.title[lang]}</span></span>
                <span className="bk-pages" />
              </span>
            </button>
          ))}
        </div>
        {/* todos os textos ficam empilhados na mesma célula: a caixa tem sempre a altura do maior, então a página não pula ao trocar de livro */}
        <div className="show grid items-end py-6 [--i:6]" aria-live="polite">
          <p className={cx('binfo text-mute', open === null && 'on')}>{t.booksPick}</p>
          {books.map((b, i) => (
            <div key={b.cover} className={cx('binfo', open === i && 'on')}>
              <h3 className="text-[1.375rem] leading-[1.3] font-medium tracking-[-.015em]">{b.title[lang]}</h3>
              <p className="mt-1.5 leading-[1.5] text-pretty text-mute">{b.subtitle[lang]}</p>
              <p className="mt-4 text-[.9375rem] leading-[1.5]">{b.author}<span className="block text-mute">{b.tag[lang]}</span></p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
