import { useRef, useState, type KeyboardEvent } from 'react'
import { useApp } from '../context/AppContext'
import { ArrowIcon, CloseIcon } from './icons'
import { Img } from './Img'

// tela grande e as miniaturas embaixo; clicar na grande abre em tela cheia (<dialog> nativo: Esc, foco e camada de cima de graça)
export function Gallery({ images, title }: { images: string[]; title: string }) {
  const { t } = useApp()
  const [cur, setCur] = useState(0)
  const box = useRef<HTMLDialogElement>(null)
  const go = (d: number) => setCur(i => (i + d + images.length) % images.length)
  const alt = (i: number) => `${title}, ${i + 1}/${images.length}`
  const keys = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') go(-1)
    if (e.key === 'ArrowRight') go(1)
  }

  return (
    <>
      <button data-scroll className="media w-full cursor-zoom-in" onClick={() => box.current?.showModal()} aria-label={`${t.zoom}: ${alt(cur)}`}>
        <Img key={images[cur]} src={images[cur]} alt={alt(cur)} sizes="(min-width:900px) min(892px,73vw), 95vw" />
      </button>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-3">
          {images.map((src, i) => (
            <button key={src} className="media opacity-45 transition-opacity duration-200 hover:opacity-100 aria-[current=true]:opacity-100" onClick={() => setCur(i)} aria-label={alt(i)} aria-current={i === cur}>
              <Img src={src} alt="" sizes="18vw" />
            </button>
          ))}
        </div>
      )}

      {/* clique fora da imagem (no fundo do dialog) fecha */}
      <dialog ref={box} className="lightbox" onKeyDown={keys} onClick={e => e.target === e.currentTarget && box.current?.close()}>
        <Img key={images[cur]} src={images[cur]} alt={alt(cur)} loading="lazy" sizes="100vw" />
        <button className="lb-btn top-4 right-4" onClick={() => box.current?.close()} aria-label={t.close}><CloseIcon /></button>
        {images.length > 1 && <>
          <button className="lb-btn bottom-4 left-4 min-[640px]:top-1/2 min-[640px]:bottom-auto min-[640px]:-translate-y-1/2" onClick={() => go(-1)} aria-label={t.prev}><ArrowIcon className="rotate-180" /></button>
          <button className="lb-btn right-4 bottom-4 min-[640px]:top-1/2 min-[640px]:bottom-auto min-[640px]:-translate-y-1/2" onClick={() => go(1)} aria-label={t.next}><ArrowIcon /></button>
          <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[.875rem] tabular-nums">{cur + 1} / {images.length}</span>
        </>}
      </dialog>
    </>
  )
}
