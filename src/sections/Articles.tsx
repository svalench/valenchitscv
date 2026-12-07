import { ArrowUpRight } from 'lucide-react'
import { useLang } from '../i18n'
import { mediumArticles, openSourceLibraries } from '../data'
import SectionHead from './SectionHead'

export default function Articles() {
  const { t } = useLang()

  return (
    <section id="articles" className="border-t border-white/10 px-6 py-20 md:px-12 lg:py-28">
      <SectionHead label={t.articles.label} heading={t.articles.heading} sub={t.articles.sub} />

      <div className="grid gap-5 md:grid-cols-2">
        {mediumArticles.map((article) => {
          const localized = t.articles.items.find((item) => item.slug === article.slug)
          const related = article.relatedLibrary
            ? openSourceLibraries.find((lib) => lib.name === article.relatedLibrary)
            : undefined

          return (
            <article
              key={article.url}
              className="reveal group flex flex-col rounded-3xl border border-white/10 bg-[#151519]/75 p-7 transition-all hover:-translate-y-1 hover:border-[#ff5a1f]/50"
            >
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 flex-col outline-offset-4"
              >
                <h3 className="text-[15px] font-medium leading-snug text-white/90 transition-colors group-hover:text-[#ff8c42] md:text-base">
                  {article.title}
                </h3>
                {localized?.desc && (
                  <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-white/75">{localized.desc}</p>
                )}
                <p className="mt-4 font-mono2 text-[11px] text-white/60">
                  Medium · {article.dateLabel}
                </p>
              </a>

              {related && (
                <p className="mt-4 border-t border-white/10 pt-4 text-[12px] text-white/70">
                  {t.articles.relatedPrefix}{' '}
                  <a
                    href="#opensource"
                    className="font-mono2 font-medium text-[#ff5a1f] underline-offset-2 hover:text-[#ff8c42] hover:underline"
                  >
                    {related.name}
                  </a>
                </p>
              )}

              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 self-start text-[13px] font-medium text-[#ff5a1f] opacity-80 transition-opacity hover:opacity-100"
              >
                <span>{t.articles.readOnMedium}</span>
                <ArrowUpRight size={15} aria-hidden />
              </a>
            </article>
          )
        })}
      </div>
    </section>
  )
}