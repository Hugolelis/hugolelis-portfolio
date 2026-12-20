import type { Lang } from '../types'

export interface Book {
  title: Record<Lang, string>
  subtitle: Record<Lang, string>
  /** quem assina o livro, como aparece na capa */
  author: string
  /** assunto, em uma ou duas palavras */
  tag: Record<Lang, string>
  /** capa real da edição em português, em public/books */
  cover: string
  /** capa da edição em inglês, quando o livro tem uma (senão o inglês usa a capa em português) */
  coverEn?: string
  /** cor da lombada, tirada da capa */
  color: string
}

// livros que estou lendo (edições em português; no site em inglês, a capa original quando existe)
export const books: Book[] = [
  { title: { pt: 'Arquitetura Limpa', en: 'Clean Architecture' }, tag: { pt: 'Arquitetura de software', en: 'Software architecture' }, subtitle: { pt: 'O Guia do Artesão para Estrutura e Design de Software', en: "A Craftsman's Guide to Software Structure and Design" }, author: 'Robert C. Martin', cover: '/books/arquitetura-limpa.webp', coverEn: '/books/clean-architecture.webp', color: '#12315a' },
  { title: { pt: 'Docker: Zero To Hero', en: 'Docker: Zero To Hero' }, tag: { pt: 'Containers e DevOps', en: 'Containers and DevOps' }, subtitle: { pt: 'Construa, teste e implante aplicações rapidamente', en: 'Build, Test, And Deploy Applications Fast' }, author: 'Rob Botwright', cover: '/books/docker-zero-to-hero.webp', color: '#2c6a7f' },
  { title: { pt: 'Entendendo Algoritmos', en: 'Grokking Algorithms' }, tag: { pt: 'Algoritmos', en: 'Algorithms' }, subtitle: { pt: 'Um Guia Ilustrado para Programadores e Outros Curiosos', en: 'An Illustrated Guide for Programmers and Other Curious People' }, author: 'Aditya Y. Bhargava', cover: '/books/entendendo-algoritmos.webp', coverEn: '/books/grokking-algorithms.webp', color: '#b3261e' },
  { title: { pt: 'TDD', en: 'TDD' }, tag: { pt: 'Testes', en: 'Testing' }, subtitle: { pt: 'Desenvolvimento Guiado por Testes', en: 'Test-Driven Development' }, author: 'Kent Beck', cover: '/books/tdd.webp', coverEn: '/books/tdd-by-example.webp', color: '#7a3fa0' },
  { title: { pt: 'Introdução a Data Science', en: 'Introduction to Data Science' }, tag: { pt: 'Ciência de dados', en: 'Data science' }, subtitle: { pt: 'Algoritmos de machine learning e métodos de análise', en: 'Machine learning algorithms and analysis methods' }, author: 'Tatiana Escovedo & Adriano Koshiyama', cover: '/books/introducao-a-data-science.webp', color: '#a85a14' },
]
