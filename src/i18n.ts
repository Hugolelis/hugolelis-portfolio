import type { Lang } from './types'

const pt = {
  h1a: 'Construo para entender,',
  h1b: 'entendo para construir.',
  pitch: 'Sou Hugo Lelis, desenvolvedor de software focado em backend, arquitetura e IA.',
  focus: 'Foco',
  focusMain: 'Backend e APIs',
  focusNote: 'Aplicações com IA e visão computacional',
  menu: 'Menu',
  projects: 'Projetos',
  certs: 'Certificados',
  books: 'Livros',
  about: 'Sobre',
  contact: 'Contato',
  toTop: 'Voltar ao topo',
  langTitle: 'Switch to English',
  themeTitle: 'Alternar tema',

  aboutLead: 'Projeto softwares, modelo bancos relacionais e cuido do ciclo completo de aplicações, do planejamento ao deploy.',
  aboutText: 'Gosto de entender o que as ferramentas escondem e de times onde arquitetura e performance pesam mais do que entregar funcionalidade.',
  timelineTitle: 'Experiências',
  work: 'Trabalho',
  education: 'Formação',
  competition: 'Competição',
  stackTitle: 'Tecnologias',
  stackLang: 'Linguagens',
  stackDb: 'Bancos de dados',
  stackInfra: 'Infra e ferramentas',
  interestsTitle: 'Áreas de interesse',

  booksPick: 'Escolha um livro da estante',

  year: 'Ano',
  type: 'Tipo',
  viewProject: 'Ver projeto',
  viewCode: 'Ver código',
  problem: 'Problema',
  decision: 'Decisão',
  features: 'Funcionalidades',
  others: 'Outros projetos',
  zoom: 'Ampliar',
  prev: 'Imagem anterior',
  next: 'Próxima imagem',

  contactText: 'Um projeto, uma ideia ou uma dúvida sobre algo que construí. É só chamar.',
  pages: 'Páginas',
  social: 'Redes',
  cv: 'Currículo',
  viewPdf: 'Ver PDF',
  openPdf: 'Abrir PDF',
  download: 'Baixar PDF',
  close: 'Fechar',
  noPrev: 'Pré-visualização indisponível.',
  built: 'Feito com React e TypeScript',

  notFoundTitle: 'Essa página não existe.',
  notFoundText: 'O endereço pode ter mudado ou ter sido digitado errado. A página inicial tem tudo o que há por aqui.',
  notFoundHome: 'Ir para o início',
}

type Dict = Record<keyof typeof pt, string>

const en: Dict = {
  h1a: 'I build to understand,',
  h1b: 'I understand to build.',
  pitch: 'I’m Hugo Lelis, a software developer focused on backend, architecture and AI.',
  focus: 'Focus',
  focusMain: 'Backend and APIs',
  focusNote: 'AI applications and computer vision',
  menu: 'Menu',
  projects: 'Projects',
  certs: 'Certificates',
  books: 'Books',
  about: 'About',
  contact: 'Contact',
  toTop: 'Back to top',
  langTitle: 'Mudar para português',
  themeTitle: 'Toggle theme',

  aboutLead: 'I design software, model relational databases and own the full lifecycle of applications, from planning to deploy.',
  aboutText: 'I like understanding what tools hide, and teams where architecture and performance matter more than shipping features.',
  timelineTitle: 'Experiences',
  work: 'Work',
  education: 'Education',
  competition: 'Competition',
  stackTitle: 'Tech stack',
  stackLang: 'Languages',
  stackDb: 'Databases',
  stackInfra: 'Infra & tools',
  interestsTitle: 'Areas of interest',

  booksPick: 'Pick a book from the shelf',

  year: 'Year',
  type: 'Type',
  viewProject: 'View project',
  viewCode: 'View code',
  problem: 'Problem',
  decision: 'Decision',
  features: 'Features',
  others: 'Other projects',
  zoom: 'Enlarge',
  prev: 'Previous image',
  next: 'Next image',

  contactText: 'A project, an idea or a question about something I built. Just reach out.',
  pages: 'Pages',
  social: 'Social',
  cv: 'Resume',
  viewPdf: 'View PDF',
  openPdf: 'Open PDF',
  download: 'Download PDF',
  close: 'Close',
  noPrev: 'Preview unavailable.',
  built: 'Built with React and TypeScript',

  notFoundTitle: 'This page doesn’t exist.',
  notFoundText: 'The address may have changed or been mistyped. The home page has everything that is here.',
  notFoundHome: 'Go to the home page',
}

export const dict: Record<Lang, Dict> = { pt, en }
export type { Dict }

export const interests: Record<Lang, string[]> = {
  pt: ['Arquitetura de Sistemas', 'Sistemas Distribuídos', 'Backend e APIs', 'Visão Computacional', 'Bancos Relacionais', 'Performance', 'Testes', 'IA'],
  en: ['System Architecture', 'Distributed Systems', 'Backend & APIs', 'Computer Vision', 'Relational Databases', 'Performance', 'Testing', 'AI'],
}
