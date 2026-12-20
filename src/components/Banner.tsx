// texto no lugar da imagem, para projetos sem captura de tela
export function Banner({ text }: { text: string }) {
  return <pre className="m-0 text-center font-mono text-[1.6rem] leading-[1.3] font-semibold tracking-[.08em] text-fg uppercase" aria-hidden="true">{text}</pre>
}
