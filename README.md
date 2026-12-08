# Kestane Çocuk Evi

Bir anaokulu için Next.js ile yapılmış demo site.

## Çalıştırma

```powershell
npm install
npm run dev
```

Ardından tarayıcıda http://localhost:3000 adresini aç.

Yayın için `npm run build`, ardından `npm run start`.

## Dosyalar

- `app/page.tsx`: sayfanın tüm bölümleri
- `app/globals.css`: renkler, yazı tipleri ve düzen
- `lib/data.ts`: program, gruplar, menü, ücretler, sorular (örnek içerik burada)
- `lib/doodle.ts`: keçeli kalem çizimlerini üreten kod
- `components/Visit.tsx`: ön görüşme saati seçici ve form
- `public/img/`: fotoğraflar (Unsplash, örnek)

## Gerçek bir okula uyarlarken

- `lib/data.ts` içindeki içerikleri ve `app/page.tsx` içindeki adres ve telefonları değiştir.
- `public/img/` içindeki fotoğrafları okulun kendi fotoğraflarıyla değiştir.
- Form şu an hiçbir yere gönderilmiyor. `components/Visit.tsx` içindeki `submit` fonksiyonunu bir e-posta servisine ya da API'ye bağla.
- Görüşme saatlerinin doluluğu (`fullSlots`) örnek; gerçek bir takvime bağlanmalı.
