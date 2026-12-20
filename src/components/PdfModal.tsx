import { useEffect } from 'react'
import { useApp } from '../context/AppContext'

interface Props {
  name: string
  issuer: string
  file: string
  onClose: () => void
}

export function PdfModal({ name, issuer, file, onClose }: Props) {
  const { t } = useApp()
  const mobile = window.innerWidth <= 768

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', key)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', key)
    }
  }, [onClose])

  return (
    <div className="overlay" onClick={onClose} role="presentation">
      <div className="modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={name}>
        <div className="mhead">
          <div className="flex flex-col gap-[.15rem]">
            <span className="text-[.95rem]">{name}</span>
            <span className="font-mono text-[.78rem] leading-[normal] text-mute">{issuer}</span>
          </div>
          <div className="flex gap-2">
            <a className="mbtn" href={file} download title={t.download}>↓</a>
            <button className="mbtn" onClick={onClose} title={t.close}>✕</button>
          </div>
        </div>
        {mobile ? (
          <div className="flex flex-none flex-col items-center justify-center gap-4 px-4 pt-5 pb-6">
            <p className="text-center font-mono text-[.88rem] leading-[normal] text-mute">{t.noPrev}</p>
            <a className="btn btn-solid w-full max-w-[220px]" href={file} target="_blank" rel="noopener noreferrer">{t.openPdf}</a>
            <a className="btn btn-ghost w-full max-w-[220px]" href={file} download>{t.dlPdf}</a>
          </div>
        ) : (
          <embed className="w-full flex-1 border-none" src={file} title={name} />
        )}
      </div>
    </div>
  )
}
