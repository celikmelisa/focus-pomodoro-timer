import { useState } from 'react'
import Kart from '../components/Kart'
import { bitisSesiCal } from '../utils/ses'
import { VARSAYILAN_AYARLAR, VARSAYILAN_DERSLER } from '../data/varsayilanlar'
import { useDil } from '../i18n/DilContext'

// Ayarlanabilir süreler: anahtar, etiket, birim ve sınırlar
const SURELER = [
  { anahtar: 'odak', birim: 'birimDakika', min: 5, max: 90, nokta: 'bg-pembe' },
  { anahtar: 'kisaMola', birim: 'birimDakika', min: 1, max: 30, nokta: 'bg-nane' },
  { anahtar: 'uzunMola', birim: 'birimDakika', min: 5, max: 60, nokta: 'bg-lavanta' },
  { anahtar: 'uzunMolaAraligi', birim: 'birimAralik', min: 2, max: 8, nokta: 'bg-gri' },
]

export default function Ayarlar({ ayarlar, setAyarlar, setOturumlar, setDersler, oturumlar }) {
  const { t } = useDil()
  const [sifirlaOnay, setSifirlaOnay] = useState(false)
  const [mesaj, setMesaj] = useState('')

  const degistir = (anahtar, deger, min, max) => {
    const sayi = Math.min(max, Math.max(min, deger))
    setAyarlar({ ...ayarlar, [anahtar]: sayi })
  }

  const tumunuSifirla = () => {
    setOturumlar([])
    setDersler(VARSAYILAN_DERSLER)
    setAyarlar(VARSAYILAN_AYARLAR)
    setSifirlaOnay(false)
    setMesaj('sifirlandi')
  }

  return (
    <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-[1.35fr_1fr]">
      <Kart baslik={t('sureler')} aciklama={t('surelerAciklama')}>
        <div className="mt-5 space-y-3">
          {SURELER.map(({ anahtar, birim, min, max, nokta }) => {
            const etiket = t(`ayar_${anahtar}`)
            return (
            <div key={anahtar} className="flex items-center gap-3 rounded-2xl bg-kum/70 px-4 py-3">
              <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${nokta}`} aria-hidden="true" />
              <span className="min-w-0 flex-1 font-semibold text-murekkep">
                {etiket}
                <span className="block text-xs font-normal text-gri">{t(birim)}</span>
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => degistir(anahtar, ayarlar[anahtar] - 1, min, max)}
                  aria-label={t('azalt', { ad: etiket })}
                  className="h-8 w-8 rounded-xl bg-white font-bold text-gri hover:text-murekkep"
                >
                  −
                </button>
                <output
                  id={`ayar-${anahtar}`}
                  aria-live="polite"
                  className="w-12 text-center font-extrabold tabular-nums"
                >
                  {ayarlar[anahtar]}
                </output>
                <button
                  onClick={() => degistir(anahtar, ayarlar[anahtar] + 1, min, max)}
                  aria-label={t('artir', { ad: etiket })}
                  className="h-8 w-8 rounded-xl bg-white font-bold text-gri hover:text-murekkep"
                >
                  +
                </button>
              </div>
            </div>
            )
          })}
        </div>
        <button
          onClick={() => setAyarlar({ ...VARSAYILAN_AYARLAR, ses: ayarlar.ses })}
          className="mt-4 text-sm font-semibold text-pembe-koyu hover:underline"
        >
          {t('varsayilanaDon')}
        </button>
      </Kart>

      <div className="space-y-6">
        <Kart baslik={t('ses')} aciklama={t('sesAciklama')}>
          <div className="mt-5 flex items-center justify-between rounded-2xl bg-kum/70 px-4 py-3">
            <span className="font-semibold text-murekkep">🔔 {t('bitisSesi')}</span>
            <button
              role="switch"
              aria-checked={ayarlar.ses}
              aria-label={t('bitisSesi')}
              onClick={() => setAyarlar({ ...ayarlar, ses: !ayarlar.ses })}
              className={`relative h-7 w-12 rounded-full transition ${ayarlar.ses ? 'bg-nane' : 'bg-gri/40'}`}
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
                  ayarlar.ses ? 'left-6' : 'left-1'
                }`}
              />
            </button>
          </div>
          <button onClick={bitisSesiCal} className="mt-3 text-sm font-semibold text-pembe-koyu hover:underline">
            {t('sesiDinle')}
          </button>
        </Kart>

        <Kart baslik={t('veriler')} aciklama={t('kayitliOturum', { adet: oturumlar.length })}>
          {sifirlaOnay ? (
            <div className="mt-5 rounded-2xl bg-pembe-acik p-4">
              <p className="text-sm font-semibold text-pembe-koyu">
                {t('sifirlaUyari')}
              </p>
              <div className="mt-3 flex gap-2">
                <button onClick={tumunuSifirla} className="rounded-xl bg-pembe px-4 py-2 text-sm font-bold text-white">
                  {t('evetSifirla')}
                </button>
                <button
                  onClick={() => setSifirlaOnay(false)}
                  className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-gri"
                >
                  {t('vazgec')}
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => {
                setSifirlaOnay(true)
                setMesaj('')
              }}
              className="mt-5 w-full rounded-2xl bg-kum py-3 font-bold text-pembe-koyu transition hover:bg-pembe-acik"
            >
              {t('tumunuSifirla')}
            </button>
          )}
          {mesaj && (
            <p className="mt-3 text-sm font-semibold text-nane-koyu" role="status">
              ✓ {t(mesaj)}
            </p>
          )}
        </Kart>
      </div>
    </div>
  )
}
