export default function APropos({ t }) {
  return (
    <section id="apropos" className="flex flex-wrap items-center gap-12 px-[5%] py-20">
      <img src="/images/classe.jpg" alt="" className="w-full min-w-0 flex-[1_1_340px] rounded-3xl" />
      <div className="flex flex-[1_1_300px] flex-col gap-5">
        <h2 className="text-4xl text-[#0B2E5C]">{t.who}</h2>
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
