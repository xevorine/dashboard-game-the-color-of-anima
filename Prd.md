# Product Requirements Document (PRD) - Dashboard

## Ringkasan Proyek
Dashboard ini adalah panel admin untuk game **The Color of Anima - Village Ekatva**, sebuah game RPG *Cozy Life Simulation* yang mengintegrasikan **Asesmen Psikologi Tersembunyi (Stealth Assessment)** menggunakan standar kepribadian *Big Five (O-C-E-A-N)*.

## Tujuan Dashboard
Memfasilitasi dua jenis pengguna utama:
1. **Developer & QA**: Untuk memantau telemetri (kapan pemain masuk, minigame apa yang dimainkan, bug apa yang terjadi).
2. **Psikolog & Game Designer**: Untuk merancang skenario dialog, mengatur bobot psikologis dari setiap opsi jawaban, dan melihat grafik kepribadian pemain.

## Core Features
1. **Dialogue & Question Bank Manager**
   - CRUD untuk percabangan dialog NPC.
   - Penentuan *Required World Flag* dan *Triggered World Flag*.
   - Pemetaan *Player Responses* dengan bobot domain OCEAN (Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism).

2. **Telemetry Viewer**
   - Menampilkan metrik *real-time* dari minigame (Fishing, Farming, Hunting, Chopping, Gathering Eggs).
   - *Activity Log* untuk melihat status keberhasilan pemain dalam *Story Sub-games*.

3. **Psychometric Analytics**
   - *Scoring Engine Visualizer* untuk mengonversi data pilihan pemain menjadi grafik profil psikologi.
