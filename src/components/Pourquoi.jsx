export default function Pourquoi({ t }) {
  return (
    <section className="flex flex-col gap-5 px-[5%] py-10 md:py-14">
      <h2 className="text-2xl md:text-3xl text-[#0B2E5C]">{t.whyT}</h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 md:[&>*:last-child]:col-span-3 lg:[&>*:last-child]:col-span-1">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex flex-col gap-2.5 rounded-2xl border border-[#D5E3EA] p-3 md:p-4 break-words hyphens-auto bg-white transition duration-300 hover:-translate-y-2 hover:border-[#0E9AA0] hover:shadow-xl">
            <h3 className="text-[#08747A]">{t[`why${i}t`]}</h3>
            <p>{t[`why${i}p`]}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
