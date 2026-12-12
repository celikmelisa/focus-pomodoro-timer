import { useEffect, useState } from 'react'

/**
 * useState gibi çalışır, ama değeri tarayıcının LocalStorage'ına da kaydeder.
 * Sayfa yenilense bile veri kaybolmaz.
 *
 * @param {string} anahtar   LocalStorage'daki kayıt adı (ör. "odak-dersler")
 * @param {*} baslangic      Kayıt yoksa kullanılacak varsayılan değer
 */
export function useLocalStorage(anahtar, baslangic) {
  const [deger, setDeger] = useState(() => {
    try {
      const kayitli = localStorage.getItem(anahtar)
      return kayitli !== null ? JSON.parse(kayitli) : baslangic
    } catch {
      // Kayıt bozuksa veya LocalStorage kullanılamıyorsa varsayılanla başla
      return baslangic
    }
  })

  // Değer her değiştiğinde LocalStorage'a yaz
  useEffect(() => {
    try {
      localStorage.setItem(anahtar, JSON.stringify(deger))
    } catch {
      // Gizli sekme gibi durumlarda yazma başarısız olabilir; uygulama yine çalışır
    }
  }, [anahtar, deger])

  return [deger, setDeger]
}
