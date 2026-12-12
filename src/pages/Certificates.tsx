import { useState } from 'react'
import { Reveal } from '../components/Reveal'
import { PdfModal } from '../components/PdfModal'
import { useApp } from '../context/AppContext'
import { certificates } from '../data'
import type { Certificate } from '../types'

// seção da home (âncora #certificados); cada card abre o PDF no modal
export function Certificates() {
  const { t, lang } = useApp()
  const [selected, setSelected] = useState<Certificate | null>(null)
  return (
    <div className="page" id="certificados">
      <section>
        <Reveal>
          <div className="head"><h2 className="sec">{t.certs}</h2></div>
        </Reveal>
        <div className="gallery certs">
          {certificates.map((c, i) => (
            <div key={c.file}>
              <Reveal delay={(i % 3) * 0.12}>
                <button className="card cert" onClick={() => setSelected(c)}>
                  <span className="cert-top"><span>{c.issuer}</span><span className="year">{c.year}</span></span>
                  <span className="cert-name">{c.name[lang]}</span>
                  <span className="cert-open">{t.openPdf}<i aria-hidden="true">↗</i></span>
                </button>
              </Reveal>
            </div>
          ))}
        </div>
      </section>
      {selected && (
        <PdfModal name={selected.name[lang]} issuer={`${selected.issuer} · ${selected.year}`} file={selected.file} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}
