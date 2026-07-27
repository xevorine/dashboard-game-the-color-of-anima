# System Architecture

Ekosistem *The Color of Anima - Village Ekatva* terdiri dari tiga komponen utama: Game Client, Backend API, dan Admin Dashboard.

## 1. Game Client (Unity)
Game simulasi RPG kehidupan yang dibangun menggunakan **Unity**. 
- Memiliki *branch* fitur modular (misal: `feature/gathering-eggs-mini-games`, `feature/NPC-Behaviour-and-Time-Manager`).
- Bertugas mengirim data telemetri yang intens (gerakan, penyelesaian minigame, pilihan dialog) secara *real-time* ke Backend.

## 2. Backend API (ASP.NET Core)
Berperan sebagai *Scoring Engine* dan jembatan data.
- **Teknologi**: ASP.NET Core MVC.
- **Database**: PostgreSQL (di-host via Supabase) untuk penyimpanan data relasional (Pemain, Sesi, Pertanyaan, Progres Game).
- **Cache**: Redis untuk mengelola data *real-time* dan telemetri berkecepatan tinggi sebelum di-flush ke PostgreSQL.

## 3. Admin Dashboard (Control Center)
Aplikasi web ini.
- **Teknologi**: React (TypeScript), Vite, Tailwind CSS v4.
- **Tujuan**: Memungkinkan *Game Designer* dan Psikolog mengelola *Question Bank*, melihat *Telemetry*, dan memantau skor *Psychometric* (OCEAN) dari sesi pemain.
