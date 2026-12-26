import { useEffect, useRef } from 'react'
import { useApp } from '../context/AppContext'
import { CloseIcon, DownloadIcon } from './icons'

interface Props {
  name: string
  issuer: string
  file: string
  onClose: () => void
}

// PDF numa janela sobre a página (<dialog> nativo: Esc, foco preso e camada de cima de graça); clicar fora fecha
export function PdfModal({ name, issuer, file, onClose }: Props) {
  const { t } = useApp()
  const ref = useRef<HTMLDialogElement>(null)
  const mobile = window.innerWidth <= 768 // navegadores de celular não mostram PDF embutido

  useEffect(() => { if (!ref.current?.open) ref.current?.showModal() }, [])

  return (
    <dialog ref={ref} className="sheet" aria-label={name} onClose={onClose} onClick={e => e.target === e.currentTarget && ref.current?.close()}>
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 items-center justify-between gap-6 border-b border-line py-3.5 pr-3 pl-6">
          <p className="min-w-0 leading-[1.4]"><span className="block font-medium text-pretty">{name}</span><span className="block text-[.875rem] text-mute">{issuer}</span></p>
          <div className="flex text-mute">
            <a className="grid size-11 place-items-center transition-colors duration-200 hover:text-fg" href={file} download title={t.download} aria-label={t.download}><DownloadIcon /></a>
            <button className="grid size-11 place-items-center transition-colors duration-200 hover:text-fg" onClick={() => ref.current?.close()} title={t.close} aria-label={t.close}><CloseIcon /></button>
          </div>
        </div>
        {mobile ? (
          <div className="flex flex-col items-start gap-5 px-6 py-7">
            <p className="text-mute">{t.noPrev}</p>
            <a className="btn" href={file} target="_blank" rel="noopener noreferrer">{t.openPdf}</a>
          </div>
        ) : (
          <embed className="w-full flex-1" src={file} title={name} />
        )}
      </div>
    </dialog>
  )
}
