import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { ContactModal } from './ContactModal'
import { Reveal } from './Reveal'

// fecho da página: o que fazer depois de ler
export function Closing() {
  const { t } = useApp()
  const [open, setOpen] = useState(false)
  return (
    <section className="closing">
      <Reveal>
        <div className="closing-copy">
          <h2 className="closing-title">{t.closeTitle}</h2>
          <p className="closing-text">{t.closeText}</p>
        </div>
        <button type="button" className="btn solid" onClick={() => setOpen(true)}>{t.contact}</button>
      </Reveal>
      {open && <ContactModal onClose={() => setOpen(false)} />}
    </section>
  )
}
