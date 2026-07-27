# Development Rules

Saat berkontribusi atau memodifikasi kode di repositori ini, ikuti aturan berikut:

1. **Gunakan Utility First CSS**
   Seluruh *styling* harus menggunakan *utility classes* dari Tailwind CSS v4. Hindari membuat file `.css` khusus kecuali untuk *global base styles* di `index.css`.

2. **Gunakan Warna Spesifik, Bukan Generik**
   Gunakan palet warna heksadesimal spesifik untuk UI (*glassmorphism*, warna pastel) seperti yang ada di `Design.md`. Contoh: `bg-[#F9FAFB]`, `text-[#111827]`.

3. **Routing Sederhana**
   Untuk menjaga proyek tetap ringan tanpa dependensi berlebih di awal, navigasi diatur melalui *state* `currentPage` di dalam `App.tsx` yang me-render *Lazy Loaded components*. 

4. **Hindari Komponen yang Terlalu Gemuk**
   Jika sebuah file melebihi 400 baris (contoh: `DialogueEditor.tsx`), pertimbangkan untuk memecahnya menjadi komponen-komponen kecil di dalam sub-folder `/components`.

5. **Konsistensi Penamaan**
   - File komponen menggunakan PascalCase (`Sidebar.tsx`, `Dashboard.tsx`).
   - Variabel *state* menggunakan camelCase.
   - Konstanta menggunakan UPPER_SNAKE_CASE.
