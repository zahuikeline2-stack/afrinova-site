import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo'

export default function Navbar({ t, langue, setLangue }) {
  const [ouvert, setOuvert] = useState(false)
  const fermer = () => setOuvert(false)
  const liens = [
    { nom: t.navAbout, vers: '/a-propos' },
    { nom: t.navForm, vers: '/formations' },
    { nom: t.navEtapes, vers: '/comment-ca-marche' },
    { nom: t.navEnt, vers: '/entreprises' },
    { nom: 'FAQ', vers: '/faq' },
    { nom: 'Contact', vers: '/contact' },
  ]
  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      {/* Barre du haut : hauteur fixe, pour que rien ne bouge entre FR et EN */}
      <div className="flex h-10 items-center justify-between gap-3 bg-[#0A1E3A] px-[4%] text-xs text-[#C9D6E8]">
        <span className="truncate">{t.lieu}</span>
        <div className="flex shrink-0 rounded-full bg-white/10 p-0.5">
          {['fr', 'en'].map((code) => (
            <button key={code} onClick={() => setLangue(code)} aria-pressed={langue === code}
              className={`h-8 w-11 cursor-pointer rounded-full font-semibold uppercase transition-colors ${
                langue === code ? 'bg-[#F0C14B] text-[#0A1E3A]' : 'text-white'}`}>
              {code}
            </button>
          ))}
        </div>
      </div>

      <div className="flex h-20 items-center justify-between gap-4 px-[4%]">
        <Link to="/" onClick={fermer} aria-label="AFRINOVA Digital Institute"><Logo /></Link>
        <nav className="hidden items-center gap-5 text-sm font-medium whitespace-nowrap text-[#0B2E5C] min-[1200px]:flex">
          {liens.map((l) => (
            <NavLink key={l.vers} to={l.vers}
              className={({ isActive }) => `relative py-2 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:bg-[#F0C14B] after:transition-transform after:duration-300 hover:text-[#08747A] hover:after:scale-x-100 ${isActive ? 'text-[#08747A] after:scale-x-100' : 'after:scale-x-0'}`}>
              {l.nom}
            </NavLink>
          ))}
          <Link to="/inscription" className="w-32 rounded-full bg-[#F0C14B] py-3 text-center font-semibold text-[#0A1E3A] transition hover:-translate-y-0.5 hover:shadow-lg">{t.inscription}</Link>
        </nav>
        <button onClick={() => setOuvert(!ouvert)} aria-expanded={ouvert} aria-label="Menu"
          className="flex size-11 cursor-pointer items-center justify-center rounded-xl border border-[#D5E3EA] text-[#0B2E5C] min-[1200px]:hidden">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={ouvert ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} />
          </svg>
        </button>
      </div>

      {ouvert && (
        <nav className="flex flex-col gap-1 border-t border-[#D5E3EA] bg-white px-[4%] py-3 font-medium text-[#0B2E5C] min-[1200px]:hidden">
          {liens.map((l) => (
            <NavLink key={l.vers} to={l.vers} onClick={fermer} className="py-3">{l.nom}</NavLink>
          ))}
          <Link to="/inscription" onClick={fermer} className="rounded-full bg-[#F0C14B] py-3 text-center font-semibold text-[#0A1E3A]">{t.inscription}</Link>
        </nav>
      )}
    </header>
  )
}
