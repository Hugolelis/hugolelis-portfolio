import type { ReactNode } from 'react'

export function Expandable({ expanded, children }: { expanded: boolean; children: ReactNode }) {
  return (
    <div
      className={`grid transition-[grid-template-rows,opacity] duration-300 ${expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      inert={!expanded}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  )
}
