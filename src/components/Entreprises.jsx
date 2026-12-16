import { lienWhatsApp } from '../config'

export default function Entreprises({ t }) {
  return (
    <section className="flex flex-wrap items-center gap-10 bg-[#EEF6F7] px-[5%] py-16">
      <div className="flex flex-[1_1_300px] flex-col items-start gap-5">
        <h1 className="text-4xl text-[#0B2E5C]">{t.entT}</h1>
        <p>{t.entP}</p>
        <a href={lienWhatsApp(t.msgDevis)} target="_blank" rel="noreferrer" className="rounded-full bg-[#0B2E5C] px-6 py-3.5 font-semibold text-white">{t.entB}</a>
      </div>
      <img src="/images/classe.jpg" alt="" className="w-full min-w-0 flex-[1_1_320px] rounded-3xl" />
    </section>
  )
}
