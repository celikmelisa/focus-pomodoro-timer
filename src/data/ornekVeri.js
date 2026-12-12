// "Örnek verilerle dene" düğmesi için son 14 güne yayılmış rastgele oturumlar üretir.
// Uygulamayı ilk kez açan biri istatistik ekranını boş görmesin diye eklendi.
export function ornekOturumlarUret(dersler) {
  const oturumlar = []
  for (let gunOnce = 13; gunOnce >= 0; gunOnce--) {
    if (gunOnce > 0 && Math.random() < 0.2) continue // bazı günler boş kalsın
    const adet = 1 + Math.floor(Math.random() * 5) // günde 1-5 pomodoro
    for (let i = 0; i < adet; i++) {
      const t = new Date()
      t.setDate(t.getDate() - gunOnce)
      t.setHours(9 + i * 2, Math.floor(Math.random() * 60), 0, 0)
      if (t > new Date()) t.setTime(Date.now() - (i + 1) * 30 * 60 * 1000)
      const ders = dersler[Math.floor(Math.random() * dersler.length)]
      oturumlar.push({ id: crypto.randomUUID(), dersId: ders?.id ?? null, sure: 25, tarih: t.toISOString() })
    }
  }
  return oturumlar.sort((a, b) => a.tarih.localeCompare(b.tarih))
}
