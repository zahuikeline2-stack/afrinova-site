export default function Etapes({ t }) {
  const etapes = [1, 2, 3]
  const pays = [
    [t.ci, t.ciP],
    [t.lg, t.lgP],
    [t.af, t.afP],
  ]
  return (
    <section id="etapes" className="flex flex-col gap-8 px-[5%] py-20">
      <h2 className="text-4xl text-[#0B2E5C]">{t.etapes}</h2>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {etapes.map((n) => (
          <div key={n} className="flex flex-col gap-2.5 rounded-2xl border border-[#D5E3EA] p-7 bg-white transition duration-300 hover:-translate-y-2 hover:border-[#0E9AA0] hover:shadow-xl">
            <p className="text-4xl font-bold text-[#08747A]">0{n}</p>
            <h3>{t[`s${n}t`]}</h3>
            <p>{t[`s${n}p`]}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-7 bg-[#08747A] px-[5%] py-16 text-white">
        <h2 className="text-3xl">{t.amb}</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {pays.map(([titre, texte]) => (
            <div key={titre}>
              <h3 className="text-2xl">{titre}</h3>
              <p>{texte}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
