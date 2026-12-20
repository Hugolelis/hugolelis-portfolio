import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { ContactModal } from './ContactModal'
import { Reveal } from './Reveal'
import { cx } from '../helpers'

// fecho da página: o que fazer depois de ler (na página Sobre fica mais perto do que vem antes)
export function Closing({ tight = false }: { tight?: boolean }) {
  const { t } = useApp()
  const [open, setOpen] = useState(false)
  return (
    <section className={cx('border-t border-[color-mix(in_srgb,var(--accent)_45%,var(--line))] pt-[clamp(44px,8vw,72px)] text-left', tight ? 'mt-14' : 'mt-[clamp(44px,8vw,72px)]')}>
      <Reveal className="flex flex-wrap items-center justify-between gap-x-12 gap-y-[1.6rem]">
        <div>
          <h2 className="m-0 text-[length:clamp(1.8rem,3.6vw,2.6rem)] leading-[1.1] font-light tracking-[-.035em]">{t.closeTitle}</h2>
          <p className="mt-[.7rem] max-w-[40ch] text-[.95rem] leading-[1.6] text-mute">{t.closeText}</p>
        </div>
        <button type="button" className="btn btn-solid w-[150px]" onClick={() => setOpen(true)}>{t.contact}</button>
      </Reveal>
      {open && <ContactModal onClose={() => setOpen(false)} />}
    </section>
  )
}
