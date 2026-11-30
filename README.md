<div align="center">

<!-- ════════════════════════════════════════════════════════════
     HERO BANNER — Full animated 3D grid, nebula, glitch title,
     DNA helix, circuit board, star field, hexagon features
     ════════════════════════════════════════════════════════════ -->
<img src="assets/hero.svg" width="100%" alt="RECORDLINE — Document Intelligence Workbench"/>

<br/>

<!-- ══ ANIMATED TYPING HEADLINE ══ -->
<a href="https://github.com/Angel-ai1612/RecordLine">
<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=800&size=24&pause=600&color=00FFF2&center=true&vCenter=true&multiline=true&width=900&height=90&lines=⚡+Ingest+PDF+%7C+DOCX+%7C+XLSX+%7C+PNG+%7C+JPEG;🔗+Auto-detect+document+relationships+via+Graph;🛡️+100%25+Local+·+Zero+cloud+·+Zero+tracking;🤖+Ask+evidence-grounded+questions+with+AI;📅+Auto-build+a+dated+timeline+of+all+events" alt="Typing SVG"/>
</a>

<br/><br/>

<!-- ══ BADGE ROW 1 — Tech Stack ══ -->
<img src="https://img.shields.io/badge/Python-3.11_|_3.12-3776AB?style=for-the-badge&logo=python&logoColor=white&labelColor=06001a" alt="Python"/>
&nbsp;
<img src="https://img.shields.io/badge/FastAPI-0.115-009688?style=for-the-badge&logo=fastapi&logoColor=white&labelColor=06001a" alt="FastAPI"/>
&nbsp;
<img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white&labelColor=06001a" alt="React"/>
&nbsp;
<img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white&labelColor=06001a" alt="TypeScript"/>
&nbsp;
<img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white&labelColor=06001a" alt="Vite"/>
&nbsp;
<img src="https://img.shields.io/badge/TanStack-Router-FF4154?style=for-the-badge&logo=reactquery&logoColor=white&labelColor=06001a" alt="TanStack"/>

<br/><br/>

<!-- ══ BADGE ROW 2 — Status ══ -->
<img src="https://img.shields.io/badge/Tests-42%2F42_Pass-00C851?style=for-the-badge&logo=pytest&logoColor=white&labelColor=06001a" alt="Tests"/>
&nbsp;
<img src="https://img.shields.io/badge/F1_Score-100%25-00FFF2?style=for-the-badge&logo=atom&logoColor=white&labelColor=06001a" alt="F1"/>
&nbsp;
<img src="https://img.shields.io/badge/Security-PASS-7B2FFF?style=for-the-badge&logo=shield&logoColor=white&labelColor=06001a" alt="Security"/>
&nbsp;
<img src="https://img.shields.io/badge/Privacy-Local_Only-FF2F86?style=for-the-badge&logo=gnuprivacyguard&logoColor=white&labelColor=06001a" alt="Privacy"/>
&nbsp;
<img src="https://img.shields.io/badge/OCR-RapidOCR_ONNX-FF6B35?style=for-the-badge&logo=tensorflow&logoColor=white&labelColor=06001a" alt="OCR"/>
&nbsp;
<img src="https://img.shields.io/badge/AI-Gemini_Optional-4285F4?style=for-the-badge&logo=google&logoColor=white&labelColor=06001a" alt="Gemini"/>

<br/><br/>

<!-- ══ GITHUB LIVE STATS ══ -->
<img src="https://img.shields.io/github/stars/Angel-ai1612/RecordLine?style=for-the-badge&logo=github&labelColor=06001a&color=FFE600" alt="Stars"/>
&nbsp;
<img src="https://img.shields.io/github/forks/Angel-ai1612/RecordLine?style=for-the-badge&logo=github&labelColor=06001a&color=00FFF2" alt="Forks"/>
&nbsp;
<img src="https://img.shields.io/github/last-commit/Angel-ai1612/RecordLine?style=for-the-badge&logo=github&labelColor=06001a&color=FF2F86" alt="Last Commit"/>
&nbsp;
<img src="https://img.shields.io/github/languages/top/Angel-ai1612/RecordLine?style=for-the-badge&logo=github&labelColor=06001a&color=7B2FFF" alt="Top Language"/>

</div>

<br/>

---

<div align="center">

## `> WHAT IS RECORDLINE?`

</div>

<div align="center">
<table>
<tr>
<td>

```
╔══════════════════════════════════════════════════════════════════╗
║  RECORDLINE is a local, evidence-first document intelligence     ║
║  workbench. Upload your files. It extracts every fact,          ║
║  links related documents, flags contradictions, builds a        ║
║  timeline, and answers questions — with citations you can       ║
║  click open. Everything runs on YOUR machine. Nothing leaves.   ║
╚══════════════════════════════════════════════════════════════════╝
```

</td>
</tr>
</table>
</div>

<br/>

---

<div align="center"><img src="assets/divider.svg" width="100%" alt=""/></div>

<br/>

## `> SYSTEM STATUS`

<div align="center">

<img src="assets/metrics.svg" width="100%" alt="Live Metrics"/>

</div>

<br/>

---

<div align="center"><img src="assets/divider.svg" width="100%" alt=""/></div>

<br/>

## `> ARCHITECTURE`

<div align="center">

```
                     ╔══════════════════════════════╗
                     ║   YOUR BROWSER  :8080         ║
                     ║  ┌────┬────┬────┬────┬────┐  ║
                     ║  │Docs│Grph│Conf│Time│ Ask│  ║
                     ║  └──┬─┴──┬─┴──┬─┴──┬─┴──┬─┘  ║
                     ║     └────┴────┴────┴────┘      ║
                     ║   src/api/hooks.ts ← one line  ║
                     ╚══════════════╤═══════════════╝
                                    │ HTTP REST
                     ╔══════════════╧═══════════════╗
                     ║   FASTAPI BACKEND  :8000      ║
                     ║  ┌──────┐  ┌──────────────┐  ║
                     ║  │Queue │→ │  2 Workers   │  ║
                     ║  │      │  │  (child proc)│  ║
                     ║  └──────┘  └──────┬───────┘  ║
                     ║                   ↓           ║
                     ║  ┌────────────────────────┐   ║
                     ║  │  Analysis Engine        │   ║
                     ║  │  Entity · TF-IDF · Ref  │   ║
                     ║  │  Temporal · Conflict     │   ║
                     ║  └──────────┬─────────────┘   ║
                     ║             ↓                  ║
                     ║  ┌──────────────────────────┐  ║
                     ║  │  Ask Router (5 layers)   │  ║
                     ║  │  Budget → Graph → Help   │  ║
                     ║  │  → TF-IDF → Gemini opt.  │  ║
                     ║  └──────────────────────────┘  ║
                     ║  SQLite WAL  +  File Store      ║
                     ╚═════════════════════════════╝
```

</div>

---

<div align="center"><img src="assets/divider.svg" width="100%" alt=""/></div>

## `> FEATURE MATRIX`

<table>
<thead>
<tr>
<th>🔬 Module</th>
<th>🚀 Capability</th>
<th>🎯 Detail</th>
<th>✅ Status</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>📄 Ingestion</b></td>
<td>Multi-format upload</td>
<td>PDF · DOCX · XLSX · PNG · JPEG — 25 MiB cap, streaming</td>
<td><code>🟢 LIVE</code></td>
</tr>
<tr>
<td><b>🔍 Extraction</b></td>
<td>Bounded child process</td>
<td>PDF blocks/pages · DOCX paragraphs/tables · XLSX rows/cells</td>
<td><code>🟢 LIVE</code></td>
</tr>
<tr>
<td><b>👁️ OCR</b></td>
<td>RapidOCR ONNX</td>
<td>Offline image text extraction with per-word confidence scores</td>
<td><code>🟢 LIVE</code></td>
</tr>
<tr>
<td><b>🕸️ Graph</b></td>
<td>Relationship engine</td>
<td>Entity overlap + TF-IDF + explicit ref + temporal → 100% F1</td>
<td><code>🟢 LIVE</code></td>
</tr>
<tr>
<td><b>⚔️ Conflicts</b></td>
<td>Fact clustering</td>
<td>Groups docs by shared facts, flags value mismatches → 100%</td>
<td><code>🟢 LIVE</code></td>
</tr>
<tr>
<td><b>📅 Timeline</b></td>
<td>Chronological view</td>
<td>Extracts + normalizes all dated events → 100% exact accuracy</td>
<td><code>🟢 LIVE</code></td>
</tr>
<tr>
<td><b>💬 Ask</b></td>
<td>5-layer Q&A router</td>
<td>Budget/Graph/Help/TF-IDF/Gemini — cited, evidence-grounded</td>
<td><code>🟢 LIVE</code></td>
</tr>
<tr>
<td><b>📋 Audit</b></td>
<td>Review history</td>
<td>All confirm/reject actions logged, reviewable, filterable</td>
<td><code>🟢 LIVE</code></td>
</tr>
<tr>
<td><b>🤖 Gemini AI</b></td>
<td>Optional LLM assist</td>
<td>Free-tier, local-only config, 5-call fuse, JSON-cited output</td>
<td><code>🟡 OPT-IN</code></td>
</tr>
</tbody>
</table>

---

<div align="center"><img src="assets/divider.svg" width="100%" alt=""/></div>

## `> QUICK START`

<div align="center">
<img src="assets/terminal.svg" width="100%" alt="Terminal output"/>
</div>

<br/>

### ⚡ One-command launch

```powershell
# Full setup (first time only)
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
npm install
Copy-Item .env.example .env.local

# 🚀 Launch everything
npm run dev:all
```

> Both backend (`127.0.0.1:8000`) and frontend (`127.0.0.1:8080`) launch in one terminal.
> `Ctrl+C` stops both. The combined runner refuses Python versions outside 3.11–3.12.

---

### 🔧 Separate terminals (more control)

<table>
<tr>
<td width="50%">

**Terminal 1 — Backend**
```powershell
.\.venv\Scripts\python.exe -m uvicorn `
  backend.app.main:app `
  --host 127.0.0.1 `
  --port 8000
```

</td>
<td width="50%">

**Terminal 2 — Frontend**
```powershell
npm run dev -- --host 127.0.0.1
```
Then open → **http://127.0.0.1:8080**

</td>
</tr>
</table>

---

<div align="center"><img src="assets/divider.svg" width="100%" alt=""/></div>

## `> WORKSPACE VIEWS`

<div align="center">

| View | Icon | What it does |
|:----:|:----:|:-------------|
| **Documents** | 📄 | Upload files, track processing, browse extracted passages & facts |
| **Graph** | 🕸️ | Interactive force-directed network of all document relationships |
| **Conflicts** | ⚔️ | Evidence-clustered contradictions — confirm, reject, audit |
| **Timeline** | 📅 | All dated events across all documents in one chronological view |
| **Ask** | 💬 | Type a question → get a cited answer backed by source passages |
| **Audit** | 📋 | Full review history with timestamps, decisions, and evidence |

</div>

---

<div align="center"><img src="assets/divider.svg" width="100%" alt=""/></div>

## `> OPTIONAL GEMINI AI MODE`

<div align="center">

```
┌─────────────────────────────────────────────────────────┐
│  DISABLED BY DEFAULT. Opt in with a backend-only key.   │
└─────────────────────────────────────────────────────────┘
```

</div>

```powershell
# 1. Create local credentials file (git-ignored, never committed)
Copy-Item backend\.env.example backend\.env.local

# 2. Edit it
notepad backend\.env.local
```

```env
DOCTRACE_GEMINI_ENABLED=true
GEMINI_API_KEY=your-free-tier-key-here
DOCTRACE_GEMINI_MAX_CALLS=5
```

**Built-in safety controls:**

| Control | Value |
|:--------|:------|
| 🔒 Key location | `backend/.env.local` — git-ignored, never in frontend |
| 🧱 Process fuse | Max **5** provider attempts, then local fallback forever |
| 📤 Data sent | Question + top **3** retrieved passages only |
| ⛔ On any failure | Falls back silently to local TF-IDF answer |
| 🤖 Model | `gemini-3.5-flash-lite` — no Search, no tools |
| 📡 Deterministic paths | Budget/deadline answers always stay **local** |

---

<div align="center"><img src="assets/divider.svg" width="100%" alt=""/></div>

## `> PERFORMANCE & EVALUATION`

<div align="center">

```
  Relationship F1    ████████████████████  100%  dev + held-out
  Conflict Precision ████████████████████  100%  dev + held-out
  Conflict Recall    ████████████████████  100%  dev + held-out
  Timeline Accuracy  ████████████████████  100%  10/10 · 6/6
  Evidence Accuracy  ████████████████████  100%  12/12 · 4/4
  Fact Extraction    ████████████████████  100%  dev labelled
  Backend Tests      ████████████████████  42/42 pytest
  Frontend Tests     ████████████████████  18/18 vitest
  Vuln Audit         ████████████████████  0 npm vulnerabilities
  Security Review    ████████████████████  0 Critical · 0 High open
```

> ⚠️ Figures from a generated corpus — regression evidence only, not general accuracy claims.
> See [evaluation_report.md](evaluation_report.md) for denominators, definitions, and active modes.

</div>

```powershell
# Run the full evaluation yourself
.\.venv\Scripts\python.exe -m pytest -q backend\tests   # 42 backend tests
npm test                                                  # 18 frontend tests
npm run build                                             # production build check
.\.venv\Scripts\python.exe backend\evaluate.py           # full eval report
Invoke-RestMethod http://127.0.0.1:8000/health           # live health check
```

---

<div align="center"><img src="assets/divider.svg" width="100%" alt=""/></div>

## `> CONFIGURATION REFERENCE`

<details>
<summary><b>🔧 Click to expand all environment variables</b></summary>

<br/>

| Variable | Default | Purpose |
|----------|---------|---------|
| `VITE_API_BASE_URL` | *(unset)* | Frontend API — set `http://127.0.0.1:8000` for live backend |
| `DOCTRACE_DATABASE_URL` | `sqlite:///backend/data/doctrace.db` | SQLAlchemy database URL |
| `DOCTRACE_FILES_DIR` | `backend/data/files` | Uploaded document storage directory |
| `DOCTRACE_MAX_UPLOAD_BYTES` | `26214400` (25 MiB) | Per-file upload size cap |
| `DOCTRACE_WORKERS` | `2` | Background extraction workers (clamped 1–4) |
| `DOCTRACE_MAX_PENDING_JOBS` | `8` | Pending queue capacity (clamped 1–64) |
| `DOCTRACE_EXTRACTION_TIMEOUT_SECONDS` | `120` | Per-document extraction timeout |
| `DOCTRACE_CORS_ORIGINS` | localhost 5173 & 8080 | Exact allowed Vite origins |
| `DOCTRACE_SIMILARITY_MODE` | `tfidf` | Similarity algorithm mode |
| `SEED_DEFAULT_WORKSPACE` | *(unset)* | Optional idempotent default workspace ID |
| `DOCTRACE_TEST_FONT` | auto-detected | Test generator TrueType font for rupee glyph |
| `GEMINI_API_KEY` | *(unset)* | Backend-only optional Gemini key |
| `DOCTRACE_GEMINI_ENABLED` | `false` | Must be `true` to enable Gemini |
| `DOCTRACE_GEMINI_MAX_CALLS` | `5` | Per-process Gemini attempt ceiling |

</details>

---

<div align="center"><img src="assets/divider.svg" width="100%" alt=""/></div>

## `> PROJECT STRUCTURE`

```
RecordLine/
│
├── 🎨 assets/                    ← Animated SVG assets for this README
│   ├── hero.svg                  ← 3D grid · nebula · glitch title · hexagons
│   ├── metrics.svg               ← Live metrics dashboard
│   ├── terminal.svg              ← Animated terminal output
│   └── divider.svg               ← Animated section dividers
│
├── 🐍 backend/
│   ├── app/
│   │   ├── main.py               ← FastAPI routes (all 30+ endpoints)
│   │   ├── analysis.py           ← Relationship + conflict engine
│   │   ├── extraction.py         ← PDF/DOCX/XLSX/image parsers + OCR
│   │   ├── gemini.py             ← Optional Gemini adapter (5-call fuse)
│   │   ├── models.py             ← SQLAlchemy ORM models
│   │   ├── schemas.py            ← Pydantic API contracts
│   │   ├── processing.py         ← Upload queue + background workers
│   │   ├── config.py             ← Settings from env
│   │   └── database.py           ← SQLite WAL session factory
│   ├── tests/                    ← 42 pytest tests
│   │   ├── make_test_data.py     ← Deterministic corpus generator
│   │   └── data/                 ← Generated test fixtures
│   ├── requirements.txt
│   ├── evaluate.py               ← Full evaluation script
│   └── smoke.py                  ← End-to-end API smoke test
│
├── ⚛️ src/
│   ├── api/
│   │   ├── hooks.ts              ← ALL data hooks (single API boundary)
│   │   ├── client.ts             ← Mock/HTTP toggle
│   │   ├── mockApi.ts            ← Demo data (imports mockData only)
│   │   └── types.ts              ← Shared TypeScript types
│   ├── routes/                   ← TanStack Router page components
│   ├── components/               ← React UI components
│   │   └── ui/                   ← shadcn/ui primitives
│   ├── animations/               ← Anime.js motion helpers
│   ├── hooks/                    ← Custom React hooks
│   ├── lib/                      ← Utilities, formatting, validation
│   └── styles.css                ← Shared workbench presentation styles
│
├── 📚 docs/
│   ├── RECORDLINE.md             ← Full technical documentation
│   ├── deploy.md                 ← Deployment, backup, restore, rollback
│   ├── security-review.md        ← Security audit findings
│   ├── privacy-notes.md          ← Privacy obligations
│   ├── a11y-perf-review.md       ← Accessibility & performance review
│   └── Images/                   ← Screenshots for documentation
│
├── ARCHITECTURE.md               ← Architecture decision records
├── package.json
├── vite.config.ts
└── README.md                     ← You are here
```

---

<div align="center"><img src="assets/divider.svg" width="100%" alt=""/></div>

## `> SECURITY & PRIVACY`

<div align="center">

| Property | 🟢 Safe | Detail |
|:--------:|:-------:|:-------|
| 🌐 Network binding | ✅ | Loopback only — `127.0.0.1`, never `0.0.0.0` |
| 🔑 Authentication | ✅ | Single-user local tool — no auth needed |
| 📡 External calls | ✅ | None unless Gemini explicitly enabled |
| 🗄️ Storage | ✅ | Local SQLite WAL + local filesystem |
| 🔐 Secrets | ✅ | `.env.local` files, git-ignored, never in `VITE_*` |
| 🛡️ CORS | ✅ | Exact allowlist, no credentials forwarded |
| 📋 Security headers | ✅ | `nosniff` · `X-Frame-Options: DENY` · `no-store` |
| 🧹 Upload limits | ✅ | 25 MiB cap, type-checked, bounded child-process |

</div>

> ⚠️ **Never** expose RECORDLINE via `0.0.0.0`, a reverse proxy, port forwarding, or tunnel.
> Obtain qualified security/privacy/legal review before any regulated or commercial use.
> Gemini mode creates an external data boundary — the question and retrieved excerpts leave the device.

---

<div align="center"><img src="assets/divider.svg" width="100%" alt=""/></div>

## `> DATA & BACKUP`

SQLite WAL sidecars (`doctrace.db`, `.db-shm`, `.db-wal`) and `backend/data/files/` form **one consistency unit**. Always stop the backend before copying.

```powershell
# Stop backend first, then:
xcopy /E /I backend\data backup\doctrace-$(Get-Date -Format "yyyyMMdd")
```

See [`docs/deploy.md`](docs/deploy.md) for safe backup, restore, WAL checkpoint, and rollback procedures.

---

<div align="center"><img src="assets/divider.svg" width="100%" alt=""/></div>

## `> DOCUMENTATION`

<div align="center">

| 📄 Document | 📌 Contents |
|:------------|:-----------|
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | Architecture decisions, rationale, ADRs |
| [`docs/RECORDLINE.md`](docs/RECORDLINE.md) | Full technical spec, UML, API, data model |
| [`docs/deploy.md`](docs/deploy.md) | Deployment, backup, restore, health check |
| [`docs/security-review.md`](docs/security-review.md) | Security audit — findings & mitigations |
| [`docs/privacy-notes.md`](docs/privacy-notes.md) | Privacy obligations & data flow |
| [`docs/a11y-perf-review.md`](docs/a11y-perf-review.md) | Accessibility & performance audit |
| [`evaluation_report.md`](evaluation_report.md) | Metric definitions, results, denominators |
| [`TASKS.md`](TASKS.md) | Current task backlog & roadmap |

</div>

---

<div align="center">

<img src="assets/divider.svg" width="100%" alt=""/>

<br/>

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=18&pause=800&color=7B2FFF&center=true&vCenter=true&width=700&height=60&lines=Built+for+evidence.+Designed+for+trust.;Local+·+Private+·+Evidence-first+·+No+cloud;Every+answer+comes+with+a+source+you+can+verify." alt="Footer"/>

<br/>

**⭐ Star this repo if RECORDLINE makes sense of your documents!**

<br/>

<img src="https://img.shields.io/github/stars/Angel-ai1612/RecordLine?style=social" alt="Stars"/>
&nbsp;&nbsp;
<img src="https://img.shields.io/github/watchers/Angel-ai1612/RecordLine?style=social" alt="Watchers"/>

<br/><br/>

<sub>RECORDLINE is connected to <a href="https://lovable.dev">Lovable</a>. Never force-push, rebase, amend, or squash published commits — use forward commits or reverts.</sub>

</div>
