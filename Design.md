# UI & UX Design

## Visual Identity
Dashboard ini dirancang untuk merepresentasikan "Control Center" yang bersih, profesional, namun tetap terasa dekat dengan *game* bertema *cozy RPG*.
- **Palet Warna Utama**: Putih (`#FFFFFF`), Biru (`#2563EB` untuk interaksi utama), Abu-abu (`#F3F4F6` untuk latar dan *border*).
- **Status Warna**: 
  - Hijau (`#22C55E` atau `text-[#15803D]`): Berhasil, *Growth* positif.
  - Kuning (`#F59E0B` atau `text-[#B45309]`): Peringatan, *Event aborted*.
  - Merah (`#EF4444` atau `text-[#B91C1C]`): Gagal, *Bug*, Perhatian khusus.

## Komponen
- **Ikonografi**: Menggunakan `lucide-react` dengan ukuran yang konsisten (umumnya `size={15}` atau `size={13}`).
- **Grafik**: Menggunakan `recharts` untuk visualisasi pertumbuhan pemain dan rasio metrik (Pie, Line, Bar, dan Radar chart untuk profil OCEAN).
- **Tipografi**: Menggunakan sistem font bawaan Tailwind dengan penekanan hirarki menggunakan ukuran (misal: `text-[13px]`, `text-[11px]`).

## Layout
Terdiri dari komponen `<Sidebar>` statis di kiri dan area *content* dinamis di kanan dengan komponen `<TopNav>` (opsional/kontekstual). Layout membungkus *children* secara responsif.
