import { useState } from 'react'
import { PdfModal } from '../components/PdfModal'
import { Section } from '../components/Section'
import { useApp } from '../context/AppContext'
import { certificates } from '../data'
import { cx } from '../helpers'
import type { Certificate } from '../types'

// seção da home (âncora #certificados): uma lista para ler de uma vez; cada linha abre o PDF no modal
export function Certificates() {
  const { t, lang } = useApp()
  const [selected, setSelected] = useState<Certificate | null>(null)
  return (
    <Section id="certificados" title={t.certs}>
      <ul className="-my-[1.15rem]">
        {certificates.map((c, i) => (
          <li key={c.file} data-scroll className={cx(i > 0 && 'rule')}>
            <button type="button" className="show grid w-full items-baseline gap-x-8 gap-y-0.5 py-[1.15rem] text-left min-[640px]:grid-cols-3" onClick={() => setSelected(c)}>
              <span className="u font-medium text-pretty min-[640px]:col-span-2">{c.name[lang]}</span>
              <span className="flex justify-between gap-4 text-[.9375rem] leading-[1.7] text-mute"><span>{c.issuer}</span><span className="tabular-nums">{c.year}</span></span>
            </button>
          </li>
        ))}
      </ul>
      {selected && (
        <PdfModal name={selected.name[lang]} issuer={`${selected.issuer}, ${selected.year}`} file={selected.file} onClose={() => setSelected(null)} />
      )}
    </Section>
  )
}
