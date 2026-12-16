import { lienWhatsApp, NUMERO_AFFICHE } from '../config'

export default function Contact({ t, langue }) {
  const message = langue === 'fr'
    ? 'Bonjour, je souhaite me préinscrire à une formation AFRINOVA.'
    : 'Hello, I would like to pre-register for an AFRINOVA course.'
  return (
    <>
      <section id="contact" className="flex flex-col items-center gap-6 bg-[#0A1E3A] px-[5%] py-20 text-center text-white">
        <h2 className="text-4xl">{t.interested}</h2>
        <p className="max-w-[560px] text-[#C9D6E8]">{t.contactP}</p>
        <a href={lienWhatsApp(message)} target="_blank" rel="noreferrer" className="rounded-full bg-[#F0C14B] px-7 py-4 font-semibold text-[#0A1E3A]">WhatsApp : {NUMERO_AFFICHE}</a>
      </section>
      <footer className="flex flex-wrap justify-between gap-2 bg-[#061327] px-[5%] py-7 text-sm text-[#A9BAD2]">
        <span>AFRINOVA Digital Institute</span>
        <span>{t.branch}</span>
      </footer>
    </>
  )
}
