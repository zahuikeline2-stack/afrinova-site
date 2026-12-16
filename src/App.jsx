import { useEffect, useState } from 'react'
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { textes } from './data/traductions'
import { AFFICHER_EQUIPE } from './config'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './components/Hero'
import APropos from './components/APropos'
import Formations from './components/Formations'
import Etapes from './components/Etapes'
import Pourquoi from './components/Pourquoi'
import Entreprises from './components/Entreprises'
import Equipe from './components/Equipe'
import FAQ from './components/FAQ'
import Apparait from './components/Apparait'
import BoutonWhatsApp from './components/BoutonWhatsApp'
import FormationDetail from './pages/FormationDetail'
import Inscription from './pages/Inscription'
import Contact from './pages/Contact'

function lireLangue() {
  try { return localStorage.getItem('langue') === 'en' ? 'en' : 'fr' } catch { return 'fr' }
}

function HautDePage() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return null
}

export default function App() {
  const [langue, setLangue] = useState(lireLangue)
  const t = textes[langue]

  useEffect(() => {
    document.documentElement.lang = langue
    try { localStorage.setItem('langue', langue) } catch { /* pas grave */ }
  }, [langue])

  const p = { t, langue }
  return (
    <HashRouter>
      <HautDePage />
      <Navbar {...p} setLangue={setLangue} />
      <main>
        <Routes>
          <Route path="/" element={<><Hero {...p} /><Apparait><APropos {...p} /></Apparait><Formations {...p} /><Apparait><Pourquoi {...p} /></Apparait></>} />
          <Route path="/a-propos" element={<><Apparait><APropos {...p} /></Apparait><Apparait><Pourquoi {...p} /></Apparait>{AFFICHER_EQUIPE && <Apparait><Equipe {...p} /></Apparait>}</>} />
          <Route path="/formations" element={<Formations {...p} />} />
          <Route path="/formations/:id" element={<FormationDetail {...p} />} />
          <Route path="/comment-ca-marche" element={<Apparait><Etapes {...p} /></Apparait>} />
          <Route path="/entreprises" element={<Apparait><Entreprises {...p} /></Apparait>} />
          <Route path="/faq" element={<Apparait><FAQ {...p} /></Apparait>} />
          <Route path="/inscription" element={<Inscription {...p} />} />
          <Route path="/contact" element={<Contact {...p} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer {...p} />
      <BoutonWhatsApp />
    </HashRouter>
  )
}
