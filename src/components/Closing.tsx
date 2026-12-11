import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { ContactModal } from './ContactModal'

// fecho da página: o que fazer depois de ler
export function Closing() {
  const { t } = useApp()
  const [open, setOpen] = useState(false)
  return (
    <section className="closing">
      <h2 className="sec">{t.closeTitle}</h2>
      <p className="closing-text">{t.closeText}</p>
      <div className="cta">
        <button type="button" className="btn solid" onClick={() => setOpen(true)}>{t.contact}</button>
      </div>
      {open && <ContactModal onClose={() => setOpen(false)} />}
    </section>
  )
}
