import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Kart from '../components/Kart'
import { ornekOturumlarUret } from '../data/ornekVeri'
import { bugunMu, gunAnahtari, seriHesapla, sonGunler, sureMetni } from '../utils/zaman'
import { useDil } from '../i18n/DilContext'
import { GUN_KISA, YEREL } from '../i18n/ceviriler'

const SILINMIS_RENK = '#b8b3c4'

// Küçük özet kartı
function Ozet({ ikon, deger, etiket, renk }) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-[0_12px_40px_rgba(236,111,134,0.12)]">
      <div className="text-2xl" aria-hidden="true">{ikon}</div>
      <div className={`mt-2 text-2xl font-extrabold tabular-nums ${renk}`}>{deger}</div>
      <div className="text-sm text-gri">{etiket}</div>
    </div>
  )
}

// Grafik üzerine gelince çıkan kutu
function GrafikKutusu({ active, payload, dil }) {
  if (!active || !payload?.length) return null
  const v = payload[0].payload
  return (
    <div className="rounded-xl bg-murekkep px-3 py-2 text-sm text-white shadow-lg">
      <div className="font-bold">{v.uzunAd ?? v.ad}</div>
      <div>{sureMetni(v.dakika, dil)}</div>
    </div>
  )
}

export default function Istatistikler({ oturumlar, setOturumlar, dersler }) {
  const { t, dil } = useDil()
  const SILINMIS = { ad: t('silinmisDers'), renk: SILINMIS_RENK }
  // Türkçede yüzde işareti başta (%42), İngilizcede sonda (42%)
  const yuzdeMetni = (y) => (dil === 'tr' ? `%${y}` : `${y}%`)

  // Boş durum: henüz hiç oturum yoksa
  if (oturumlar.length === 0) {
    return (
      <Kart className="mx-auto max-w-md text-center">
        <div className="text-5xl" aria-hidden="true">📊</div>
        <h2 className="mt-4 text-xl font-extrabold">{t('istatistikYok')}</h2>
        <p className="mt-2 text-gri">
          {t('istatistikYokAciklama')}
        </p>
        <button
          onClick={() => setOturumlar(ornekOturumlarUret(dersler))}
          disabled={dersler.length === 0}
          className="mt-6 rounded-2xl bg-pembe-acik px-5 py-3 font-bold text-pembe-koyu transition hover:bg-pembe hover:text-white disabled:opacity-50"
        >
          {t('ornekVeri')}
        </button>
      </Kart>
    )
  }

  const dersBul = (id) => dersler.find((d) => d.id === id) ?? SILINMIS

  // Özet sayılar
  const bugunDk = oturumlar.filter((o) => bugunMu(o.tarih)).reduce((t, o) => t + o.sure, 0)
  const gunler = sonGunler(7)
  const haftaAnahtarlari = new Set(gunler.map(gunAnahtari))
  const haftaDk = oturumlar.filter((o) => haftaAnahtarlari.has(gunAnahtari(o.tarih))).reduce((t, o) => t + o.sure, 0)
  const seri = seriHesapla(oturumlar)

  // Haftalık grafik verisi: son 7 günün her biri için toplam dakika
  const dakikaGunle = {}
  oturumlar.forEach((o) => {
    const k = gunAnahtari(o.tarih)
    dakikaGunle[k] = (dakikaGunle[k] ?? 0) + o.sure
  })
  const haftalik = gunler.map((g, i) => ({
    ad: i === 6 ? t('bugun') : GUN_KISA[dil][g.getDay()],
    uzunAd: g.toLocaleDateString(YEREL[dil], { day: 'numeric', month: 'long', weekday: 'long' }),
    dakika: dakikaGunle[gunAnahtari(g)] ?? 0,
    bugun: i === 6,
  }))

  // Derslere göre dağılım (tüm zamanlar)
  const dersToplam = {}
  oturumlar.forEach((o) => {
    const k = dersler.some((d) => d.id === o.dersId) ? o.dersId : 'silinmis'
    dersToplam[k] = (dersToplam[k] ?? 0) + o.sure
  })
  const toplamDk = Object.values(dersToplam).reduce((a, b) => a + b, 0)
  const dagilim = Object.entries(dersToplam)
    .map(([id, dakika]) => {
      const d = id === 'silinmis' ? SILINMIS : dersBul(id)
      return { ad: d.ad, renk: d.renk, dakika, yuzde: Math.round((dakika / toplamDk) * 100) }
    })
    .sort((a, b) => b.dakika - a.dakika)

  const sonOturumlar = [...oturumlar].sort((a, b) => b.tarih.localeCompare(a.tarih)).slice(0, 6)

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Özet kartları */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Ozet ikon="☀️" deger={sureMetni(bugunDk, dil)} etiket={t('bugunOdak')} renk="text-pembe-koyu" />
        <Ozet ikon="📅" deger={sureMetni(haftaDk, dil)} etiket={t('son7Gun')} renk="text-lavanta-koyu" />
        <Ozet ikon="🍅" deger={oturumlar.length} etiket={t('toplamPomodoro')} renk="text-murekkep" />
        <Ozet ikon="🔥" deger={t('gun', { adet: seri })} etiket={t('calismaSerisi')} renk="text-nane-koyu" />
      </div>

      <div className="grid gap-6 md:grid-cols-[1.5fr_1fr]">
        {/* Haftalık çubuk grafik */}
        <Kart baslik={t('son7Gun')} aciklama={t('son7GunAciklama')}>
          <div className="mt-4 h-60" role="img" aria-label={`${t('grafikHaftaEtiket')}: ${haftalik.map((h) => `${h.ad} ${sureMetni(h.dakika, dil)}`).join(', ')}`}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={haftalik} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="ad" axisLine={false} tickLine={false} interval={0} tick={{ fill: "#7d7890", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#7d7890', fontSize: 12 }} allowDecimals={false} />
                <Tooltip content={<GrafikKutusu dil={dil} />} cursor={{ fill: '#fff5f2' }} />
                <Bar dataKey="dakika" radius={[10, 10, 10, 10]} maxBarSize={36}>
                  {haftalik.map((h) => (
                    <Cell key={h.ad} fill={h.bugun ? '#ec6f86' : '#f6b3c0'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Kart>

        {/* Ders dağılımı */}
        <Kart baslik={t('dersleregore')} aciklama={t('dersleregoreAciklama')}>
          <div className="mt-2 h-40" role="img" aria-label={`${t('grafikDersEtiket')}: ${dagilim.map((d) => `${d.ad} ${yuzdeMetni(d.yuzde)}`).join(', ')}`}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={dagilim} dataKey="dakika" nameKey="ad" innerRadius={42} outerRadius={68} paddingAngle={3} stroke="none">
                  {dagilim.map((d) => (
                    <Cell key={d.ad} fill={d.renk} />
                  ))}
                </Pie>
                <Tooltip content={<GrafikKutusu dil={dil} />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="mt-2 space-y-1.5">
            {dagilim.map((d) => (
              <li key={d.ad} className="flex items-center gap-2 text-sm">
                <span className="h-3 w-3 rounded-full" style={{ background: d.renk }} aria-hidden="true" />
                <span className="flex-1 font-semibold">{d.ad}</span>
                <span className="text-gri">{sureMetni(d.dakika, dil)}</span>
                <span className="w-10 text-right font-bold tabular-nums">{yuzdeMetni(d.yuzde)}</span>
              </li>
            ))}
          </ul>
        </Kart>
      </div>

      {/* Son oturumlar */}
      <Kart baslik={t('sonOturumlar')}>
        <ul className="mt-4 divide-y divide-kum">
          {sonOturumlar.map((o) => {
            const d = dersBul(o.dersId)
            return (
              <li key={o.id} className="flex items-center gap-3 py-2.5">
                <span className="h-3 w-3 rounded-full" style={{ background: d.renk }} aria-hidden="true" />
                <span className="flex-1 font-semibold">{d.ad}</span>
                <span className="text-sm text-gri">
                  {new Date(o.tarih).toLocaleString(YEREL[dil], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                </span>
                <span className="w-20 text-right text-sm font-bold">🍅 {o.sure} {t('dk')}</span>
              </li>
            )
          })}
        </ul>
      </Kart>
    </div>
  )
}
