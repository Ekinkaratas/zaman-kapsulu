# Zaman Kapsülü

Gelecekteki kendine mektup yazabildiğin bir web uygulaması. Her mektuba (kapsüle) bir açılış tarihi veriliyor ve mektubun içeriği o tarihe kadar kilitli kalıyor. Tarih geldiğinde kapsül açılıp okunabiliyor.

Proje, Web Geliştirme / JavaScript eğitimi kapsamında hazırlandı.

## Özellikler

- **Ekleme:** Başlık, alıcı, açılış tarihi, ruh hali, mesaj ve etiketlerle yeni kapsül oluşturma
- **Listeleme:** Tüm kapsülleri kart olarak görüntüleme; başlık/alıcı/etikete göre arama, duruma ve ruh haline göre filtreleme, tarihe göre sıralama
- **Güncelleme:** Kapsül bilgilerini düzenleme ve açılış tarihi gelen kapsülü "açıldı" olarak işaretleme
- **Silme:** Onay penceresiyle kapsül silme
- Kapsül durumları: **Kilitli**, **Açılabilir**, **Açıldı**
- Veriler tarayıcının **LocalStorage**'ında saklanır
- Mobil uyumlu arayüz

## Kullanılan Teknolojiler

- React 19
- TypeScript
- Vite
- Bootstrap 5 ve Bootstrap Icons
- React Router

## Klasör Yapısı

```
src/
├── components/   # Kart, form, filtre çubuğu, silme penceresi gibi bileşenler
├── pages/        # Ana sayfa, kapsül listesi, ekleme, düzenleme, detay ve 404 sayfaları
├── interfaces/   # TypeScript tipleri
├── services/     # LocalStorage ile ekleme, listeleme, güncelleme ve silme işlemleri
├── hooks/        # useCapsules: kapsül listesini yükleyip sayfalara veren hook
├── constants/    # Ruh hali ve durum seçenekleri
├── utils/        # Tarih biçimlendirme ve geri sayım fonksiyonları
└── styles/       # Özel stiller
```

## Kurulum

```bash
git clone <repo-linki>
cd zaman-kapsulu
npm install
npm run dev
```

Uygulama varsayılan olarak `http://localhost:5173` adresinde açılır.

Yayın için derleme almak:

```bash
npm run build
```

## Netlify ile Yayınlama

- **Build command:** `npm run build`
- **Publish directory:** `dist`

`public/_redirects` dosyası, alt sayfalarda (ör. `/arsiv`) sayfa yenilendiğinde 404 hatası alınmaması için eklendi.

## Ekran Görüntüleri

<!-- Ekran görüntülerini screenshots/ klasörüne ekleyip aşağıdaki satırları güncelleyin -->
<!-- ![Ana sayfa](./screenshots/anasayfa.png) -->
<!-- ![Kapsüllerim](./screenshots/kapsullerim.png) -->
