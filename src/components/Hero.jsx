import { Link } from 'react-router-dom'
import { formations } from '../data/formations'

export default function Hero({ t, langue }) {
  const noms = formations.map((f) => f[langue].nom)
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#0A1E3A] text-white">
        <img src="/images/hero.jpg" alt="" className="absolute inset-0 -z-20 size-full object-cover" />
        {/* Voile sombre pour que les textes restent lisibles */}
        <div className="absolute inset-0 -z-10 bg-[#0A1E3A]/55 md:bg-transparent md:bg-linear-to-r md:from-[#0A1E3A] md:via-[#0A1E3A]/75 md:to-[#0A1E3A]/20" />
        <div className="mx-auto flex min-h-[340px] max-w-7xl flex-col items-start justify-center gap-3 px-[5%] py-8 md:min-h-[380px] md:gap-4">
          <p className="entre rounded-full border border-[#F0C14B]/50 px-3 py-1 text-xs font-medium text-[#F0C14B]">{t.slogan}</p>
          <h1 className="entre max-w-xl text-2xl leading-tight md:text-4xl" style={{ animationDelay: '.15s' }}>
            {t.hero1} <span className="text-[#3ED0D0]">{t.hero2}</span>
          </h1>
          <p className="entre max-w-md text-sm text-[#E3ECF7] md:text-base" style={{ animationDelay: '.3s' }}>{t.heroP}</p>
          <div className="entre flex flex-wrap gap-2" style={{ animationDelay: '.45s' }}>
            <Link to="/formations" className="rounded-full bg-[#F0C14B] px-5 py-2.5 text-sm font-semibold text-[#0A1E3A] transition hover:-translate-y-0.5">{t.discover}</Link>
            <Link to="/inscription" className="rounded-full border border-[#3ED0D0] px-5 py-2.5 text-sm font-semibold transition hover:bg-[#3ED0D0] hover:text-[#0A1E3A]">{t.inscription}</Link>
          </div>
        </div>
      </section>
      <div className="overflow-hidden bg-[#08747A] py-2 text-white" aria-hidden="true">
        <div className="defile flex w-max">
          {[...noms, ...noms, ...noms, ...noms].map((nom, i) => (
            <span key={i} className="flex items-center gap-5 pr-5 text-xs font-semibold tracking-wider whitespace-nowrap uppercase">
              {nom}<span className="size-2 rounded-full bg-[#F0C14B]" />
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
