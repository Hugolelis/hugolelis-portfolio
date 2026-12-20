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
    <div className="page scroll-mt-[30px]" id="certificados">
      <section>
        <Reveal>
          <div className="text-center"><h2 className="sec">{t.certs}</h2></div>
        </Reveal>
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-14 max-[640px]:gap-10 [&>li]:w-[calc((100%_-_4rem)/3)] max-[900px]:[&>li]:w-[calc((100%_-_2rem)/2)] max-[640px]:[&>li]:w-full">
          {certificates.map((c, i) => (
            <li key={c.file}>
              <Reveal delay={(i % 3) * 0.12}>
                <button type="button" className="card" onClick={() => setSelected(c)}>
                  <span className="media"><Img src={preview(c.file)} alt="" loading="lazy" /></span>
                  <span className="meta">
                    <span className="name min-h-[3.2em] text-balance">{c.name[lang]}</span>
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
