// texto no lugar da imagem, para projetos sem captura de tela
export function Banner({ text }: { text: string }) {
  return <span className="px-6 text-center text-[1.75rem] leading-[1.2] font-medium tracking-[-.02em] text-mute" aria-hidden="true">{text}</span>
}
