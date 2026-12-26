import { useApp } from '../context/AppContext'
import { timeline } from '../data'

// do mais recente para o mais antigo: período e tipo na primeira coluna; o que foi feito, à vista, nas outras duas
export function Timeline() {
  const { t, lang } = useApp()
  return (
    <ol className="rows [--row:1.75rem] *:gap-y-2">
      {timeline.map(e => (
        <li key={e.id}>
          <div className="text-[.9375rem]">{e.period[lang]}<br />{t[e.category]}</div>
          <div>
            <h3 className="text-[1.125rem] leading-[1.4] font-medium tracking-[-.01em]">{e.org[lang]}</h3>
            <p>{e.role[lang]}</p>
            <div className="mt-3 flex max-w-[62ch] flex-col gap-2.5 text-pretty text-mute">
              {[...e.description[lang], ...(e.details?.[lang] ?? [])].map(l => <p key={l}>{l}.</p>)}
            </div>
            {e.skills && <p className="mt-4 text-[.9375rem]">{e.skills.join(', ')}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}
