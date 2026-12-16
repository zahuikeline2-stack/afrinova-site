export default function APropos({ t }) {
  return (
    <section id="apropos" className="flex flex-wrap items-center gap-6 md:gap-10 px-[5%] py-10 md:py-14">
      <img src="/images/classe.jpg" alt="" className="h-44 w-full min-w-0 flex-[1_1_300px] rounded-2xl object-cover md:h-72" />
      <div className="flex flex-[1_1_300px] flex-col gap-3">
        <h2 className="text-2xl md:text-3xl text-[#0B2E5C]">{t.who}</h2>
        <p>{t.whoP}</p>
        <div>
          <h3 className="text-[#08747A]">{t.vision}</h3>
          <p>{t.visionP}</p>
        </div>
        <div>
          <h3 className="text-[#08747A]">{t.mission}</h3>
          <p>{t.missionP}</p>
        </div>
      </div>
    </section>
  )
}
