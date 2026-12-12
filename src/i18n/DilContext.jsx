import { createContext, useContext, useEffect } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { CEVIRILER } from './ceviriler'

const DilContext = createContext(null)

// Tarayıcı dili Türkçe ise Türkçe, değilse İngilizce ile başla
const tarayiciDili = () => (navigator.language?.toLowerCase().startsWith('tr') ? 'tr' : 'en')

export function DilSaglayici({ children }) {
  const [dil, setDil] = useLocalStorage('focus-dil', tarayiciDili())

  // Sayfanın dil bilgisini güncelle (ekran okuyucular ve tarayıcı için)
  useEffect(() => {
    document.documentElement.lang = dil
  }, [dil])

  // t('anahtar', { ad: 'Fizik' }) → çevrilmiş metin
  // {s} İngilizce çoğul eki içindir: adet 1 değilse "s" olur (Türkçe metinlerde kullanılmaz)
  const t = (anahtar, degerler = {}) => {
    if ('adet' in degerler && !('s' in degerler)) degerler = { ...degerler, s: degerler.adet === 1 ? '' : 's' }
    const metin = CEVIRILER[dil]?.[anahtar] ?? CEVIRILER.tr[anahtar] ?? anahtar
    return metin.replace(/\{(\w+)\}/g, (_, k) => degerler[k] ?? '')
  }

  return <DilContext.Provider value={{ dil, setDil, t }}>{children}</DilContext.Provider>
}

// Bileşenlerde: const { t, dil } = useDil()
// eslint-disable-next-line react-refresh/only-export-components
export const useDil = () => useContext(DilContext)
