export default function Equipe({ t }) {
  return (
    <section className="flex flex-col gap-8 px-[5%] py-20">
      <h2 className="text-4xl text-[#0B2E5C]">{t.teamT}</h2>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex flex-col items-center gap-2.5 rounded-2xl border border-[#D5E3EA] p-7 text-center">
            <div className="flex size-30 items-center justify-center rounded-full bg-[#EEF6F7] text-sm text-[#4A6072]">Photo</div>
            <h3>{t.teamN}</h3>
            <p>{t.teamR}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
