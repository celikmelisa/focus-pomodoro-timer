import { useState } from 'react'
import Kart from '../components/Kart'
import { sureMetni } from '../utils/zaman'
import { useDil } from '../i18n/DilContext'

// Derslere verilebilecek pastel renkler
const RENKLER = ['#ec6f86', '#f59e0b', '#10b981', '#6366f1', '#0ea5e9', '#a855f7', '#f97316', '#64748b']

export default function Dersler({ dersler, setDersler, oturumlar }) {
  const { t, dil } = useDil()
  const [ad, setAd] = useState('')
  const [renk, setRenk] = useState(RENKLER[0])
  const [hata, setHata] = useState('')
  const [silinecekId, setSilinecekId] = useState(null) // silme onayı bekleyen ders

  // Her derse toplam kaç dakika çalışıldı?
  const dersSuresi = (id) => oturumlar.filter((o) => o.dersId === id).reduce((t, o) => t + o.sure, 0)

  const ekle = (e) => {
    e.preventDefault()
    const temizAd = ad.trim()
    if (!temizAd) return setHata('hataBos')
    if (dersler.some((d) => d.ad.toLocaleLowerCase('tr') === temizAd.toLocaleLowerCase('tr'))) {
      return setHata('hataTekrar')
    }
    setDersler([...dersler, { id: crypto.randomUUID(), ad: temizAd, renk }])
    setAd('')
    setHata('')
    // Sıradaki ders için bir sonraki rengi öner
    setRenk(RENKLER[(RENKLER.indexOf(renk) + 1) % RENKLER.length])
  }

  const sil = (id) => {
    setDersler(dersler.filter((d) => d.id !== id))
    setSilinecekId(null)
  }

  return (
    <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-[1fr_1.2fr]">
      {/* Ders ekleme formu */}
      <Kart baslik={t('yeniDers')} aciklama={t('yeniDersAciklama')}>
        <form onSubmit={ekle} className="mt-5 space-y-4">
          <div>
            <label htmlFor="ders-adi" className="text-sm font-semibold text-murekkep">
              {t('dersAdi')}
            </label>
            <input
              id="ders-adi"
              value={ad}
              onChange={(e) => {
                setAd(e.target.value)
                setHata('')
              }}
              placeholder={t('dersAdiOrnek')}
              maxLength={30}
              className="mt-1.5 w-full rounded-2xl bg-kum px-4 py-3 font-medium outline-none ring-pembe placeholder:text-gri/70 focus:ring-2"
            />
            {hata && <p className="mt-1.5 text-sm font-medium text-pembe-koyu">{t(hata)}</p>}
          </div>

          <fieldset>
            <legend className="text-sm font-semibold text-murekkep">{t('renk')}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {RENKLER.map((r) => (
                <button
                  type="button"
                  key={r}
                  onClick={() => setRenk(r)}
                  aria-label={`${t('renk')} ${r}`}
                  aria-pressed={renk === r}
                  className={`h-9 w-9 rounded-full transition ${
                    renk === r ? 'scale-110 ring-4 ring-offset-2 ring-pembe-acik' : 'hover:scale-105'
                  }`}
                  style={{ background: r }}
                />
              ))}
            </div>
          </fieldset>

          <button
            type="submit"
            className="w-full rounded-2xl bg-pembe py-3 font-extrabold tracking-wide text-white shadow-[0_5px_0_var(--color-pembe-koyu)] transition active:translate-y-1 active:shadow-none"
          >
            {t('dersEkle')}
          </button>
        </form>
      </Kart>

      {/* Ders listesi */}
      <Kart baslik={t('derslerim')} aciklama={t('dersSayisi', { adet: dersler.length })}>
        {dersler.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-kum p-6 text-center text-gri">
            {t('dersYok')}
          </p>
        ) : (
          <ul className="mt-5 space-y-2.5">
            {dersler.map((d) => (
              <li key={d.id} className="flex items-center gap-3 rounded-2xl bg-kum/70 px-4 py-3">
                <span className="h-4 w-4 shrink-0 rounded-full" style={{ background: d.renk }} aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <div className="truncate font-bold text-murekkep">{d.ad}</div>
                  <div className="text-xs text-gri">
                    {dersSuresi(d.id) > 0 ? t('toplamOdak', { sure: sureMetni(dersSuresi(d.id), dil) }) : t('henuzCalisilmadi')}
                  </div>
                </div>

                {silinecekId === d.id ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => sil(d.id)}
                      className="rounded-xl bg-pembe px-3 py-1.5 text-sm font-bold text-white"
                    >
                      {t('sil')}
                    </button>
                    <button
                      onClick={() => setSilinecekId(null)}
                      className="rounded-xl bg-white px-3 py-1.5 text-sm font-bold text-gri"
                    >
                      {t('vazgec')}
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setSilinecekId(d.id)}
                    aria-label={t('dersiSil', { ad: d.ad })}
                    title={t('sil')}
                    className="rounded-xl px-2.5 py-1.5 text-gri transition hover:bg-white hover:text-pembe-koyu"
                  >
                    🗑️
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 text-xs text-gri">
          {t('silNotu')}
        </p>
      </Kart>
    </div>
  )
}
