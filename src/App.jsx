import { useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import {
  ANAHTARLAR,
  VARSAYILAN_AYARLAR,
  VARSAYILAN_DERSLER,
  VARSAYILAN_OTURUMLAR,
} from './data/varsayilanlar'
import Zamanlayici from './pages/Zamanlayici'
import Istatistikler from './pages/Istatistikler'
import Dersler from './pages/Dersler'
import Ayarlar from './pages/Ayarlar'
import { useDil } from './i18n/DilContext'

// Üst menüdeki sekmeler
const SEKMELER = [
  { id: 'zamanlayici', ikon: '⏱️' },
  { id: 'istatistikler', ikon: '📊' },
  { id: 'dersler', ikon: '📚' },
  { id: 'ayarlar', ikon: '⚙️' },
]

export default function App() {
  const [aktifSekme, setAktifSekme] = useState('zamanlayici')
  const { t, dil, setDil } = useDil()

  // Uygulamanın tüm verisi burada tutulur ve LocalStorage'a kaydedilir
  const [dersler, setDersler] = useLocalStorage(ANAHTARLAR.dersler, VARSAYILAN_DERSLER)
  const [oturumlar, setOturumlar] = useLocalStorage(ANAHTARLAR.oturumlar, VARSAYILAN_OTURUMLAR)
  const [ayarlarKayitli, setAyarlar] = useLocalStorage(ANAHTARLAR.ayarlar, VARSAYILAN_AYARLAR)
  const [seciliDersId, setSeciliDersId] = useLocalStorage(ANAHTARLAR.seciliDers, VARSAYILAN_DERSLER[0].id)

  // Sonradan eklenen bir ayar eski kayıtta yoksa varsayılanı kullan
  const ayarlar = { ...VARSAYILAN_AYARLAR, ...ayarlarKayitli }

  const veri = {
    dersler, setDersler, oturumlar, setOturumlar, ayarlar, setAyarlar, seciliDersId, setSeciliDersId,
  }

  return (
    <div className="min-h-screen">
      <header>
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-4 py-5 sm:flex-row sm:justify-between">
          <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-pembe">
            <span aria-hidden="true">⏱️</span> Focus
          </h1>

          <nav aria-label={t('anaMenu')} className="grid grid-cols-2 gap-1 sm:flex">
            {SEKMELER.map((sekme) => {
              const aktif = sekme.id === aktifSekme
              return (
                <button
                  key={sekme.id}
                  onClick={() => setAktifSekme(sekme.id)}
                  aria-current={aktif ? 'page' : undefined}
                  className={`flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    aktif ? 'bg-pembe-acik text-pembe-koyu' : 'text-gri hover:text-murekkep'
                  }`}
                >
                  <span aria-hidden="true">{sekme.ikon}</span>
                  {t(`sekme_${sekme.id}`)}
                </button>
              )
            })}
          </nav>

          {/* Dil seçimi: TR / EN */}
          <div role="group" aria-label={t('dilDegistir')} className="flex rounded-full bg-white p-1 text-xs font-bold shadow-sm">
            {['tr', 'en'].map((d) => (
              <button
                key={d}
                onClick={() => setDil(d)}
                aria-pressed={dil === d}
                className={`rounded-full px-3 py-1.5 tracking-wide transition ${dil === d ? 'bg-pembe text-white' : 'text-gri hover:text-murekkep'}`}
              >
                {d.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 pb-10 pt-2">
        {aktifSekme === 'zamanlayici' && <Zamanlayici {...veri} />}
        {aktifSekme === 'istatistikler' && <Istatistikler {...veri} />}
        {aktifSekme === 'dersler' && <Dersler {...veri} />}
        {aktifSekme === 'ayarlar' && <Ayarlar {...veri} />}
      </main>

      <footer className="pb-8 text-center text-sm text-gri">
        {t('altBilgi')}
      </footer>
    </div>
  )
}
