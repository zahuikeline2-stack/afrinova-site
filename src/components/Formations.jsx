import { useState } from 'react'
import { Link } from 'react-router-dom'
import Apparait from './Apparait'
import { formations } from '../data/formations'

const simplifier = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

export default function Formations({ t, langue }) {
  const [recherche, setRecherche] = useState('')
  const visibles = formations.filter((f) => simplifier(f[langue].nom).includes(simplifier(recherche)))

  return (
    <section className="flex flex-col gap-8 bg-[#EEF6F7] px-[5%] py-20">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <h2 className="text-4xl text-[#0B2E5C]">{t.areas}</h2>
        <label className="flex flex-[0_1_320px] flex-col gap-1.5 font-medium">
          {t.searchL}
          <input type="search" value={recherche} placeholder={t.ph} onChange={(e) => setRecherche(e.target.value)}
            className="h-12 rounded-full border border-[#9FBFC5] bg-white px-4" />
        </label>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibles.map((f, i) => (
          <Apparait key={f.id} delai={(i % 3) * 120}>
          <article className="group h-full overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="overflow-hidden">
            <img src={f.img} alt="" className="aspect-[5/6] w-full object-cover object-top transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="flex flex-col items-start gap-2 p-5">
              <h3 className="text-xl leading-snug text-[#0B2E5C]">{f[langue].nom}</h3>
              <Link to={`/formations/${f.id}`} className="rounded-full bg-[#0B2E5C] px-5 py-2.5 font-semibold text-white">{t.more}</Link>
            </div>
          </article>
          </Apparait>
        ))}
      </div>
      {visibles.length === 0 && <p>{t.none}</p>}
    </section>
  )
}
