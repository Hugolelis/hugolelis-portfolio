import type { Lang } from '../types'

export interface Post {
  /** vira a URL: /blog/<slug> */
  slug: string
  /** AAAA-MM-DD */
  date: string
  title: Record<Lang, string>
  summary: Record<Lang, string>
  /** um parágrafo por item; começando com "## " vira subtítulo */
  body: Record<Lang, string[]>
}

// mais novo primeiro
export const posts: Post[] = [
  {
    slug: 'arquitetura-limpa',
    date: '2026-12-03',
    title: { pt: 'O que Arquitetura Limpa me fez repensar', en: 'What Clean Architecture made me rethink' },
    summary: {
      pt: 'Notas sobre o livro de Robert C. Martin: o que é arquitetura, o S do SOLID, dependências e onde eu não seguiria à risca.',
      en: "Notes on Robert C. Martin's book: what architecture is, the S in SOLID, dependencies, and where I wouldn't follow it to the letter.",
    },
    body: {
      pt: [
        'Comecei Arquitetura Limpa esperando um catálogo de pastas e camadas. O que encontrei foi uma pergunta mais simples: quanto vai custar mudar esse sistema daqui a um ano?',
        '## O que é arquitetura de software',
        'Para o autor, arquitetura é a forma que quem constrói dá ao sistema: como ele é dividido em componentes, como eles se organizam e como conversam entre si. O objetivo não é o desenho em si, e sim reduzir o esforço humano para construir e manter o software. Por isso uma boa arquitetura deixa decisões em aberto pelo maior tempo possível.',
        '## O nome engana no S do SOLID',
        'Responsabilidade única soa como “cada módulo faz uma coisa só”, e o próprio Martin reconhece que o nome não ajuda. Essa regra existe, mas vale para funções. A definição dele: um módulo deve responder a um, e apenas um, ator, ou seja, a um único grupo que pede mudanças. Se o financeiro e o RH dependem da mesma classe, um pedido de um lado pode quebrar o outro.',
        '## Os outros quatro princípios',
        'Aberto/fechado (O): um software deve estar aberto para extensão e fechado para modificação. Um comportamento novo deveria entrar como código novo, sem reescrever o que já funciona.',
        'Substituição de Liskov (L): peças que cumprem o mesmo contrato precisam poder ser trocadas sem que quem as usa perceba.',
        'Segregação de interfaces (I): ninguém deveria depender daquilo que não usa.',
        'Inversão de dependência (D): o código deve depender de abstrações, não de implementações concretas.',
        '## A regra da dependência',
        'A ideia central é que o código de negócio não conhece o que está em volta dele. Banco, framework e interface dependem das regras, nunca o contrário. Parece óbvio até você abrir um projeto em que a regra de desconto importa direto o ORM.',
        '## Banco e framework são detalhes',
        'É a colocação que mais incomoda no começo. Não quer dizer que o banco não importa, e sim que a decisão sobre ele não deveria mandar no resto. Quando a regra roda em um teste sem subir servidor nem banco, a fronteira está no lugar certo.',
        '## A arquitetura deveria gritar o que o sistema faz',
        'Olhando as pastas, dá para saber se aquilo é uma biblioteca, uma clínica ou uma loja? Se a única coisa visível é o nome do framework, a estrutura está contando a história errada.',
        '## Onde eu discordo, ou pelo menos pondero',
        'Aplicar todas as camadas em um CRUD pode criar mais arquivos do que problemas resolvidos. Para mim o livro vale mais como critério do que como receita: separar o que muda por motivos diferentes, e só pagar por uma fronteira quando ela protege alguma coisa.',
      ],
      en: [
        'I started Clean Architecture expecting a catalogue of folders and layers. What I found was a simpler question: how much will it cost to change this system a year from now?',
        '## What software architecture is',
        "To the author, architecture is the shape its builders give to a system: how it is split into components, how they are arranged and how they talk to each other. The goal isn't the diagram itself but lowering the human effort needed to build and maintain the software. That is why a good architecture keeps decisions open for as long as possible.",
        '## The S in SOLID has a misleading name',
        'Single responsibility sounds like "each module does only one thing", and Martin himself admits the name does not help. That rule exists, but it applies to functions. His definition: a module should answer to one, and only one, actor, meaning a single group that asks for changes. If finance and HR depend on the same class, a request from one side can break the other.',
        '## The other four principles',
        'Open/closed (O): software should be open for extension and closed for modification. New behaviour should arrive as new code, without rewriting what already works.',
        'Liskov substitution (L): parts that honour the same contract must be swappable without their users noticing.',
        'Interface segregation (I): nobody should depend on what they do not use.',
        'Dependency inversion (D): code should depend on abstractions, not on concrete implementations.',
        '## The dependency rule',
        'The core idea is that business code knows nothing about what surrounds it. Database, framework and interface depend on the rules, never the other way round. It sounds obvious until you open a project where the discount rule imports the ORM directly.',
        '## The database and the framework are details',
        "This is the claim that bothers you most at first. It doesn't mean the database is unimportant, only that the choice of one shouldn't rule everything else. When a rule runs in a test without a server or a database, the boundary is in the right place.",
        '## Architecture should scream what the system does',
        'Looking at the folders, can you tell whether this is a library, a clinic or a shop? If the only thing visible is the name of the framework, the structure is telling the wrong story.',
        "## Where I disagree, or at least weigh it",
        'Applying every layer to a CRUD can create more files than it solves problems. To me the book is worth more as a criterion than as a recipe: separate what changes for different reasons, and only pay for a boundary when it protects something.',
      ],
    },
  },
]
