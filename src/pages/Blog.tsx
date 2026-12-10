import { Link } from '../components/Link'
import { Reveal } from '../components/Reveal'
import { useApp } from '../context/AppContext'
import { posts } from '../data/posts'
import type { Lang } from '../types'

const day = (iso: string, lang: Lang) =>
  new Date(`${iso}T00:00`).toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })

const COMPACT = 2 // na home: os mais novos e um "Ver todos"

export function Blog({ compact = false }: { compact?: boolean }) {
  const { t, lang } = useApp()
  const list = compact ? posts.slice(0, COMPACT) : posts
  return (
    <div className="page">
      <section className="narrow">
        <Reveal>
          <div className="head">
            {compact
              ? <h2 className="sec">Blog</h2>
              : <span className="eyebrow">Blog · {posts.length}</span>}
            {!compact && <h1 className="title">{t.blogTitle}</h1>}
          </div>
        </Reveal>
        <ul className="posts">
          {list.map((p, i) => (
            <li key={p.slug}>
              {/* mesma entrada em sequência dos cards de projeto */}
              <Reveal delay={(i % 3) * 0.12} rootMargin="0px 0px -140px">
                <Link to={`/blog/${p.slug}`}>
                  <time className="pmeta" dateTime={p.date}>{day(p.date, lang)}</time>
                  <h2>{p.title[lang]}</h2>
                  <p>{p.summary[lang]}</p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
        {compact && (
          <Reveal>
            <div className="showmore">
              <Link to="/blog" className="btn solid viewall">{t.viewAll} <span aria-hidden="true">→</span></Link>
            </div>
          </Reveal>
        )}
      </section>
    </div>
  )
}

export function BlogPost({ slug }: { slug: string }) {
  const { t, lang } = useApp()
  const post = posts.find(p => p.slug === slug)
  return (
    <div className="page">
      <article className="narrow post rise">
        <Link to="/blog" className="back"><span aria-hidden="true">←</span> {t.back}</Link>
        {post ? (
          <>
            <time className="pmeta" dateTime={post.date}>{day(post.date, lang)}</time>
            <h1 className="ptitle">{post.title[lang]}</h1>
            {post.body[lang].map(b => b.startsWith('## ') ? <h2 key={b}>{b.slice(3)}</h2> : <p key={b}>{b}</p>)}
          </>
        ) : <p>{t.postNotFound}</p>}
      </article>
    </div>
  )
}
