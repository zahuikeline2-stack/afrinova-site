import { lienWhatsApp } from '../config'

export default function Entreprises({ t }) {
  return (
    <section className="flex flex-wrap items-center gap-6 bg-[#EEF6F7] px-[5%] py-10 md:py-14">
      <div className="flex flex-[1_1_300px] flex-col items-start gap-3">
        <h1 className="text-2xl md:text-3xl text-[#0B2E5C]">{t.entT}</h1>
        <p>{t.entP}</p>
        <a href={lienWhatsApp(t.msgDevis)} target="_blank" rel="noreferrer" className="rounded-full bg-[#0B2E5C] px-5 py-2.5 text-sm font-semibold text-white">{t.entB}</a>
      </div>
      <img src="/images/classe.jpg" alt="" className="h-36 w-full min-w-0 flex-[1_1_300px] rounded-2xl object-cover md:h-60" />
    </section>
  )
}
