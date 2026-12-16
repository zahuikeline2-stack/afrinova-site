// Le logo officiel (public/images/logo-afrinova.jpg).
export default function Logo({ clair = false }) {
  return (
    <img src="/images/logo-afrinova.jpg" alt="AFRINOVA Digital Institute"
      className={`block w-auto ${clair ? 'h-16 rounded-lg' : 'h-14'}`} />
  )
}
