import { useState } from 'react'
import { Link } from 'react-router-dom'
import Apparait from './Apparait'
import { formations } from '../data/formations'

const simplifier = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

export default function Formations({ t, langue }) {
  const [recherche, setRecherche] = useState('')
  const visibles = formations.filter((f) => simplifier(f[langue].nom).includes(simplifier(recherche)))

  return (
    <section className="flex flex-col gap-5 bg-[#EEF6F7] px-[5%] py-10 md:py-14">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <h2 className="text-2xl md:text-3xl text-[#0B2E5C]">{t.areas}</h2>
        <label className="flex flex-[1_1_220px] md:flex-[0_1_280px] flex-col gap-1.5 font-medium">
          {t.searchL}
          <input type="search" value={recherche} placeholder={t.ph} onChange={(e) => setRecherche(e.target.value)}
            className="h-10 rounded-full border border-[#9FBFC5] bg-white px-4" />
        </label>
      </div>
      <div className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {visibles.map((f, i) => (
          <Apparait key={f.id} delai={(i % 3) * 120}>
          <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="overflow-hidden">
            <img src={f.img} alt="" className="h-20 w-full md:h-28 object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="flex flex-1 flex-col items-start justify-between gap-2 p-3 md:p-4">
              <h3 className="text-sm leading-snug break-words hyphens-auto md:text-base text-[#0B2E5C]">{f[langue].nom}</h3>
              <Link to={`/formations/${f.id}`} className="rounded-full bg-[#0B2E5C] px-3.5 py-1.5 text-xs font-semibold md:text-sm text-white">{t.more}</Link>
            </div>
          </article>
          </Apparait>
        ))}
      </div>
      {visibles.length === 0 && <p>{t.none}</p>}
    </section>
  )
}
