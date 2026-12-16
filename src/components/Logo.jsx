// Le logo est écrit en code (SVG + texte) : net à toutes les tailles.
export default function Logo({ clair = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg width="38" height="38" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M32 5 8 57h12l12-28 12 28h12L32 5Z" fill={clair ? '#3ED0D0' : '#0B2E5C'} />
        <path d="M32 5 44 31 38 43 32 29Z" fill="#0E9AA0" />
        <path className="logo-trait" d="M3 46C20 48 46 36 61 14" stroke="#F0C14B" strokeWidth="4.5" strokeLinecap="round" pathLength="1" />
      </svg>
      <span className="flex flex-col leading-none" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
        <span className={`text-[17px] font-bold tracking-wide ${clair ? 'text-white' : 'text-[#0B2E5C]'}`}>AFRINOVA</span>
        <span className={`mt-0.5 text-[13px] font-bold tracking-[0.12em] ${clair ? 'text-[#3ED0D0]' : 'text-[#08747A]'}`}>DIGITAL</span>
        <span className={`mt-0.5 text-[7.5px] font-medium tracking-[0.42em] ${clair ? 'text-[#C9D6E8]' : 'text-[#0B2E5C]'}`}>INSTITUTE</span>
      </span>
    </span>
  )
}
