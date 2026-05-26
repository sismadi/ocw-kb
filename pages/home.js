pages.home = [
    // 1. HERO
    {
        section: 'hero',
        title: 'Open Courseware Komputasi Bergerak',
        tagline: 'Dari Fondasi Wireless hingga Progressive Web App — Satu Semester, Satu Aplikasi Nyata.',
        description: 'Platform belajar terbuka untuk mata kuliah Komputasi Bergerak. 16 modul terstruktur memandu mahasiswa membangun aplikasi PWA fungsional berbasis Offline-First — memahami jaringan nirkabel, OS mobile, sinkronisasi data, hingga Mobile UX.',
        badges: [
            'Wireless & Mobile',
            'PWA Offline-First',
            '16 Modul',
            'Sync Queue + IndexedDB',
            'License: MIT',
            'DOI: 10.5281/figshare.XXXXXXXX'
        ],
        cta: {
            text: 'Mulai Belajar',
            link: 'learn'
        },
        imgClass: 'di-donat'
    },

    // 2. KEY FEATURES — diambil dari 4 bagian kurikulum learn.js
    {
        section: 'features',
        items: [
            {
                icon: 'di-web',
                title: 'Fondasi & Jaringan Nirkabel',
                content: 'Wireless vs Mobile Computing, teori mobilitas & handover, standar IEEE (WPAN/WLAN/WMAN/WWAN), dan arsitektur OS mobile. 4 pertemuan untuk memahami ekosistem komputasi bergerak dari akar.',
                linkText: 'Mulai Bagian 1 &raquo;',
                linkTarget: 'learn/modul01'
            },
            {
                icon: 'di-setting',
                title: 'OS Mobile & Strategi Aplikasi',
                content: 'Low Memory Killer, IPC & Intent Android, perbandingan Native vs Hybrid vs PWA, dan optimasi Mobile Web. Diuji di UTS dengan studi kasus industri nyata.',
                linkText: 'Mulai Bagian 2 &raquo;',
                linkTarget: 'learn/modul05'
            },
            {
                icon: 'di-code',
                title: 'PWA, Database & Sinkronisasi',
                content: 'Service Worker, Cache Strategies, SQLite & IndexedDB, Offline-First architecture, Sync Queue, dan conflict resolution. Dari aplikasi yang bergantung jaringan menjadi aplikasi yang benar-benar andal.',
                linkText: 'Mulai Bagian 3 &raquo;',
                linkTarget: 'learn/modul09'
            }
        ]
    },

    // 3. KURIKULUM + CARA SITASI
    {
        section: 'article',
        leftCol: {
            subtitle: 'Kurikulum 16 Modul',
            lines: [
                '### Bagian 1: Fondasi & Jaringan Nirkabel',
                '**P1** — Pengenalan Wireless & Mobile Computing',
                '**P2** — Teori dan Operasi Komputasi Bergerak',
                '**P3** — Teknologi Jaringan Nirkabel',
                '**P4** — Mobile Computing & Sistem Operasi Mobile',
                '---',
                '### Bagian 2: OS Mobile & Strategi Aplikasi',
                '**P5** — Mobile Computing & OS Lanjutan',
                '**P6** — Teknologi Mobile Web dan Aplikasi',
                '**P7** — Review Komprehensif — Persiapan UTS',
                '**P8** — Evaluasi Tengah Semester (UTS)',
                '---',
                '### Bagian 3: PWA, Database & Sinkronisasi',
                '**P9** — Teknologi Mobile Web Lanjutan (PWA)',
                '**P10** — Mobile Database & Data Synchronization (Dasar)',
                '**P11** — Mobile Database & Data Synchronization (Lanjutan)',
                '---',
                '### Bagian 4: UX Mobile, Tren & Proyek UAS',
                '**P12** — Mobile UX & Desain Antarmuka Dasar',
                '**P13** — Mobile UX & Desain Antarmuka Lanjutan',
                '**P14** — Tantangan dan Tren Komputasi Bergerak',
                '**P15** — Review Komprehensif — Persiapan UAS',
                '**P16/UAS** — Proyek Smart Mobile Task & Sync'
            ]
        },
        rightCol: {
            subtitle: 'Target Proyek & Cara Sitasi',
            lines: [
                '### Target Proyek Akhir Semester',
                'Mahasiswa membangun **Smart Mobile Task & Sync** — aplikasi PWA berbasis Offline-First dengan:',
                '```javascript',
                '// Fitur yang wajib berfungsi di UAS:\n// ✅ PWA Installable (manifest.json + Service Worker)\n// ✅ Offline Mode: semua CRUD berjalan tanpa koneksi\n// ✅ Sync Queue: antrean perubahan lokal saat offline\n// ✅ Auto-Sync saat kembali online\n// ✅ Mobile UX: Touch Target 44px + Thumb Zone Nav\n// ✅ Skeleton Screen & Online/Offline Indicator\n// ✅ Lighthouse PWA Score ≥ 80',
                '```',
                '---',
                '### Bobot Penilaian UAS',
                'skill:30%:PWA Fungsionalitas & Offline (manifest + SW + cache):Utama',
                'skill:30%:Manajemen Data & Sinkronisasi (CRUD + Sync Queue):Core',
                'skill:20%:Kualitas UX/UI & Responsivitas Mobile:Desain',
                'skill:20%:Kualitas Kode & Dokumentasi:Profesional',
                '---',
                '### How to Cite This Courseware',
                '**Wawan Sismadi.** (2026). *OCW-KB: Open Courseware Komputasi Bergerak*. Figshare. DOI: 10.5281/figshare.XXXXXXXX'
            ]
        }
    }
];
