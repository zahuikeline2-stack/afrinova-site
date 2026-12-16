import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { formations } from '../data/formations'
import { lienWhatsApp } from '../config'

const champ = 'h-11 w-full min-w-0 rounded-xl border border-[#9FBFC5] bg-white px-4 font-normal'

export default function Inscription({ t, langue }) {
  const [params] = useSearchParams()
  const [form, setForm] = useState({ nom: '', tel: '', email: '', formation: params.get('formation') ?? '', message: '' })
  const changer = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  function envoyer(e) {
    e.preventDefault()
    const choisie = formations.find((f) => String(f.id) === form.formation)
    const lignes = [
      t.formIntro,
      `${t.fNom} : ${form.nom}`,
      `${t.fTel} : ${form.tel}`,
      form.email && `Email : ${form.email}`,
      choisie && `${t.fFormation} : ${choisie[langue].nom}`,
      form.message && `${t.fMessage} : ${form.message}`,
    ].filter(Boolean)
    window.location.assign(lienWhatsApp(lignes.join('\n')))
  }

  return (
    <section className="bg-[#EEF6F7] px-[5%] py-6 md:py-12">
      <form onSubmit={envoyer} className="mx-auto grid max-w-2xl grid-cols-2 gap-3 rounded-2xl bg-white p-4 md:p-6 font-medium">
        <h1 className="col-span-2 text-xl text-[#0B2E5C] md:text-2xl">{t.formTitre}</h1>
        <label className="flex min-w-0 flex-col justify-end gap-1.5">{t.fNom} *<input className={champ} name="nom" required value={form.nom} onChange={changer} /></label>
        <label className="flex min-w-0 flex-col justify-end gap-1.5">{t.fTel} *<input className={champ} name="tel" type="tel" required value={form.tel} onChange={changer} /></label>
        <label className="col-span-2 flex min-w-0 flex-col justify-end gap-1.5 md:col-span-1">Email<input className={champ} name="email" type="email" value={form.email} onChange={changer} /></label>
        <label className="col-span-2 flex min-w-0 flex-col justify-end gap-1.5 md:col-span-1">{t.fFormation} *
          <select className={champ} name="formation" required value={form.formation} onChange={changer}>
            <option value="">{t.fChoisir}</option>
            {formations.map((f) => <option key={f.id} value={f.id}>{f[langue].nom}</option>)}
          </select>
        </label>
        <label className="col-span-2 flex flex-col gap-1.5">{t.fMessage}<textarea className={`${champ} h-24 py-3`} name="message" value={form.message} onChange={changer} /></label>
        <button className="col-span-2 cursor-pointer rounded-full bg-[#0E7A3E] px-6 py-3 font-semibold text-white">{t.fEnvoyer}</button>
        <p className="col-span-2 text-sm font-normal text-[#4A6072]">{t.fNote}</p>
      </form>
    </section>
  )
}
