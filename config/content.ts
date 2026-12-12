import type { IconName } from "@/components/icons";

/**
 * ============================================================
 * SEMUA KONTEN WEBSITE ADA DI FILE INI.
 * Ganti nama bisnis, harga, FAQ, foto, dll. cukup edit file ini
 * tanpa menyentuh komponen.
 * ============================================================
 */

/** Tipe umum */
export type Cta = { label: string; href: string };
export type ImageAsset = { src: string; alt: string };
export type NavItem = { label: string; href: string };
export type StatItem = { value: string; label: string };
export type FeatureItem = { icon: IconName; title: string; description: string };
export type StepItem = { number: string; icon: IconName; title: string; description: string };
export type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
  avatar: ImageAsset;
};
export type MenuItem = {
  name: string;
  description: string;
  price: string;
  tag?: string;
  image: ImageAsset;
};
export type FaqItem = { question: string; answer: string };
export type SocialItem = { label: string; href: string; icon: IconName };
export type HoursItem = { days: string; hours: string };

/**
 * ============================================================
 * IDENTITAS UTAMA BISNIS (1 sumber kebenaran untuk rebrand)
 * Ubah blok ini untuk mengganti nama bisnis, alamat, nomor WA,
 * dan jam buka di seluruh halaman secara otomatis.
 * ============================================================
 */
const BUSINESS_NAME = "Kopi Senja";
const BUSINESS_ADDRESS = "Jl. Cendana No. 12, Kota Baru";
/** Nomor WhatsApp (format internasional, hanya digit). */
const WHATSAPP_NUMBER = "6281200000000";
const OPENING_HOURS: HoursItem[] = [
  { days: "Senin – Jumat", hours: "07.00 – 22.00" },
  { days: "Sabtu – Minggu", hours: "08.00 – 23.00" },
];

/** Normalisasi nomor WhatsApp menjadi digit E.164 (awalan lokal "08" -> "628"). */
export function normalizeWhatsAppNumber(input: string): string {
  const digits = input.replace(/\D/g, "");
  if (digits.startsWith("08")) {
    return `62${digits.slice(1)}`;
  }
  return digits;
}

/** Cek apakah nomor WhatsApp valid sesuai E.164 tanpa awalan 0 (8-15 digit). */
export function isValidWhatsAppNumber(input: string): boolean {
  const normalized = normalizeWhatsAppNumber(input);
  return /^[1-9]\d{7,14}$/.test(normalized);
}

/** Format digit nomor internasional menjadi tampilan mudah dibaca (mis. +62 8xx-xxxx-xxxx). */
function formatPhoneDisplay(digits: string): string {
  if (digits.startsWith("62") && digits.length >= 9) {
    const local = digits.slice(2);
    if (local.length > 7) {
      return `+62 ${local.slice(0, 3)}-${local.slice(3, 7)}-${local.slice(7)}`;
    }
    return `+62 ${local.slice(0, 3)}-${local.slice(3)}`;
  }
  return digits ? `+${digits}` : "";
}

/** Format daftar teks dalam Bahasa Indonesia (0, 1, 2, atau ≥3 item). */
function formatIndonesianList(items: string[]): string {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]}, dan ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, dan ${items[items.length - 1]}`;
}

const WHATSAPP_DIGITS = normalizeWhatsAppNumber(WHATSAPP_NUMBER);
export const isWhatsappValid = isValidWhatsAppNumber(WHATSAPP_DIGITS);
const whatsappUrl = isWhatsappValid ? `https://wa.me/${WHATSAPP_DIGITS}` : "";
const openingHoursSummary = formatIndonesianList(
  OPENING_HOURS.map((row) => `${row.days} pukul ${row.hours}`),
);

/** Info dasar bisnis (dipakai di header, footer, metadata, CTA) */
export const site = {
  name: BUSINESS_NAME,
  tagline: "Kopi hangat untuk momen yang tenang",
  description: `${BUSINESS_NAME} adalah coffee shop lokal yang menyajikan biji kopi nusantara disangrai setiap pagi, dengan suasana hangat untuk bekerja, bertemu, dan bersantai.`,
  phone: isWhatsappValid ? formatPhoneDisplay(WHATSAPP_DIGITS) : "",
  email: "halo@kopisenja.example",
  whatsappUrl,
  address: BUSINESS_ADDRESS,
  mapUrl: `https://maps.google.com/?q=${encodeURIComponent(`${BUSINESS_NAME}, ${BUSINESS_ADDRESS}`)}`,
  // Ikon memakai nama generik dari lucide (v1 tidak lagi menyediakan ikon brand).
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/", icon: "camera" },
    { label: "TikTok", href: "https://www.tiktok.com/", icon: "music" },
    { label: "Facebook", href: "https://www.facebook.com/", icon: "thumbs-up" },
  ] satisfies SocialItem[],
};

/** Navigasi header */
export const nav = {
  cta: { label: "Pesan Sekarang", href: site.whatsappUrl } satisfies Cta,
  items: [
    { label: "Keunggulan", href: "#keunggulan" },
    { label: "Cara Pesan", href: "#cara-pesan" },
    { label: "Testimoni", href: "#testimoni" },
    { label: "Menu", href: "#menu" },
    { label: "FAQ", href: "#faq" },
    { label: "Kontak", href: "#kontak" },
  ] satisfies NavItem[],
};

/** 1. HERO */
export const hero = {
  eyebrow: "Coffee shop lokal · Buka setiap hari",
  title: "Kopi yang disangrai pagi, dinikmati di senja",
  subtitle:
    "Biji kopi pilihan dari petani lokal, disangrai segar setiap pagi, dan diseduh oleh barista berpengalaman. Duduklah sebentar — senja hari ini milikmu.",
  primaryCta: { label: "Pesan Sekarang", href: site.whatsappUrl } satisfies Cta,
  secondaryCta: { label: "Lihat Menu", href: "#menu" } satisfies Cta,
  image: {
    src: "/images/hero-coffee-shop.jpg",
    alt: "Interior hangat sebuah coffee shop dengan cahaya senja",
  } satisfies ImageAsset,
  floatingCard: {
    title: "Buka hari ini",
    value: OPENING_HOURS[0]?.hours ?? "",
    note: "Pesan online, siap 10 menit",
  },
};

/** 2. TRUST BAR */
export const trustBar = {
  items: [
    { value: "500+", label: "pelanggan setiap bulan" },
    { value: "4.9/5", label: "rating pelanggan" },
    { value: "7 hari", label: "buka setiap minggu" },
    { value: "100%", label: "biji kopi lokal" },
  ] satisfies StatItem[],
};

/** 3. FEATURES / KEUNGGULAN */
export const features = {
  eyebrow: `Kenapa ${site.name}`,
  title: "Keunggulan yang terasa sejak tegukan pertama",
  subtitle:
    "Kami menjaga kualitas dari biji kopi hingga cangkir yang sampai ke tanganmu.",
  items: [
    {
      icon: "flame",
      title: "Disangrai setiap pagi",
      description:
        "Biji kopi segar kami sangrai dalam batch kecil setiap pagi, sehingga aromanya selalu hidup saat diseduh.",
    },
    {
      icon: "badge-check",
      title: "Barista berpengalaman",
      description:
        "Tim barista kami terlatih menjaga takaran dan suhu seduhan agar setiap gelas konsisten rasanya.",
    },
    {
      icon: "armchair",
      title: "Suasana nyaman",
      description:
        "Kursi empuk, Wi-Fi gratis, dan colokan di setiap meja — cocok untuk bekerja, meeting, atau sekadar bersantai.",
    },
    {
      icon: "map-pin",
      title: "Lokasi mudah dijangkau",
      description:
        "Berada di kawasan yang ramai dan mudah ditemukan, dengan area parkir yang luas untuk kendaraanmu.",
    },
  ] satisfies FeatureItem[],
};

/** 4. HOW IT WORKS / LAYANAN */
export const howItWorks = {
  eyebrow: "Cara Pesan",
  title: "Tiga langkah, kopi siap menemanimu",
  subtitle: "Pesan dari mana saja, atau datang langsung ke tempat kami.",
  items: [
    {
      number: "01",
      icon: "smartphone",
      title: "Pilih menu favoritmu",
      description:
        "Lihat daftar menu unggulan kami, lalu tentukan racikan kopi dan camilan yang pas untuk harimu.",
    },
    {
      number: "02",
      icon: "message-circle",
      title: "Pesan online atau di tempat",
      description:
        "Kirim pesanan via WhatsApp untuk dibawa pulang, atau pesan langsung di kasir saat kamu datang.",
    },
    {
      number: "03",
      icon: "coffee",
      title: "Nikmati dalam hitungan menit",
      description:
        "Pesananmu diseduh dadakan dan siap dalam sekitar 10 menit. Tinggal duduk, santai, dan nikmati.",
    },
  ] satisfies StepItem[],
};

/** 5. TESTIMONIAL */
export const testimonials = {
  eyebrow: "Testimoni",
  title: "Cerita dari pelanggan kami",
  subtitle: "Alasan mereka kembali lagi dan lagi.",
  items: [
    {
      quote:
        "Tempat kerja favorit saya setiap minggu. Wi-Fi cepat, colokan banyak, dan kopinya tidak pernah mengecewakan. Stafnya juga ramah.",
      name: "Ayu Prameswari",
      role: "Desainer lepas",
      avatar: {
        src: "/images/avatar-ayu.jpg",
        alt: "Potret Ayu Prameswari",
      },
    },
    {
      quote:
        "Kopi susu arennya juara dan harganya bersahabat buat mahasiswa. Saya hampir tiap hari mampir sebelum kelas.",
      name: "Rendi Saputra",
      role: "Mahasiswa",
      avatar: {
        src: "/images/avatar-rendi.jpg",
        alt: "Potret Rendi Saputra",
      },
    },
    {
      quote:
        "Suasananya hangat dan tidak bising, pas untuk kumpul tim kecil. Camilannya juga selalu segar dari dapur.",
      name: "Dina Kusuma",
      role: "Pemilik studio yoga",
      avatar: {
        src: "/images/avatar-dina.jpg",
        alt: "Potret Dina Kusuma",
      },
    },
  ] satisfies TestimonialItem[],
};

/** 6. PRICING / MENU */
export const menu = {
  eyebrow: "Menu Unggulan",
  title: "Favorit yang paling sering dipesan",
  subtitle: "Harga sudah termasuk pajak. Tersedia ukuran besar dengan tambahan Rp 6.000.",
  cta: { label: "Pesan via WhatsApp", href: site.whatsappUrl } satisfies Cta,
  items: [
    {
      name: "Kopi Susu Senja",
      description: "Espresso, susu segar, dan gula aren — racikan andalan kami.",
      price: "Rp 24.000",
      tag: "Terlaris",
      image: {
        src: "/images/menu-kopi-susu-senja.jpg",
        alt: "Segelas kopi susu dengan latte art",
      },
    },
    {
      name: "V60 Single Origin",
      description: "Seduhan manual dengan biji arabika pilihan, bersih dan berbuah.",
      price: "Rp 32.000",
      image: {
        src: "/images/menu-v60.jpg",
        alt: "Seduhan kopi manual V60 di atas meja kayu",
      },
    },
    {
      name: "Croissant Mentega",
      description: "Dipanggang segar setiap pagi, renyah di luar dan lembut di dalam.",
      price: "Rp 28.000",
      image: {
        src: "/images/menu-croissant.jpg",
        alt: "Croissant mentega segar di atas piring",
      },
    },
  ] satisfies MenuItem[],
};

/** 7. FAQ (accordion) */
export const faq = {
  eyebrow: "FAQ",
  title: "Pertanyaan yang sering diajukan",
  subtitle: "Belum menemukan jawabanmu? Chat kami via WhatsApp.",
  items: [
    {
      question: "Apakah bisa pesan online?",
      answer:
        "Bisa. Kirim pesanan melalui WhatsApp, lalu tunggu konfirmasi dari kami. Pesanan bisa diambil di tempat atau diantar untuk area tertentu.",
    },
    {
      question: "Jam berapa saja buka?",
      answer: `Kami buka ${openingHoursSummary}, termasuk hari libur nasional.`,
    },
    {
      question: "Apakah ada Wi-Fi dan colokan?",
      answer:
        "Ada. Wi-Fi gratis dan colokan listrik tersedia di seluruh area indoor, jadi tempat ini nyaman untuk bekerja atau meeting.",
    },
    {
      question: "Bisa reservasi untuk rombongan?",
      answer:
        "Bisa untuk 6 orang ke atas. Hubungi kami minimal 1 hari sebelumnya via WhatsApp agar kami menyiapkan tempat terbaik untukmu.",
    },
    {
      question: "Metode pembayaran apa saja yang diterima?",
      answer:
        "Kami menerima tunai, QRIS, kartu debit/kredit, serta dompet digital populer.",
    },
  ] satisfies FaqItem[],
};

/** 8. CTA BANNER */
export const ctaBanner = {
  title: `Seduh senja kamu di ${site.name}`,
  subtitle:
    "Pesan sekarang dan tunggu sekitar 10 menit — kopi hangatmu siap menemani sisa hari.",
  primaryCta: { label: "Chat WhatsApp", href: site.whatsappUrl } satisfies Cta,
  secondaryCta: { label: "Lihat Lokasi", href: site.mapUrl } satisfies Cta,
};

/** 9. FOOTER */
export const footer = {
  blurb:
    "Coffee shop lokal dengan biji kopi nusantara yang disangrai segar setiap pagi.",
  columns: {
    hoursTitle: "Jam Buka",
    navTitle: "Navigasi",
    contactTitle: "Kontak",
  },
  openingHours: OPENING_HOURS,
  disclaimer:
    "Demo template: seluruh nama, harga, alamat, dan testimonial di halaman ini bersifat fiktif.",
};
