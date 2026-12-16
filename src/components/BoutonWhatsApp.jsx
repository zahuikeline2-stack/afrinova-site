import { lienWhatsApp } from '../config'

export default function BoutonWhatsApp() {
  return (
    <a href={lienWhatsApp()} target="_blank" rel="noreferrer" aria-label="WhatsApp"
       className="fixed right-5 bottom-5 z-50 flex size-15 items-center justify-center rounded-full bg-[#0E7A3E] text-white shadow-lg">
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.3A8.5 8.5 0 1 1 21 11.5z" />
      </svg>
    </a>
  )
}
