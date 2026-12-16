import Logo from './Logo'

export default function Footer({ t }) {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-2 bg-[#061327] px-[5%] pt-5 pb-20 text-xs md:pb-5 md:pr-24 text-[#A9BAD2]">
      <Logo clair />
      <span>{t.lieu}</span>
      <span>{t.branch}</span>
    </footer>
  )
}
