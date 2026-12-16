import { lienWhatsApp, NUMERO_AFFICHE, LIEU_CARTE } from '../config'

export default function Contact({ t }) {
  const q = encodeURIComponent(LIEU_CARTE)
  return (
    <section className="flex flex-wrap items-center gap-6 bg-[#0A1E3A] px-[5%] py-10 md:py-14 text-white">
      <div className="flex flex-[1_1_300px] flex-col items-start gap-4">
        <h1 className="text-2xl md:text-3xl">{t.interested}</h1>
        <p className="text-[#C9D6E8]">{t.contactP}</p>
        <div><h3 className="text-[#3ED0D0]">{t.lieuT}</h3><p>{t.lieu}</p></div>
        <a href={lienWhatsApp(t.msgContact)} target="_blank" rel="noreferrer" className="rounded-full bg-[#F0C14B] px-5 py-2.5 text-sm font-semibold text-[#0A1E3A]">WhatsApp : {NUMERO_AFFICHE}</a>
        <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noreferrer" className="rounded-full border border-[#3ED0D0] px-5 py-2.5 text-sm font-semibold">{t.itineraire}</a>
      </div>
      <iframe title={t.lieuT} src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy"
        className="h-56 md:h-80 min-w-0 flex-[1_1_320px] rounded-3xl border-0 bg-white" />
    </section>
  )
}
