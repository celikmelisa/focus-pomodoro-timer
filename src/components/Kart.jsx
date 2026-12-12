// Tüm sayfalarda kullanılan beyaz, yuvarlak köşeli pastel kart
export default function Kart({ baslik, aciklama, children, className = '' }) {
  return (
    <section
      className={`rounded-[32px] bg-white p-6 shadow-[0_12px_40px_rgba(236,111,134,0.12)] sm:p-8 ${className}`}
    >
      {baslik && <h2 className="text-xl font-extrabold text-murekkep">{baslik}</h2>}
      {aciklama && <p className="mt-1 text-sm text-gri">{aciklama}</p>}
      {children}
    </section>
  )
}
