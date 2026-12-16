import { Link, Navigate, useParams } from 'react-router-dom'
import { formations } from '../data/formations'
import { lienWhatsApp } from '../config'

export default function FormationDetail({ t, langue }) {
  const { id } = useParams()
  const f = formations.find((x) => String(x.id) === id)
  if (!f) return <Navigate to="/formations" replace />
  const { nom, desc } = f[langue]
  return (
    <section className="bg-[#EEF6F7] px-[5%] py-6 md:py-12">
      <article className="mx-auto flex max-w-4xl flex-wrap overflow-hidden rounded-2xl bg-white">
        <img src={f.img} alt="" className="h-44 w-full min-w-0 flex-[1_1_260px] self-start object-cover object-[50%_20%] md:h-64 md:max-w-[340px]" />
        <div className="flex flex-[1_1_300px] flex-col items-start gap-3 p-4 md:p-6">
          <Link to="/formations" className="rounded-full border border-[#9FBFC5] px-3.5 py-1.5 text-sm font-medium text-[#0B2E5C]">{t.back}</Link>
          <h1 className="text-xl leading-tight md:text-2xl text-[#0B2E5C]">{nom}</h1>
          <p>{desc}</p>
          <div><h3 className="text-base text-[#08747A]">{t.approche}</h3><p>{t.approcheP}</p></div>
          <div><h3 className="text-base text-[#08747A]">{t.price}</h3><p>{t.priceP}</p></div>
          <Link to={`/inscription?formation=${f.id}`} className="rounded-full bg-[#0B2E5C] px-5 py-2.5 text-sm font-semibold text-white">{t.inscriptionCours}</Link>
          <a href={lienWhatsApp(t.msgInfo + nom)} target="_blank" rel="noreferrer" className="rounded-full bg-[#F0C14B] px-5 py-2.5 text-sm font-semibold text-[#0A1E3A]">{t.waInfo}</a>
        </div>
      </article>
    </section>
  )
}
