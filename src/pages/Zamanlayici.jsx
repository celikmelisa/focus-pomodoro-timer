import { useCallback, useEffect, useRef, useState } from 'react'
import { bitisSesiCal } from '../utils/ses'
import { bugunMu, sureMetni } from '../utils/zaman'
import { useDil } from '../i18n/DilContext'

// Her modun adı, ayarlardaki süre anahtarı ve renkleri
// (Tailwind sınıfları tam yazılmalı, bu yüzden her biri ayrı ayrı tanımlı)
const MODLAR = {
  odak: {
    ad: 'mod_odak',
    ayar: 'odak',
    renk: 'var(--color-pembe)',
    halkaZemin: 'var(--color-pembe-acik)',
    ic: 'bg-pembe-zemin',
    aktifSekme: 'bg-pembe text-white',
    dugme: 'bg-pembe shadow-[0_6px_0_var(--color-pembe-koyu)]',
  },
  kisaMola: {
    ad: 'mod_kisaMola',
    ayar: 'kisaMola',
    renk: 'var(--color-nane)',
    halkaZemin: 'var(--color-nane-acik)',
    ic: 'bg-nane-zemin',
    aktifSekme: 'bg-nane text-white',
    dugme: 'bg-nane shadow-[0_6px_0_var(--color-nane-koyu)]',
  },
  uzunMola: {
    ad: 'mod_uzunMola',
    ayar: 'uzunMola',
    renk: 'var(--color-lavanta)',
    halkaZemin: 'var(--color-lavanta-acik)',
    ic: 'bg-lavanta-zemin',
    aktifSekme: 'bg-lavanta text-white',
    dugme: 'bg-lavanta shadow-[0_6px_0_var(--color-lavanta-koyu)]',
  },
}

const YARICAP = 120
const CEVRE = 2 * Math.PI * YARICAP

// Saniyeyi "dakika:saniye" biçimine çevirir (ör. 1122 → "18:42")
const saatMetni = (sn) =>
  `${String(Math.floor(sn / 60)).padStart(2, '0')}:${String(sn % 60).padStart(2, '0')}`

export default function Zamanlayici({ dersler, oturumlar, setOturumlar, ayarlar, seciliDersId, setSeciliDersId }) {
  const { t, dil } = useDil()
  const [mod, setMod] = useState('odak')
  const [kalan, setKalan] = useState(ayarlar.odak * 60) // kalan süre (saniye)
  const [calisiyor, setCalisiyor] = useState(false)
  const [odakSayaci, setOdakSayaci] = useState(0) // uzun mola zamanını bilmek için
  const bitisRef = useRef(null) // sayacın biteceği an (milisaniye)

  const toplamSn = ayarlar[MODLAR[mod].ayar] * 60
  const tema = MODLAR[mod]
  const seciliDers = dersler.find((d) => d.id === seciliDersId) ?? dersler[0]

  // Bugünkü odak oturumları
  const bugunku = oturumlar.filter((o) => bugunMu(o.tarih))
  const bugunDakika = bugunku.reduce((t, o) => t + o.sure, 0)

  // Modu değiştir: sayacı durdur ve o modun süresine ayarla
  const moduDegistir = useCallback(
    (yeniMod) => {
      setCalisiyor(false)
      setMod(yeniMod)
      setKalan(ayarlar[MODLAR[yeniMod].ayar] * 60)
    },
    [ayarlar],
  )

  // Ayarlardaki süre değişirse ve sayaç çalışmıyorsa yeni süreyi uygula
  useEffect(() => {
    if (!calisiyor) setKalan(toplamSn)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toplamSn])

  // Süre dolduğunda yapılacaklar
  const sureBitti = useCallback(() => {
    setCalisiyor(false)
    if (ayarlar.ses) bitisSesiCal()

    if (mod === 'odak') {
      // Tamamlanan odak oturumunu kaydet
      setOturumlar((onceki) => [
        ...onceki,
        {
          id: crypto.randomUUID(),
          dersId: seciliDers?.id ?? null,
          sure: ayarlar.odak,
          tarih: new Date().toISOString(),
        },
      ])
      const yeniSayac = odakSayaci + 1
      setOdakSayaci(yeniSayac)
      // Her 4 odakta bir uzun mola, diğerlerinde kısa mola
      moduDegistir(yeniSayac % ayarlar.uzunMolaAraligi === 0 ? 'uzunMola' : 'kisaMola')
    } else {
      moduDegistir('odak')
    }
  }, [ayarlar, mod, odakSayaci, seciliDers, setOturumlar, moduDegistir])

  // Sayaç içinden her zaman en güncel sureBitti fonksiyonunu çağırmak için
  const sureBittiRef = useRef(sureBitti)
  useEffect(() => {
    sureBittiRef.current = sureBitti
  }, [sureBitti])

  // Atla: süreyi beklemeden sonraki moda geç (yarım kalan oturum kaydedilmez)
  const atla = () => moduDegistir(mod === 'odak' ? 'kisaMola' : 'odak')

  // Sayaç: bitiş anına göre kalan süreyi hesaplar (sekme arka planda olsa bile doğru kalır)
  useEffect(() => {
    if (!calisiyor) return
    bitisRef.current = Date.now() + kalan * 1000
    const aralik = setInterval(() => {
      const yeniKalan = Math.max(0, Math.round((bitisRef.current - Date.now()) / 1000))
      setKalan(yeniKalan)
      if (yeniKalan === 0) {
        clearInterval(aralik)
        sureBittiRef.current()
      }
    }, 250)
    return () => clearInterval(aralik)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calisiyor])

  // Tarayıcı sekmesinin başlığında kalan süreyi göster
  useEffect(() => {
    document.title = calisiyor ? `${saatMetni(kalan)} · ${t(tema.ad)} | Focus` : t('sayfaBasligi')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kalan, calisiyor, tema.ad, dil])

  const sifirla = () => {
    setCalisiyor(false)
    setKalan(toplamSn)
  }

  const ilerleme = 1 - kalan / toplamSn // 0 → 1

  return (
    <section className="mx-auto max-w-md rounded-[32px] bg-white px-6 pb-8 pt-6 shadow-[0_12px_40px_rgba(236,111,134,0.15)] sm:px-10">
      {/* Mod seçimi */}
      <div className="flex justify-center gap-2" role="tablist" aria-label={t('modSecimi')}>
        {Object.entries(MODLAR).map(([anahtar, m]) => (
          <button
            key={anahtar}
            role="tab"
            aria-selected={mod === anahtar}
            onClick={() => moduDegistir(anahtar)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              mod === anahtar ? m.aktifSekme : 'bg-kum text-gri hover:text-murekkep'
            }`}
          >
            {t(m.ad)}
          </button>
        ))}
      </div>

      {/* Dairesel sayaç */}
      <div className="relative mx-auto mt-6 aspect-square w-full max-w-[280px]">
        <svg viewBox="0 0 280 280" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="140" cy="140" r={YARICAP} fill="none" stroke={tema.halkaZemin} strokeWidth="14" />
          <circle
            cx="140"
            cy="140"
            r={YARICAP}
            fill="none"
            stroke={tema.renk}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={CEVRE}
            strokeDashoffset={CEVRE * (1 - ilerleme)}
            className="transition-[stroke-dashoffset] duration-300 ease-linear"
          />
        </svg>
        <div className={`absolute inset-[26px] flex flex-col items-center justify-center rounded-full ${tema.ic}`}>
          <div className="text-6xl font-extrabold tabular-nums tracking-tight" role="timer" aria-live="off">
            {saatMetni(kalan)}
          </div>
          <div className="mt-1 text-sm font-medium text-gri">
            {mod === 'odak' ? (seciliDers ? seciliDers.ad : t('dersSecilmedi')) : t('biraziDinlen')}
          </div>
        </div>
      </div>

      {/* Ders seçimi */}
      {mod === 'odak' && (
        <label className="mx-auto mt-6 flex max-w-xs items-center gap-3 rounded-2xl bg-kum px-4 py-2.5">
          <span
            className="h-3 w-3 shrink-0 rounded-full"
            style={{ background: seciliDers?.renk ?? '#ccc' }}
            aria-hidden="true"
          />
          <span className="sr-only">{t('calisilacakDers')}</span>
          <select
            value={seciliDers?.id ?? ''}
            onChange={(e) => setSeciliDersId(e.target.value)}
            disabled={dersler.length === 0}
            className="w-full cursor-pointer bg-transparent font-semibold text-murekkep outline-none"
          >
            {dersler.length === 0 && <option value="">{t('onceDersEkle')}</option>}
            {dersler.map((d) => (
              <option key={d.id} value={d.id}>
                {d.ad}
              </option>
            ))}
          </select>
        </label>
      )}

      {/* Düğmeler */}
      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          onClick={() => setCalisiyor((c) => !c)}
          className={`w-48 rounded-2xl py-3.5 text-lg font-extrabold tracking-wider text-white transition active:translate-y-1 active:shadow-none ${tema.dugme}`}
        >
          {calisiyor ? t('duraklat') : kalan < toplamSn ? t('devamEt') : t('baslat')}
        </button>
        <button
          onClick={sifirla}
          aria-label={t('sifirla')}
          title={t('sifirla')}
          className="rounded-2xl bg-kum px-4 py-3.5 text-lg font-bold text-gri transition hover:text-murekkep"
        >
          ↺
        </button>
        <button
          onClick={atla}
          aria-label={t('sonrakiMod')}
          title={t('sonrakiMod')}
          className="rounded-2xl bg-kum px-4 py-3.5 text-lg font-bold text-gri transition hover:text-murekkep"
        >
          ⏭
        </button>
      </div>

      {/* Bugünün özeti */}
      <div className="mt-6 text-center">
        <div className="min-h-7 text-xl tracking-widest" aria-hidden="true">
          {bugunku.length > 0 ? '🍅'.repeat(Math.min(bugunku.length, 12)) : ''}
        </div>
        <p className="text-sm text-gri">
          {bugunku.length > 0
            ? t('bugunOzet', { adet: bugunku.length, sure: sureMetni(bugunDakika, dil) })
            : t('ilkPomodoro')}
        </p>
      </div>
    </section>
  )
}
