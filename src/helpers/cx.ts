// junta classes do Tailwind ignorando o que for falso: cx('flex', aberto && 'opacity-100')
export const cx = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(' ')
