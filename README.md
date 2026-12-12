# Kopi Senja — Demo Landing Page / Template

Template landing page bisnis lokal (contoh: coffee shop fiktif **"Kopi Senja"**) yang berfungsi ganda sebagai:

1. **Demo penjualan** — contoh kerjaan untuk calon klien jasa website.
2. **Produk template** — siap dijual di Gumroad / Framer Marketplace.

Konten (nama bisnis, harga, FAQ, testimonial, jam buka, alamat, foto) **dipisah ke satu file config**, sehingga ganti nama/warna/foto cukup edit 1–2 file tanpa menyentuh komponen.

## Tech stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** (design token via CSS variables di `app/globals.css`)
- **next/font** — 1 font display (**Fraunces**) + 1 font body (**Inter**)
- **lucide-react** untuk ikon
- Dark & light mode (toggle, preferensi di `localStorage`, default ikut sistem, tanpa flash)
- Animasi subtle: fade-in on scroll (IntersectionObserver, hormati `prefers-reduced-motion`)
- Package manager: **npm**

## Cara menjalankan

```bash
npm install
npm run dev      # development → http://localhost:3000
npm run build    # build produksi
npm start        # jalankan hasil build
```

Lint:

```bash
npx eslint .
```

## Cara mengganti konten (rebrand)

Semua teks ada di **`config/content.ts`**:

| Ingin mengubah… | Edit di |
| --- | --- |
| Nama bisnis, alamat, nomor WhatsApp, jam buka (1 sumber) | `BUSINESS_NAME`, `BUSINESS_ADDRESS`, `WHATSAPP_NUMBER`, `OPENING_HOURS` |
| Tagline, email, sosmed | `site` |
| Navigasi header/footer | `nav` |
| Judul, subjudul, CTA hero | `hero` |
| Angka trust bar | `trustBar.items` |
| Kartu keunggulan | `features.items` |
| Langkah "cara pesan" | `howItWorks.items` |
| Testimonial | `testimonials.items` |
| Menu + harga + foto | `menu.items` |
| FAQ | `faq.items` |
| Judul CTA banner | `ctaBanner` |
| Blurb & disclaimer footer | `footer` |

Cukup ubah `BUSINESS_NAME`, `BUSINESS_ADDRESS`, `WHATSAPP_NUMBER`, dan `OPENING_HOURS` di bagian atas `config/content.ts` — header, hero, fitur, FAQ, CTA banner, footer, link WhatsApp/telepon, Google Maps, metadata judul, dan copyright ikut berubah otomatis.

## Screenshot marketplace

Screenshot siap pakai ada di **`screenshots/`**:

- `01-hero-light-1600x1000.png` + `08-hero-dark-1600x1000.png`
- `02`–`07`: features, how-it-works, testimonials, menu, FAQ, CTA banner (1600×1000)
- `09-mobile-light-375x812.png`
- `10-mobile-light-full.png` + `11-mobile-dark-full.png`
- `12-fullpage-light-1600.png`

Screenshot dibuat dengan mode `prefers-reduced-motion` agar semua section langsung tampil, lalu di-scroll agar gambar lazy ikut termuat.

## Cara mengganti warna

Semua warna lewat **CSS variables** di **`app/globals.css`** (bagian `:root` untuk tema terang, `.dark` untuk tema gelap):

```css
:root {
  --accent: #c2410c;        /* warna aksen utama (terang) */
  --accent-hover: #9a3412;  /* aksen saat hover */
  --background: #faf7f2;    /* latar utama */
  /* …dst. */
}
.dark {
  --accent: #f97316;        /* aksen (gelap) */
  /* …dst. */
}
```

Ganti nilai hex-nya saja — semua komponen (`bg-accent`, `text-muted`, `border-border`, dll.) mengikuti otomatis. Tidak ada warna literal di dalam komponen.

## Cara mengganti foto

Semua foto demo sudah **dibundel lokal** di `public/images/` (tidak bergantung pada layanan eksternal). Ganti `src` di `config/content.ts` atau langsung ganti file gambarnya:

- `hero.image.src` — gambar utama hero
- `menu.items[].image.src` — foto tiap menu
- `testimonials.items[].avatar.src` — foto profil testimonial

Untuk foto baru: taruh file di `public/images/` lalu pakai path relatif (mis. `"/images/foto-kopi.jpg"`). Jika memakai gambar dari domain eksternal, tambahkan hostname ke `images.remotePatterns` di `next.config.ts`.

## Struktur folder

```
demo-template/
├── app/
│   ├── globals.css      # design token (warna, font, variabel tema)
│   ├── layout.tsx       # font next/font + skrip anti-flash tema + metadata
│   ├── page.tsx         # susunan section
│   ├── robots.ts        # robots.txt
│   └── sitemap.ts       # sitemap.xml
├── components/
│   ├── header.tsx       # header sticky + menu mobile
│   ├── theme-toggle.tsx # toggle gelap/terang
│   ├── reveal.tsx       # animasi fade-in on scroll
│   ├── section-heading.tsx
│   ├── content-icon.tsx # render ikon dari nama di config
│   ├── icons.ts         # peta nama ikon → lucide
│   └── sections/        # hero, trust-bar, features, how-it-works,
│                        # testimonials, menu, faq, cta-banner, footer
├── config/
│   ├── content.ts       # ⭐ SEMUA KONTEN DI SINI
│   └── site.ts          # domain produksi (env NEXT_PUBLIC_SITE_URL)
├── public/
│   └── images/          # foto hero, menu, avatar (lokal)
├── screenshots/         # screenshot marketplace
└── next.config.ts
```

## Catatan

- Seluruh data pada demo ini (nama, alamat, harga, testimonial) **fiktif** dan dibuat untuk keperluan template.
- Halaman di-static- prerender (`○ /`), sehingga siap deploy ke Vercel/Netlify kapan saja.
