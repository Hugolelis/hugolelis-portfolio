import type { TimelineEntry } from '../types'

// Ordered newest -> oldest.
export const timeline: TimelineEntry[] = [
  {
    id: 'metta-innovations',
    role: { pt: 'Estagiário de Desenvolvimento de Software', en: 'Software Developer Intern' },
    org: { pt: 'Metta Innovations', en: 'Metta Innovations' },
    period: { pt: 'Jul 2025 – hoje', en: 'Jul 2025 – present' },
    current: true,
    category: 'work',
    description: {
      pt: ['Empresa de visão computacional e inteligência artificial'],
      en: ['Computer vision and artificial intelligence company'],
    },
    details: {
      pt: [
        'Desenvolvi e mantive aplicações em C++ e Python, integradas a dois bancos de dados: MySQL e PostgreSQL',
        'Construí interfaces com Qt/QML e containerizei serviços com Docker, padronizando os ambientes',
        'Trabalhei com dumps de banco de dados e Nginx',
        'Escrevi testes unitários e atuei em um time Scrumban (Scrum e Kanban), contribuindo para a qualidade do código',
      ],
      en: [
        'Developed and maintained applications in C++ and Python, integrated with two databases: MySQL and PostgreSQL',
        'Built interfaces with Qt/QML and containerized services with Docker, standardizing environments',
        'Worked with database dumps and Nginx',
        'Wrote unit tests and worked in a Scrumban team (Scrum and Kanban), contributing to code quality',
      ],
    },
    skills: ['C++', 'Python', 'Qt/QML', 'MySQL', 'PostgreSQL', 'Docker', 'Nginx', 'Scrumban'],
  },
  {
    id: 'unifoa',
    role: { pt: 'Sistemas de Informação', en: 'Information Systems' },
    org: { pt: 'UniFoa', en: 'UniFoa' },
    period: { pt: '2024 – 2027', en: '2024 – 2027' },
    current: true,
    category: 'education',
    description: {
      pt: ['Graduação em Sistemas de Informação, com foco em arquitetura de software, algoritmos e desenvolvimento backend'],
      en: ['Information Systems degree, focused on software architecture, algorithms and backend development'],
    },
    details: {
      pt: [
        'Coeficiente de rendimento de 8,9/10, com conclusão prevista para 2027',
        'Monitor bolsista em três disciplinas (Programação Backend, Banco de Dados e Estruturas de Dados e Algoritmos), tirando dúvidas e acompanhando os alunos nos exercícios',
      ],
      en: [
        'GPA of 8.9/10, with graduation expected in 2027',
        'Scholarship teaching assistant for three courses (Backend Programming, Databases, and Data Structures and Algorithms), answering questions and guiding students through exercises',
      ],
    },
    skills: ['Data structures', 'Algorithms', 'Backend', 'Databases'],
  },
  {
    id: 'python2-inatel',
    role: { pt: 'Python 2.0', en: 'Python 2.0' },
    org: { pt: 'Inatel', en: 'Inatel' },
    period: { pt: '2023', en: '2023' },
    category: 'competition',
    description: {
      pt: ['Competição nacional de programação em Python sediada no Inatel. Foi meu primeiro contato com programação e o ponto de partida de tudo o que vem abaixo'],
      en: ['National Python programming competition hosted at Inatel. My first contact with programming, and the starting point for everything below'],
    },
  },
]
