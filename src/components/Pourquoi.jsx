export default function Pourquoi({ t }) {
  return (
    <section className="flex flex-col gap-8 px-[5%] py-20">
      <h2 className="text-4xl text-[#0B2E5C]">{t.whyT}</h2>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex flex-col gap-2.5 rounded-2xl border border-[#D5E3EA] p-7 bg-white transition duration-300 hover:-translate-y-2 hover:border-[#0E9AA0] hover:shadow-xl">
            <h3 className="text-[#08747A]">{t[`why${i}t`]}</h3>
            <p>{t[`why${i}p`]}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
