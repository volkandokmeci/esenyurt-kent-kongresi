# Esenyurt Kent Kongresi web sitesi

56 sayfalık, sunucu veya veritabanı gerektirmeyen bir site. Form, üyelik, çerez ve API anahtarı yoktur.

## Yayınlamadan önce
`src/site.config.ts` dosyasında iki alanı doldurun:
- `url`: alan adınız (örn. `https://alanadiniz.com`). Site haritası, kanonik adres ve paylaşım görseli buna bağlıdır.
- `index`: geçici adreste `false` kalmalı. Kalıcı alan adında `true` yapın, yoksa site Google'da görünmez.
- `email`: görüş ve düzeltme adresi. Boşsa sitede gösterilmez.

## Çalıştırma
```
npm install
npm run dev      # http://localhost:3000
npm test         # delege, yeter sayı ve bütçe hesaplarını sınar
npm run build    # yayınlanacak dosyaları dist/ klasörüne yazar
```

## Yayınlama
- **Paylaşımlı hosting (cPanel/Plesk):** `dist` klasörünün *içindekileri* `public_html` veya `httpdocs` klasörüne yükleyin. `.htaccess` dosyasını da kopyalayın.
- **GitHub Pages:** `gh-pages` dalı yayınlanan dosyaları içerir. Alan adı `public/CNAME` dosyasındadır.
- **Cloudflare Pages:** derleme komutu `npm run build`, çıktı klasörü `dist`.

Site alan adının kökünde çalışır; alt klasöre kurulmaz.

## İçerik
Metinler `src/data` klasöründedir ve 27 Aralık 2026 tarihli Uygulama Modeli belgesinden aktarılmıştır.
