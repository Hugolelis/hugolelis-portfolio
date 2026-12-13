import { useState } from 'react'
import { Img } from '../components/Img'
import { Reveal } from '../components/Reveal'
import { PdfModal } from '../components/PdfModal'
import { useApp } from '../context/AppContext'
import { certificates } from '../data'
import type { Certificate } from '../types'

// seção da home (âncora #certificados); cada card tem o mesmo desenho dos projetos (prévia, nome e ano, e o emissor no lugar da descrição) e abre o PDF no modal
const preview = (file: string) => file.replace('/courses/', '/courses/previews/').replace('.pdf', '.webp')

export function Certificates() {
  const { t, lang } = useApp()
  const [selected, setSelected] = useState<Certificate | null>(null)
  return (
    <div className="page" id="certificados">
      <section>
        <Reveal>
          <div className="head"><h2 className="sec">{t.certs}</h2></div>
        </Reveal>
        <ul className="gallery flex certs">
          {certificates.map((c, i) => (
            <li key={c.file}>
              <Reveal delay={(i % 3) * 0.12}>
                <button type="button" className="card" onClick={() => setSelected(c)}>
                  <span className="media"><Img src={preview(c.file)} alt="" loading="lazy" /></span>
                  <span className="meta">
                    <span className="name">{c.name[lang]}</span>
                    <span className="year">{c.year}</span>
                  </span>
                  <span className="desc">{c.issuer}</span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      {selected && (
        <PdfModal name={selected.name[lang]} issuer={`${selected.issuer} · ${selected.year}`} file={selected.file} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}
