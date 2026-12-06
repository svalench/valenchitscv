import { ArrowUpRight, Package, Star } from 'lucide-react'
import { useLang } from '../i18n'
import { openSourceLibraries } from '../data'
import SectionHead from './SectionHead'

export default function OpenSource() {
  const { t } = useLang()

  return (
    <section id="opensource" className="border-t border-white/10 px-6 py-20 md:px-12 lg:py-28">
      <SectionHead label={t.openSource.label} heading={t.openSource.heading} sub={t.openSource.sub} />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {openSourceLibraries.map((meta) => {
          const localized = t.openSource.items.find((item) => item.name === meta.name)
          return (
            <article
              key={meta.name}
              className="reveal group flex flex-col rounded-3xl border border-white/10 bg-[#151519]/75 p-7 transition-all hover:-translate-y-1 hover:border-[#ff5a1f]/50"
            >
              <div className="mb-4 flex items-start justify-between gap-2">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 font-mono2 text-sm text-[#ff5a1f]">
                  {'</>'}
                </span>
                <div className="flex flex-wrap items-center justify-end gap-2">
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono2 text-[10px] font-medium text-white/75">
                    v{meta.version}
                  </span>
                  <span className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-white/75">
                    <Star size={11} className="text-amber-400/90" aria-hidden />
                    {meta.stars}
                  </span>
                </div>
              </div>

              <h3 className="font-mono2 text-[15px] font-semibold text-white group-hover:text-[#ff8c42]">{meta.name}</h3>
              <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-white/75">{localized?.desc}</p>

              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="flex items-center gap-1.5 text-[12px] text-white/75">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3572A5]" />
                  {meta.language}
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={meta.pypi}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/80 transition-colors hover:border-[#ff5a1f]/40 hover:text-[#ff8c42]"
                  >
                    <Package size={12} aria-hidden />
                    PyPI
                  </a>
                  <a
                    href={meta.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-[12px] font-medium text-[#ff5a1f] opacity-90 transition-opacity hover:opacity-100"
                  >
                    {t.openSource.viewRepo}
                    <ArrowUpRight size={13} aria-hidden />
                  </a>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}