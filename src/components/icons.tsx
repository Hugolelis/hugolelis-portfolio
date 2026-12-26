// logo do portfólio: usa currentColor, então acompanha o tema (claro no escuro, escuro no claro)
export const Logo = () => (
  <svg viewBox="5 6 24 22" width="24" height="22" fill="currentColor" aria-hidden="true">
    <rect x="6" y="7" width="5" height="18" rx="1" opacity="0.15" />
    <rect x="21" y="7" width="5" height="18" rx="1" opacity="0.15" />
    <rect x="6" y="13" width="20" height="6" rx="1" />
    <rect x="6" y="7" width="5" height="6" rx="1" opacity="0.35" />
    <rect x="6" y="19" width="5" height="6" rx="1" opacity="0.35" />
    <rect x="21" y="7" width="5" height="6" rx="1" opacity="0.35" />
    <rect x="21" y="19" width="5" height="6" rx="1" opacity="0.35" />
    <circle cx="27" cy="26" r="1.5" />
  </svg>
)

const stroke = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const

// uma seta só, para a direita; quem usa gira com -rotate-45 (abre fora), rotate-180 (volta) ou -rotate-90 (sobe)
export const ArrowIcon = ({ className }: { className?: string }) => (
  <svg {...stroke} width="16" height="16" className={className}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)

export const CloseIcon = () => (
  <svg {...stroke} width="20" height="20"><path d="M6 6l12 12M18 6 6 18" /></svg>
)

export const DownloadIcon = () => (
  <svg {...stroke} width="20" height="20"><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></svg>
)

export const MenuIcon = () => (
  <svg {...stroke} width="20" height="20"><path d="M4 8.5h16M4 15.5h16" /></svg>
)

// ícones do botão de tema: sol (no escuro, leva ao claro) e lua (no claro, leva ao escuro)
export const SunIcon = () => (
  <svg {...stroke} width="18" height="18">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
)

export const MoonIcon = () => (
  <svg {...stroke} width="18" height="18"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
)
