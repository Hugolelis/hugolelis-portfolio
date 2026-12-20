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
    // imagem grande + miniaturas ao lado, na largura da coluna do texto (100px: 5 miniaturas ≈ altura da grande)
    <div className="rise d3 mt-12 grid grid-cols-[1fr_100px] items-start gap-3 max-[640px]:grid-cols-1">
      <button className="relative flex aspect-[16/10] w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-[10px] border border-line bg-surface p-0" onClick={() => box.current?.showModal()} aria-label={`${t.zoom}: ${alt(cur)}`}>
        <Img key={images[cur]} src={images[cur]} alt={alt(cur)} className="size-full object-contain" />
      </button>
      {images.length > 1 && (
        <div className="flex flex-col gap-[.6rem] max-[640px]:flex-row">
          {images.map((src, i) => (
            <button key={src} className="group aspect-[16/10] overflow-hidden rounded-md border border-line bg-surface p-0 transition-[border-color] duration-200 aria-[current=true]:border-fg max-[640px]:min-w-0 max-[640px]:flex-1" onClick={() => setCur(i)} aria-label={alt(i)} aria-current={i === cur}>
              {/* inativas escurecidas por filtro, não opacidade: no tema claro a opacidade as deixaria cinza-lavado */}
              <img className="block size-full object-cover [filter:brightness(.55)_saturate(.5)] transition-[filter] duration-200 group-hover:[filter:none] group-aria-[current=true]:[filter:none]" src={src} alt="" />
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
