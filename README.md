# OCW-KB: Open Courseware Komputasi Bergerak

![Wireless & Mobile](https://img.shields.io/badge/Wireless_%26_Mobile-Computing-blue)
![PWA Offline-First](https://img.shields.io/badge/PWA-Offline--First-purple)
![Modules](https://img.shields.io/badge/Modules-16-orange)
![Sync Queue](https://img.shields.io/badge/Sync_Queue-IndexedDB-green)
![License: MIT](https://img.shields.io/badge/License-MIT-lightgrey)
![DOI](https://img.shields.io/badge/DOI-10.5281%2Ffigshare.XXXXXXXX-blue)

Open courseware platform for the **Komputasi Bergerak** (Wireless & Mobile Computing) course at Universitas IPWIJA, Jakarta. Built on [DonatJS](https://donat.id) — a zero-dependency, no-build-step, JSON-driven micro-framework. Covers 16 structured modules guiding students from wireless network fundamentals through Progressive Web App architecture, culminating in a fully functional offline-first task management app called **Smart Mobile Task & Sync**.

---

## Key Features

- **16-Module Curriculum** — 4 structured parts: Fondasi & Jaringan Nirkabel → OS Mobile & Strategi Aplikasi → PWA, Database & Sinkronisasi → UX Mobile, Tren & Proyek UAS.
- **Project-Driven Learning** — Every module is one puzzle piece. End result: a deployable PWA with full offline CRUD, Service Worker caching, Sync Queue, and auto-sync on reconnection.
- **JSON-Driven Architecture** — All lecture content defined as plain JavaScript objects (`pages.learn`). No CMS backend, no database.
- **Zero-Dependency Runtime** — No Node.js, Webpack, Babel, or external libraries. Runs in any ES6+ browser.
- **Integrated Quiz Engine** — Password-protected UTS/UAS assessment with `btoa`-encoded answer keys and start-time gating.
- **Certificate Verifier** — Credential lookup with unique ID validation (`SLS-YYYY-NNN` format).
- **Prev/Next Navigation** — `learn-patch.js` adds sequential module navigation with "Baca Penuh" modal reader and keyboard shortcuts.
- **Micro Routing System** — Query-string SPA routing with automatic content resolution and History API support.

---

## Prerequisites & Installation

No runtime dependencies. Only a modern browser supporting ES6+ is required.

1. Clone this repository:
   ```bash
   git clone https://github.com/sismadi/ocw-kb.git
   cd ocw-kb
   ```
2. Serve with any static file server — VS Code Live Server, Python `http.server`, or Nginx.
3. Open `index.html` in the browser. No build step needed.

> `script.js` and `svg.js` are loaded from the DonatJS Core CDN (`https://donatjs.github.io/core/`). Internet connection required on first load, or self-host for offline use.

---

## Quick Start

Define a minimal page in `pages/home.js`:

```javascript
pages.home = [
    {
        section: 'titleHero',
        title: 'Halo Dunia',
        description: 'Konten berbasis JSON-driven.'
    }
];
```

Declare modules in `pages/index.js`:

```javascript
const pageFiles = ['home', 'learn', 'kuis', 'cert'];
```

Define the loader in `dataset.js`:

```javascript
const pages = {};

function loadPageScripts(files, callback) {
    let loaded = 0;
    files.forEach(name => {
        const script = document.createElement('script');
        script.src = `pages/${name}.js`;
        script.onload = () => {
            loaded++;
            if (loaded === files.length) callback();
        };
        document.head.appendChild(script);
    });
}
```

Bootstrap in `index.html` before `</body>`:

```html
<script src="pages/index.js"></script>
<script src="dataset.js"></script>
<script>
    loadPageScripts(pageFiles, () => { renderMenu(); });
</script>
```

---

## Usage

### Curriculum Structure

| Bagian | Pertemuan | Topik |
|---|---|---|
| 1: Fondasi & Jaringan Nirkabel | P1–P4 | Wireless vs Mobile Computing, Teori Mobilitas & Handover, Standar IEEE (WPAN/WLAN/WMAN/WWAN), Arsitektur OS Mobile |
| 2: OS Mobile & Strategi Aplikasi | P5–P8 | LMK & IPC, Intent Android, Native vs Hybrid vs PWA, Mobile Web Optimization, UTS |
| 3: PWA, Database & Sinkronisasi | P9–P11 | Service Worker & Cache Strategies, SQLite & IndexedDB, Offline-First, Sync Queue, Conflict Resolution |
| 4: UX Mobile, Tren & Proyek UAS | P12–P16 | Thumb Zone & Touch Target, Skeleton Screen, 5G/IoT/Edge Computing, Final Review, UAS |

### Learning Module Schema (`pages.learn`)

```javascript
pages.learn = {
    categories: [
        {
            name: 'Bagian 1: Fondasi & Jaringan Nirkabel',
            items: [
                {
                    id: 'modul01',
                    title: 'Pertemuan 1: Pengenalan Wireless & Mobile Computing',
                    lines: [
                        '**Bold text** dan *italic* didukung.',
                        'card:Judul:Deskripsi konten kartu.',
                        'skill:85%:Label kompetensi:Tag level',
                        'table:[{"Kolom A": "Nilai 1", "Kolom B": "Nilai 2"}]',
                        '```javascript',
                        'const x = 1; // blok kode',
                        '```'
                    ]
                }
            ]
        }
    ]
};
```

### Inline Directives (inside `lines` arrays)

| Directive | Output |
|---|---|
| `card:Judul:Deskripsi` | Feature card (auto-gridded) |
| `skill:85%:Label:Tag` | Skill progress bar |
| `table:[{...}]` | Rendered data table |
| `` ```javascript `` ... `` ``` `` | Syntax-highlighted code block |
| `step:year:Label:Detail` | Timeline step |
| `form:quiz` | Protected quiz form |
| `form:validate-cert` | Certificate lookup form |

### Quiz Module

```javascript
pages.kuis = [
    {
        section: 'article',
        rightCol: {
            lines: ['form:quiz'],
            startTime: '2026-05-12T08:00:00',
            password: 'YourPassword',
            questions: [
                {
                    q: 'Apa perbedaan mendasar antara Wireless dan Mobile Computing?',
                    options: ['Sama saja', 'Wireless = transmisi, Mobile = mobilitas pengguna', 'Mobile selalu butuh kabel', 'Wireless hanya untuk HP'],
                    ans: btoa('Wireless = transmisi, Mobile = mobilitas pengguna')
                }
            ]
        }
    }
];
```

### Certificate Registry

```javascript
pages.certificates = {
    'SLS-2026-001': {
        name: 'Full Name',
        exam: 'Komputasi Bergerak — Semester Genap 2026',
        score: '98/100',
        date: '19 April 2026'
    }
};
```

---

## Repository Structure

```
ocw-kb/
├── index.html          # Entry point & layout shell
├── style.css           # Local overrides (info-card grid patch)
├── dataset.js          # pages registry & loadPageScripts()
├── learn-patch.js      # Prev/Next navigation + "Baca Penuh" modal
├── pages/
│   ├── index.js        # pageFiles manifest
│   ├── home.js         # Landing page — ringkasan kurikulum & sitasi
│   ├── learn.js        # 16-modul konten kuliah (Smart Mobile Task & Sync)
│   ├── kuis.js         # Quiz engine data (UTS/UAS)
│   └── cert.js         # Certificate registry & verifier page
├── CITATION.cff        # Academic citation metadata
├── zenodo.json         # Zenodo deposit metadata
├── figshare.json       # Figshare deposit metadata
└── researchgate.json   # ResearchGate deposit metadata
```

---

## How to Cite

```bibtex
@software{sismadi_ocw_kb_2026,
  author       = {Sismadi, Wawan},
  title        = {{OCW-KB: Open Courseware Komputasi Bergerak}},
  year         = {2026},
  publisher    = {Figshare},
  doi          = {10.5281/figshare.XXXXXXXX},
  url          = {https://doi.org/10.5281/figshare.XXXXXXXX},
  note         = {Open courseware for Wireless \& Mobile Computing.
                  16 modules. Target project: Smart Mobile Task \& Sync (PWA Offline-First).
                  Built on DonatJS zero-dependency micro-framework.
                  Repository: https://github.com/sismadi/ocw-kb}
}
```
