export default function Etapes({ t }) {
  const etapes = [1, 2, 3]
  const pays = [
    [t.ci, t.ciP],
    [t.lg, t.lgP],
    [t.af, t.afP],
  ]
  return (
    <section id="etapes" className="flex flex-col gap-8 px-[5%] py-10 md:py-14">
      <h2 className="text-2xl md:text-3xl text-[#0B2E5C]">{t.etapes}</h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 [&>*:last-child]:col-span-2 md:[&>*:last-child]:col-span-1">
        {etapes.map((n) => (
          <div key={n} className="flex flex-col gap-2.5 rounded-2xl border border-[#D5E3EA] p-3 md:p-4 break-words hyphens-auto bg-white transition duration-300 hover:-translate-y-2 hover:border-[#0E9AA0] hover:shadow-xl">
            <p className="text-2xl font-bold text-[#08747A]">0{n}</p>
            <h3>{t[`s${n}t`]}</h3>
            <p>{t[`s${n}p`]}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-4 rounded-2xl bg-[#08747A] px-[5%] py-8 text-white">
        <h2 className="text-xl md:text-2xl">{t.amb}</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 [&>*:last-child]:col-span-2 md:[&>*:last-child]:col-span-1">
          {pays.map(([titre, texte]) => (
            <div key={titre}>
              <h3 className="text-base md:text-xl">{titre}</h3>
              <p>{texte}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
