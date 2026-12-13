# ⏱️ Focus: Pomodoro Timer

🇬🇧 [English](#-english) · 🇹🇷 [Türkçe](#-türkçe)

🔗 **Live demo / Canlı demo:** [focus-melisa-netlify-app.netlify.app](https://focus-melisa-netlify-app.netlify.app)

👩‍💻 **Developer / Hazırlayan:** Melisa Çelik

![Focus timer screen](ekran-goruntuleri/zamanlayici.png)

---

## 🇬🇧 English

**Focus** is a web app that helps you study with the Pomodoro technique. Focus for 25 minutes, take a 5-minute break; the app records how long you studied each subject and shows your progress in charts. All data is stored in the browser (LocalStorage), so no account is needed. The interface is available in **Turkish and English**.

### ✨ Features

- **Pomodoro timer:** Focus (25 min), short break (5 min) and long break (15 min) modes with a circular progress ring
- **Automatic flow:** Sound alert, session saved and switch to a break when time is up; a long break after every 4 focus sessions
- **Subject tracking:** Each session is saved under the selected subject; subjects can be added or deleted with their own colors
- **Statistics:** Focus time today and this week, study streak 🔥, bar chart of the last 7 days, split by subject
- **Settings:** Change durations, turn the end sound on or off, reset all data
- **TR / EN language switch:** The whole interface changes language instantly and remembers your choice
- **Persistent data:** Your data stays after a refresh or when you close the browser
- **Mobile friendly** and shows the remaining time in the browser tab title

### 📸 Screenshots

| Statistics | Timer (English) |
|---|---|
| ![Statistics](ekran-goruntuleri/statistics-en.png) | ![Timer in English](ekran-goruntuleri/timer-en.png) |

### 🛠️ Tech Stack

React · Vite · Tailwind CSS · Recharts · LocalStorage · Web Audio API · Netlify

### 🚀 Getting Started

Requires [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/celikmelisa/focus-pomodoro-timer.git
cd focus-pomodoro-timer
npm install
npm run dev
```

Then open `http://localhost:5173`. To create a production build: `npm run build` (output goes to `dist/`).

### 🤖 How AI Was Used

**Claude** (Anthropic) was used as the AI assistant throughout the project: choosing the idea and planning the screens and data model, generating three design drafts (the pastel one was chosen), writing components, adding the TR / EN language system, debugging, and drafting this README. Details are in the Turkish section below.

---

## 🇹🇷 Türkçe

**Focus**, Pomodoro tekniğiyle ders çalışmayı kolaylaştıran bir web uygulamasıdır. 25 dakika odaklanıp 5 dakika mola verirsin; uygulama hangi derse ne kadar çalıştığını kaydeder ve istatistiklerini grafiklerle gösterir. Tüm veriler tarayıcıda (LocalStorage) saklanır, üyelik gerekmez. Arayüz **Türkçe ve İngilizce** kullanılabilir.

### ✨ Özellikler

- **Pomodoro zamanlayıcısı:** Odak (25 dk), kısa mola (5 dk) ve uzun mola (15 dk) modları; dairesel ilerleme halkası
- **Otomatik akış:** Süre bitince sesli uyarı, oturum kaydı ve molaya geçiş; her 4 odakta bir uzun mola
- **Ders takibi:** Her oturum seçilen derse kaydedilir; dersler renkleriyle eklenip silinebilir
- **İstatistikler:** Bugünkü ve haftalık odak süresi, çalışma serisi 🔥, son 7 günün çubuk grafiği, derslere göre dağılım
- **Ayarlar:** Süreleri değiştirme, bitiş sesini açma/kapama, tüm verileri sıfırlama
- **TR / EN dil seçeneği:** Tüm arayüz anında dil değiştirir, seçim hatırlanır
- **Kalıcı veri:** Sayfa yenilense de kapansa da veriler kalır
- **Mobil uyumlu** ve tarayıcı sekmesinde kalan süreyi gösterir

### 📸 Ekran Görüntüleri

| İstatistikler | Dersler |
|---|---|
| ![İstatistikler](ekran-goruntuleri/istatistikler.png) | ![Dersler](ekran-goruntuleri/dersler.png) |

| Kısa mola | Ayarlar | Telefon |
|---|---|---|
| ![Kısa mola](ekran-goruntuleri/kisa-mola.png) | ![Ayarlar](ekran-goruntuleri/ayarlar.png) | ![Telefon görünümü](ekran-goruntuleri/mobil.png) |

### 🛠️ Kullanılan Teknolojiler

| Teknoloji | Ne için kullanıldı |
|---|---|
| [React](https://react.dev) | Arayüz bileşenleri |
| [Vite](https://vite.dev) | Proje kurulumu ve geliştirme sunucusu |
| [Tailwind CSS](https://tailwindcss.com) | Stil ve pastel tema |
| [Recharts](https://recharts.org) | Çubuk ve halka grafikler |
| React Context | TR / EN dil sistemi |
| LocalStorage | Verilerin tarayıcıda saklanması |
| Web Audio API | Ses dosyası olmadan bitiş sesi üretme |
| [Netlify](https://www.netlify.com) | Yayınlama |

### 🚀 Kurulum

Bilgisayarında [Node.js](https://nodejs.org) (20 veya üzeri) kurulu olmalıdır.

```bash
# 1. Depoyu indir
git clone https://github.com/celikmelisa/focus-pomodoro-timer.git
cd focus-pomodoro-timer

# 2. Paketleri yükle
npm install

# 3. Geliştirme sunucusunu başlat
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini aç. Yayın için derleme almak istersen: `npm run build` (çıktı `dist/` klasörüne yazılır).

### 📁 Proje Yapısı

```
focus-pomodoro-timer/
├── src/
│   ├── App.jsx                  # Menü, dil düğmesi, sayfa geçişleri ve uygulama verisi
│   ├── pages/
│   │   ├── Zamanlayici.jsx      # Pomodoro sayacı
│   │   ├── Istatistikler.jsx    # Grafikler ve özetler
│   │   ├── Dersler.jsx          # Ders ekleme / silme
│   │   └── Ayarlar.jsx          # Süreler, ses, veri sıfırlama
│   ├── i18n/
│   │   ├── ceviriler.js         # Türkçe ve İngilizce metinler
│   │   └── DilContext.jsx       # Dil seçimi ve t() çeviri fonksiyonu
│   ├── components/Kart.jsx      # Ortak kart bileşeni
│   ├── hooks/useLocalStorage.js # Veriyi LocalStorage'a kaydeden hook
│   ├── data/                    # Veri modeli, varsayılanlar, örnek veri
│   └── utils/                   # Tarih/süre hesapları ve ses
├── ekran-goruntuleri/
└── netlify.toml                 # Netlify yayın ayarları
```

### Veri modeli

```js
dersler   = [{ id, ad: "Matematik", renk: "#6366f1" }]
oturumlar = [{ id, dersId, sure: 25, tarih: "2026-12-12T21:40:00.000Z" }]
ayarlar   = { odak: 25, kisaMola: 5, uzunMola: 15, uzunMolaAraligi: 4, ses: true }
```

Bir odak süresi tamamlandığında `oturumlar` listesine yeni kayıt eklenir; tüm istatistikler bu kayıtlardan hesaplanır.

### 🤖 Yapay Zeka Kullanımı

Bu projede yapay zeka asistanı olarak **Claude** (Anthropic) kullanıldı. Yapay zekanın kullanıldığı aşamalar:

1. **Fikir ve planlama:** Altı farklı proje fikri arasından Pomodoro zamanlayıcısı seçildi. Ekranlar (Zamanlayıcı, İstatistikler, Dersler, Ayarlar) ve LocalStorage veri modeli yapay zekayla birlikte planlandı.
2. **Tasarım:** Yapay zekadan zamanlayıcı ekranı için üç farklı tasarım taslağı istendi (Domates, Gece, Pastel). Bunlar arasından **pastel** tasarım seçildi; renk paleti Tailwind temasına dönüştürüldü.
3. **Bileşen üretimi:** Sayaç, dairesel ilerleme halkası, ders formu, ayarlar ve grafik bileşenleri yapay zeka desteğiyle yazıldı. Örnek istem:
   > "React ve Tailwind ile pastel renkli bir Pomodoro zamanlayıcısı yaz. Odak, kısa mola ve uzun mola modları olsun; süre bitince oturumu LocalStorage'a kaydetsin ve otomatik olarak molaya geçsin."
4. **Çoklu dil desteği:** Uygulamayı portföyde de kullanabilmek için yapay zekayla bir TR / EN dil sistemi eklendi. Tüm metinler tek bir çeviri dosyasında toplandı; tarih biçimleri, gün adları, süre birimleri (sa/dk – h/min), yüzde işaretinin yeri (%42 – 42%) ve İngilizce tekil/çoğul ekleri dile göre ayarlandı.
5. **Hata ayıklama:** Üretilen kod test edilirken bulunan ve yapay zekayla düzeltilen hatalar:
   - "Atla" düğmesi yarım kalan oturumu tamamlanmış gibi kaydediyordu → atlama ayrı bir fonksiyona taşındı.
   - Sayaç çalışırken ders değiştirilirse oturum eski derse yazılabiliyordu → en güncel fonksiyon `useRef` ile tutuldu.
   - Ayarlardaki sayı kutusuna yazarken değer hemen en küçük sınıra atlıyordu → − / + düğmeleriyle değiştirilecek şekilde düzenlendi.
   - Telefonda menü ekrana sığmıyordu ve grafik etiketleri kayboluyordu → 2×2 menü ve sabit etiket aralığı eklendi.
   - Bayrak emojileri Windows'ta bayrak yerine harf olarak görünüyordu → dil düğmelerinde sadece "TR" / "EN" yazısı kullanıldı.
6. **Doğrulama:** Her adımda üretilen kod tarayıcıda test edildi (süre birkaç saniyeye indirilerek tüm akış denendi, iki dilde de bütün sayfalar kontrol edildi) ve ekran görüntüleriyle doğrulandı.
7. **Dokümantasyon:** Bu README dosyasının taslağı yapay zekayla hazırlandı.

### 📄 Lisans

Bu proje eğitim amaçlı hazırlanmıştır.
