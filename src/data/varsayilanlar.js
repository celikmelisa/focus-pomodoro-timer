// Uygulamanın veri modeli ve ilk açılıştaki varsayılan değerleri

// LocalStorage anahtarları
export const ANAHTARLAR = {
  dersler: 'focus-dersler',
  oturumlar: 'focus-oturumlar',
  ayarlar: 'focus-ayarlar',
  seciliDers: 'focus-secili-ders',
}

// Dersler: { id, ad, renk }
export const VARSAYILAN_DERSLER = [
  { id: 'matematik', ad: 'Matematik', renk: '#6366f1' },
  { id: 'fizik', ad: 'Fizik', renk: '#f59e0b' },
  { id: 'ingilizce', ad: 'İngilizce', renk: '#10b981' },
]

// Oturumlar: { id, dersId, sure (dakika), tarih (ISO metin) }
// Bir odak süresi tamamlandığında listeye yeni bir oturum eklenir.
export const VARSAYILAN_OTURUMLAR = []

// Ayarlar: süreler dakika cinsindendir
export const VARSAYILAN_AYARLAR = {
  odak: 25,
  kisaMola: 5,
  uzunMola: 15,
  uzunMolaAraligi: 4, // kaç odak oturumunda bir uzun mola verilecek
  ses: true,
}
