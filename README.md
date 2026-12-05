# ridvankarsli.com

Kişisel web sitemin kaynak kodu. React 18, React Router ve Vite ile yazıldı; stil için düz CSS kullanılıyor.

## Çalıştırma

Node.js 18 veya üzeri gerekir.

```bash
npm install
npm run dev
```

Geliştirme sunucusu http://localhost:5174 adresinde açılır.

## Diğer komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run build` | `dist/` klasörüne üretim çıktısı alır; her sayfayı HTML olarak önceden üretir ve `sitemap.xml` oluşturur |
| `npm run preview` | Üretim çıktısını yerelde sunar |
| `npm run lint` | ESLint kontrolü |
| `npm run format` | Prettier ile biçimlendirme |

## Yapı

```
src/
  i18n/content.js      Türkçe ve İngilizce tüm metinler, iletişim bilgileri
  i18n/LanguageContext Dil bağlamı
  i18n/paths.js        Dil ↔ adres eşlemesi (/about ↔ /en/about)
  components/Seo.jsx   Başlık, açıklama, canonical, hreflang, JSON-LD
  entry-server.jsx     Derleme sırasında sayfaları HTML'e çeviren giriş
  components/          Yerleşim, bölümler, ikonlar
  pages/               Genel bakış, Hakkımda, Projeler, İletişim
  styles/main.css      Renkler, tipografi ve yerleşim
```

Deneyim, proje veya yetenek eklemek için yalnızca `src/i18n/content.js` dosyasını düzenlemek yeterli.

## SEO ve diller

- Türkçe sayfalar kökte (`/`, `/about`, `/projects`, `/contact`), İngilizce sayfalar `/en` altında.
- `npm run build` sırasında `scripts/prerender.mjs` her sayfayı tam HTML olarak yazar; içerik JavaScript çalışmadan da okunur.
- `sitemap.xml` derleme sırasında üretilir, `public/` içinde tutulmaz.
- Yeni sayfa eklerken: `App.jsx` içine rota, `scripts/prerender.mjs` içindeki `PAGES` listesine adres, sayfaya da `<Seo />` ekleyin.

## Yayın

Vercel üzerinde yayınlanıyor. `vercel.json` içindeki `cleanUrls` ayarıyla `/about` adresi `about.html` dosyasından sunulur; olmayan adresler `404.html` ile gerçek 404 kodu döner.

## Lisans

MIT
