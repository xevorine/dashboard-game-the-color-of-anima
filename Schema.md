# Database Schema Mapping

Berikut adalah pemetaan data yang diharapkan oleh dashboard ini dari API Backend (PostgreSQL via Supabase):

## 1. Players & Sessions
- `players`: Menyimpan data dasar pemain (ID, Nama, Tanggal Registrasi).
- `sessions`: Mencatat sesi bermain, waktu mulai/selesai, dan flag `isscored` jika data sesi telah dihitung oleh *scoring engine*.

## 2. Questions & Dialogue
- `questions`: Data interaksi atau dialog dengan NPC.
- `optionsjson`: Struktur JSON krusial yang menyimpan opsi jawaban pemain.
  - **Struktur**:
    ```json
    {
      "text": "Jawaban pemain",
      "oceanTrait": "Openness",
      "oceanWeight": 1,
      "nextDialogue": "id-baris-selanjutnya",
      "triggeredFlag": "flag_tertentu"
    }
    ```

## 3. Telemetry (Events & Minigames)
- `events`: Log aktivitas modular.
- `minigames`: Statistik skor dan durasi spesifik untuk aktivitas (Fishing, Farming, Hunting, Chopping, Gathering Eggs).

## 4. World State
- `gameprogresses`: Mencatat metrik kemajuan pemain, termasuk *world flags* yang sudah terbuka atau tugas (*quests*) yang terselesaikan (misal: "Membersihkan Lorong", "Membangun Jembatan").
