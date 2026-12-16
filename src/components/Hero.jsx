import { Link } from 'react-router-dom'
import { formations } from '../data/formations'

export default function Hero({ t, langue }) {
  const noms = formations.map((f) => f[langue].nom)
  return (
    <>
      <section className="relative overflow-hidden bg-[#0A1E3A] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:min-h-[660px] lg:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col items-start gap-7">
            <p className="entre rounded-full border border-[#F0C14B]/40 px-4 py-2 text-sm font-medium text-[#F0C14B]">{t.slogan}</p>
            <h1 className="entre text-[clamp(34px,4.2vw,54px)] leading-[1.12]" style={{ animationDelay: '.15s' }}>
              {t.hero1} <span className="text-[#3ED0D0]">{t.hero2}</span>
            </h1>
            <p className="entre max-w-xl text-lg text-[#C9D6E8]" style={{ animationDelay: '.3s' }}>{t.heroP}</p>
            <div className="entre flex flex-wrap gap-3" style={{ animationDelay: '.45s' }}>
              <Link to="/formations" className="rounded-full bg-[#F0C14B] px-7 py-3.5 font-semibold text-[#0A1E3A] transition hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(240,193,75,.35)]">{t.discover}</Link>
              <Link to="/inscription" className="rounded-full border border-[#3ED0D0] px-7 py-3.5 font-semibold transition hover:-translate-y-1 hover:bg-[#3ED0D0] hover:text-[#0A1E3A]">{t.inscription}</Link>
            </div>
          </div>
          <div className="entre" style={{ animationDelay: '.3s' }}>
            <img src="/images/hero.jpg" alt="" className="flotte mx-auto w-full max-w-[500px] rounded-[32px] shadow-[0_20px_80px_rgba(62,208,208,.25)]" />
          </div>
        </div>
      </section>
      <div className="overflow-hidden bg-[#08747A] py-4 text-white" aria-hidden="true">
        <div className="defile flex w-max">
          {[...noms, ...noms, ...noms, ...noms].map((nom, i) => (
            <span key={i} className="flex items-center gap-8 pr-8 text-sm font-semibold tracking-wider whitespace-nowrap uppercase">
              {nom}<span className="size-2 rounded-full bg-[#F0C14B]" />
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
