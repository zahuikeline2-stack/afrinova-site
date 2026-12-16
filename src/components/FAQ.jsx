export default function FAQ({ t }) {
  return (
    <section id="faq" className="flex flex-col gap-8 px-[5%] py-10 md:py-14">
      <h2 className="text-2xl md:text-3xl text-[#0B2E5C]">{t.faqT}</h2>
      <div className="flex flex-col gap-3">
        {[0, 1, 2, 3].map((i) => (
          <details key={i} className="rounded-2xl border border-[#D5E3EA] px-5">
            <summary className="cursor-pointer py-3.5 font-semibold">{t[`faq${i}q`]}</summary>
            <p className="pb-4">{t[`faq${i}a`]}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
