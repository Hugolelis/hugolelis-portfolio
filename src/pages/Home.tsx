import { useState } from 'react'
import { Books } from '../components/Books'
import { ArrowIcon } from '../components/icons'
import { Mark } from '../components/Mark'
import { PdfModal } from '../components/PdfModal'
import { Certificates } from './Certificates'
import { Projects } from './Projects'
import { useApp } from '../context/AppContext'
import { stack, timeline } from '../data'

// ordem de entrada dos blocos do hero (theme/components/buttons.css)
const step = (n: number) => ({ '--i': n }) as React.CSSProperties

export function Home() {
  const { t, lang } = useApp()
  const [cvOpen, setCvOpen] = useState(false)
  // em que foca, onde estuda e com o que trabalha; o emprego atual fica só na página Sobre
  const facts = [
    { label: t.focus, value: t.focusMain, note: t.focusNote },
    ...timeline.filter(e => e.current && e.category === 'education').map(e => ({ label: t.education, value: e.org[lang], note: e.role[lang] })),
    { label: t.stackLang, value: stack.languages.join(', '), note: '' },
    { label: t.stackDb, value: stack.databases.join(', '), note: '' },
  ]
  return (
    <>
      <section data-scroll="out" className="wrap flex min-h-[min(calc(100dvh_-_65px),860px)] flex-col">
        <div className="grid flex-1 items-center gap-x-8 gap-y-12 py-14 min-[640px]:grid-cols-[1fr_164px] min-[900px]:grid-cols-4">
          <div className="recede min-[900px]:col-span-3">
            <h1 className="text-[length:clamp(2.75rem,5.5vw,5rem)] leading-[1.04] font-[450] tracking-[-.04em]">
              <span className="rise block">{t.h1a}</span>
              <span className="rise block text-mute" style={step(1)}>{t.h1b}</span>
            </h1>
            <p className="rise mt-8 max-w-[44ch] text-[length:clamp(1.0625rem,1.4vw,1.25rem)] leading-[1.5] text-pretty" style={step(3)}>{t.pitch}</p>
            <div className="rise mt-9 flex flex-wrap items-center gap-x-8 gap-y-4" style={step(4)}>
              <button type="button" className="btn" onClick={() => setCvOpen(true)}>{t.cv}</button>
              <a className="link" href="https://github.com/Hugolelis" target="_blank" rel="noreferrer">GitHub<ArrowIcon className="-rotate-45" /></a>
              <a className="link" href="https://www.linkedin.com/in/hugolelis/" target="_blank" rel="noreferrer">LinkedIn<ArrowIcon className="-rotate-45" /></a>
            </div>
          </div>
          <Mark className="w-full max-w-[164px] max-[639px]:hidden min-[900px]:max-w-none" />
        </div>
        <dl className="rise grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line py-7 text-[.9375rem] leading-[1.45] min-[900px]:grid-cols-4" style={step(6)}>
          {facts.map(f => (
            <div key={f.label}>
              <dt className="text-mute">{f.label}</dt>
              <dd className="mt-1 font-medium">{f.value}</dd>
              {f.note && <dd className="text-mute">{f.note}</dd>}
            </div>
          ))}
        </dl>
      </section>
      <Projects />
      <Certificates />
      <Books />
      {cvOpen && <PdfModal name={t.cv} issuer="Hugo de Lelis" file="/Hugolelis_cv.pdf" onClose={() => setCvOpen(false)} />}
    </>
  )
}
