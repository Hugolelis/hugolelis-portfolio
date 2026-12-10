import { useRef, useState, type KeyboardEvent } from 'react'
import { useApp } from '../context/AppContext'
import { Img } from './Img'

// imagem grande + miniaturas ao lado; clicar na grande abre em tela cheia (<dialog> nativo: Esc, foco e camada de cima de graça)
export function Gallery({ images, title }: { images: string[]; title: string }) {
  const { t } = useApp()
  const [cur, setCur] = useState(0)
  const box = useRef<HTMLDialogElement>(null)
  const go = (d: number) => setCur(i => (i + d + images.length) % images.length)
  const alt = (i: number) => `${title} · ${i + 1}/${images.length}`
  const keys = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') go(-1)
    if (e.key === 'ArrowRight') go(1)
  }

  return (
    <div className="pgal rise d3">
      <button className="pmedia" onClick={() => box.current?.showModal()} aria-label={`${t.zoom}: ${alt(cur)}`}>
        <Img key={images[cur]} src={images[cur]} alt={alt(cur)} />
      </button>
      {images.length > 1 && (
        <div className="thumbs">
          {images.map((src, i) => (
            <button key={src} onClick={() => setCur(i)} aria-label={alt(i)} aria-current={i === cur}>
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}

      {/* clique fora da imagem (no fundo do dialog) fecha */}
      <dialog ref={box} className="lightbox" onKeyDown={keys} onClick={e => e.target === e.currentTarget && box.current?.close()}>
        <img src={images[cur]} alt={alt(cur)} />
        <button className="lb-close" onClick={() => box.current?.close()} aria-label={t.close}>✕</button>
        {images.length > 1 && <>
          <button className="lb-nav prev" onClick={() => go(-1)} aria-label={t.prev}>←</button>
          <button className="lb-nav next" onClick={() => go(1)} aria-label={t.next}>→</button>
          <span className="lb-count">{cur + 1} / {images.length}</span>
        </>}
      </dialog>
    </div>
  )
}
