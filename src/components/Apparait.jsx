import { useEffect, useRef, useState } from 'react'

// Fait apparaître son contenu en douceur quand il arrive à l'écran.
export default function Apparait({ children, delai = 0, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observateur = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); observateur.disconnect() }
    }, { threshold: 0.12 })
    observateur.observe(ref.current)
    return () => observateur.disconnect()
  }, [])
  return (
    <div ref={ref} style={{ transitionDelay: `${delai}ms` }}
      className={`apparait ${visible ? 'visible' : ''} ${className}`}>
      {children}
    </div>
  )
}
