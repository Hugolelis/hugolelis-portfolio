import { Section } from '../components/Section'
import { Timeline } from '../components/Timeline'
import { stack } from '../data'
import { useApp } from '../context/AppContext'
import { interests } from '../i18n'

export function About() {
  const { t, lang } = useApp()
  const groups = [
    { label: t.stackLang, items: stack.languages },
    { label: t.stackDb, items: stack.databases },
    { label: t.stackInfra, items: stack.infra },
  ]
  return (
    <div className="still contents">
      <Section as="h1" title={t.about} className="rise pt-[clamp(48px,8vw,112px)]">
        <p className="lead max-w-[34ch]">{t.aboutLead}</p>
        <p className="mt-7 max-w-[60ch] text-[1.0625rem] text-pretty text-mute">{t.aboutText}</p>
      </Section>
      <Section title={t.timelineTitle}><Timeline /></Section>
      <Section title={t.stackTitle}>
        <dl className="rows">
          {groups.map(g => <div key={g.label}><dt>{g.label}</dt><dd>{g.items.join(', ')}</dd></div>)}
        </dl>
      </Section>
      <Section title={t.interestsTitle}>
        <ul className="grid gap-x-8 gap-y-2 min-[640px]:grid-cols-3">{interests[lang].map(i => <li key={i} data-scroll className="show">{i}</li>)}</ul>
      </Section>
    </div>
  )
}
