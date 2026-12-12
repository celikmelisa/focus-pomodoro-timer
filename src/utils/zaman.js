// Tarih ve süre yardımcıları
import { CEVIRILER } from '../i18n/ceviriler'

// Verilen ISO tarih bugüne mi ait?
export function bugunMu(isoTarih) {
  const t = new Date(isoTarih)
  const bugun = new Date()
  return (
    t.getFullYear() === bugun.getFullYear() &&
    t.getMonth() === bugun.getMonth() &&
    t.getDate() === bugun.getDate()
  )
}

// Dakikayı okunur metne çevirir: 45 → "45 dk", 75 → "1 sa 15 dk" (İngilizcede "1 h 15 min")
export function sureMetni(dakika, dil = 'tr') {
  const { sa: SA, dk: DK } = CEVIRILER[dil]
  const sa = Math.floor(dakika / 60)
  const dk = dakika % 60
  if (sa === 0) return `${dk} ${DK}`
  return dk === 0 ? `${sa} ${SA}` : `${sa} ${SA} ${dk} ${DK}`
}

// Tarihi yerel saate göre "2026-12-12" biçiminde gün anahtarına çevirir
export function gunAnahtari(tarih) {
  const t = new Date(tarih)
  const ay = String(t.getMonth() + 1).padStart(2, '0')
  const gun = String(t.getDate()).padStart(2, '0')
  return `${t.getFullYear()}-${ay}-${gun}`
}

// Bugünden geriye doğru son N günün Date listesi (en eskiden en yeniye)
export function sonGunler(n) {
  const gunler = []
  for (let i = n - 1; i >= 0; i--) {
    const t = new Date()
    t.setHours(12, 0, 0, 0)
    t.setDate(t.getDate() - i)
    gunler.push(t)
  }
  return gunler
}

// Arka arkaya kaç gün çalışıldı? (bugün henüz çalışılmadıysa dünden geriye sayar)
export function seriHesapla(oturumlar) {
  const calisilanGunler = new Set(oturumlar.map((o) => gunAnahtari(o.tarih)))
  const gun = new Date()
  gun.setHours(12, 0, 0, 0)
  if (!calisilanGunler.has(gunAnahtari(gun))) gun.setDate(gun.getDate() - 1)
  let seri = 0
  while (calisilanGunler.has(gunAnahtari(gun))) {
    seri++
    gun.setDate(gun.getDate() - 1)
  }
  return seri
}
