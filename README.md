<div align="center">

<img src="assets/banner.svg" width="100%" alt="RECORDLINE Banner"/>

<br/>

<!-- Animated typing SVG -->
<a href="https://github.com/Angel-ai1612/RecordLine">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=22&pause=800&color=00D4FF&center=true&vCenter=true&multiline=true&repeat=true&width=800&height=80&lines=🔍+Ingest+PDF,+DOCX,+XLSX,+PNG,+JPEG+documents;📊+Auto-link+related+files+via+graph+analysis;⚡+Ask+evidence-grounded+questions+with+AI;🛡️+100%+Local+%E2%80%94+No+cloud,+no+tracking" alt="Typing SVG" />
</a>

<br/><br/>

<!-- Animated badges row 1 -->
<a href="#"><img src="https://img.shields.io/badge/Python-3.11%20%7C%203.12-3776AB?style=for-the-badge&logo=python&logoColor=white&labelColor=0d1117" alt="Python"/></a>
<a href="#"><img src="https://img.shields.io/badge/FastAPI-0.115-009688?style=for-the-badge&logo=fastapi&logoColor=white&labelColor=0d1117" alt="FastAPI"/></a>
<a href="#"><img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white&labelColor=0d1117" alt="React"/></a>
<a href="#"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white&labelColor=0d1117" alt="TypeScript"/></a>
<a href="#"><img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white&labelColor=0d1117" alt="Vite"/></a>

<br/>

<!-- Animated badges row 2 -->
<a href="#"><img src="https://img.shields.io/badge/SQLite-WAL%20mode-003B57?style=for-the-badge&logo=sqlite&logoColor=white&labelColor=0d1117" alt="SQLite"/></a>
<a href="#"><img src="https://img.shields.io/badge/RapidOCR-ONNX%20runtime-FF6B35?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDJMMiA3bDEwIDUgMTAtNUwxMiAyeiIgZmlsbD0id2hpdGUiLz48L3N2Zz4=&labelColor=0d1117" alt="OCR"/></a>
<a href="#"><img src="https://img.shields.io/badge/Gemini-Optional%20AI-4285F4?style=for-the-badge&logo=google&logoColor=white&labelColor=0d1117" alt="Gemini"/></a>
<a href="#"><img src="https://img.shields.io/badge/Tests-100%25%20Pass-00C851?style=for-the-badge&logo=pytest&logoColor=white&labelColor=0d1117" alt="Tests"/></a>
<a href="#"><img src="https://img.shields.io/badge/Privacy-Local%20Only-7B2FFF?style=for-the-badge&logo=shield&logoColor=white&labelColor=0d1117" alt="Privacy"/></a>

</div>

---

<div align="center">

## ✨ What is RECORDLINE?

</div>

> **RECORDLINE** is a **local, evidence-first document intelligence workbench** that ingests your files, understands their relationships, detects inconsistencies, builds a timeline, and answers your questions — all **without sending a byte to the cloud**.

<br/>

<div align="center">

```
╔═══════════════════════════════════════════════════════════════════════╗
║                                                                       ║
║   Upload Files  →  Extract Evidence  →  Link Docs  →  Ask Questions  ║
║   PDF DOCX XLSX     Passages & Facts    Graph View     Cited Answers  ║
║   PNG JPEG              OCR                                           ║
║                                                                       ║
╚═══════════════════════════════════════════════════════════════════════╝
```

</div>

---

## 🌌 Feature Showcase

<table>
<tr>
<td width="50%" valign="top">

### 📂 Smart Document Ingestion
```
Supported formats:
  ✅ PDF     → Block + page extraction
  ✅ DOCX    → Paragraph + table rows
  ✅ XLSX    → Row + cell data
  ✅ PNG     → OCR + confidence score
  ✅ JPEG    → OCR + confidence score

Bounded child-process extraction
Time-limited with kill switch
25 MiB upload cap
```

</td>
<td width="50%" valign="top">

### 🔗 Graph Relationship Engine
```
Analysis pipeline:
  ⚡ Entity overlap scoring
  ⚡ TF-IDF semantic similarity
  ⚡ Explicit cross-reference detection
  ⚡ Temporal context matching
  ⚡ Hybrid scoring (100% F1)

Review: Confirm / Reject / Pending
Rejected links excluded from clusters
```

</td>
</tr>
<tr>
<td width="50%" valign="top">

### ⚠️ Conflict Detection
```
Clustering algorithm:
  🔴 Groups docs around shared facts
  🔴 Flags value mismatches
  🔴 Surfaces evidence passages
  🔴 100% precision/recall on corpus

Human review required — the system
never decides which value is correct.
```

</td>
<td width="50%" valign="top">

### 💬 Evidence-Grounded Ask
```
Answer routing:
  1️⃣  Budget/deadline → deterministic
  2️⃣  Graph questions → relationship rows
  3️⃣  Help questions  → product guide
  4️⃣  Generic         → TF-IDF retrieval
  5️⃣  Optional        → Gemini (cited)

Citations open the source passage.
```

</td>
</tr>
</table>

---

## 🚀 Architecture at a Glance

<div align="center">

```
┌─────────────────────────────────────────────────────────────────┐
│                        BROWSER (React + TanStack)               │
│                                                                 │
│  ┌─────────┐  ┌───────┐  ┌──────────┐  ┌────────┐  ┌───────┐  │
│  │Documents│  │ Graph │  │Conflicts │  │Timeline│  │  Ask  │  │
│  └────┬────┘  └───┬───┘  └────┬─────┘  └───┬────┘  └───┬───┘  │
│       └───────────┴───────────┴─────────────┴───────────┘      │
│                               │                                 │
│                    src/api/hooks.ts  ←  one boundary            │
└───────────────────────────────┼─────────────────────────────────┘
                                │ HTTP  127.0.0.1:8000
┌───────────────────────────────┼─────────────────────────────────┐
│                     FastAPI Backend                             │
│                                                                 │
│  ┌────────┐  ┌──────────┐  ┌─────────┐  ┌────────────────────┐ │
│  │ Upload │  │Extraction│  │Analysis │  │   Ask Engine       │ │
│  │ Queue  │→ │ Workers  │→ │ Engine  │→ │  (5 routing layers)│ │
│  └────────┘  └──────────┘  └─────────┘  └────────────────────┘ │
│                                │                                │
│                     SQLite (WAL) + Files                        │
└─────────────────────────────────────────────────────────────────┘
```

</div>

---

## 📊 Performance Metrics

<div align="center">

| Metric | Development Set | Held-Out Set |
|:------:|:---------------:|:------------:|
| 🔗 Relationship Precision | **100%** | **100%** |
| 🔗 Relationship Recall | **100%** | **100%** |
| 🔗 Relationship F1 | **100%** | **100%** |
| ⚠️ Conflict Precision | **100%** | **100%** |
| ⚠️ Conflict Recall | **100%** | **100%** |
| 📅 Timeline Accuracy | **100%** (10/10) | **100%** (6/6) |
| 🔢 Fact Extraction | **100%** (12/12) | **100%** |
| 💡 Evidence Accuracy | **100%** (12/12) | **100%** (4/4) |

> ⚠️ Figures from a generated corpus — regression evidence only, not general accuracy claims.

</div>

---

## ⚙️ Requirements

<div align="center">

| Requirement | Version |
|:-----------:|:-------:|
| 🪟 Windows PowerShell | Any modern |
| 🐍 Python | 3.11 or 3.12 |
| 📦 Node.js + npm | 18+ |
| 💾 Free Disk Space | ~1 GB |

</div>

---

## 🛠️ First-Time Setup

```powershell
# 1. Create Python virtual environment
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt

# 2. Install frontend dependencies
npm install

# 3. Configure environment
Copy-Item .env.example .env.local

# 4. Generate deterministic test corpus (optional)
.\.venv\Scripts\python.exe backend\tests\make_test_data.py
```

---

## ▶️ Running RECORDLINE

### ⚡ One Command (Recommended)

```powershell
npm run dev:all
```

> Launches backend on `127.0.0.1:8000` and frontend on `127.0.0.1:8080` simultaneously.
> Press `Ctrl+C` to stop both.

### 🔧 Separate Terminals

**Terminal 1 — Backend:**
```powershell
.\.venv\Scripts\python.exe -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000
```

**Terminal 2 — Frontend:**
```powershell
npm run dev -- --host 127.0.0.1
```

Then open **http://127.0.0.1:8080** in your browser.

---

## 🤖 Optional: Gemini AI Mode

> Disabled by default. Enables richer Ask answers for generic questions.

```powershell
# 1. Create local backend credentials (never commit this file)
Copy-Item backend\.env.example backend\.env.local
notepad backend\.env.local
```

Set in `backend/.env.local`:
```env
DOCTRACE_GEMINI_ENABLED=true
GEMINI_API_KEY=your-key-here
DOCTRACE_GEMINI_MAX_CALLS=5
```

**Safety controls:**
- 🔒 Key stays in `backend/.env.local` (git-ignored)
- 🧱 Max 5 provider attempts per process lifetime
- 📤 Sends only: question + top 3 retrieved passages
- ⛔ Falls back to local answer on any failure
- 🔄 Deterministic budget/deadline answers remain local always

---

## 🧪 Tests & Evaluation

```powershell
# Backend tests
.\.venv\Scripts\python.exe -m pytest -q backend\tests

# Frontend tests
npm test

# Production build check
npm run build

# Full evaluation report
.\.venv\Scripts\python.exe backend\evaluate.py

# Health check
Invoke-RestMethod http://127.0.0.1:8000/health
```

---

## ⚙️ Configuration Reference

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_BASE_URL` | *(unset)* | Frontend API — set to `http://127.0.0.1:8000` for live backend |
| `DOCTRACE_DATABASE_URL` | `sqlite:///backend/data/doctrace.db` | SQLAlchemy database URL |
| `DOCTRACE_FILES_DIR` | `backend/data/files` | Uploaded document storage |
| `DOCTRACE_MAX_UPLOAD_BYTES` | `26214400` (25 MiB) | Upload size cap |
| `DOCTRACE_WORKERS` | `2` | Background extraction workers (1–4) |
| `DOCTRACE_MAX_PENDING_JOBS` | `8` | Queue capacity (1–64) |
| `DOCTRACE_EXTRACTION_TIMEOUT_SECONDS` | `120` | Per-document extraction timeout |
| `DOCTRACE_CORS_ORIGINS` | localhost 5173 & 8080 | Allowed Vite origins |
| `DOCTRACE_SIMILARITY_MODE` | `tfidf` | Similarity algorithm |
| `GEMINI_API_KEY` | *(unset)* | Backend-only optional Gemini key |
| `DOCTRACE_GEMINI_MAX_CALLS` | `5` | Per-process Gemini attempt ceiling |

---

## 📁 Project Structure

```
RecordLine/
├── 📂 backend/
│   ├── 📂 app/
│   │   ├── 🐍 main.py        — FastAPI routes
│   │   ├── 🐍 analysis.py    — Relationship & conflict engine
│   │   ├── 🐍 extraction.py  — Document parsers + OCR
│   │   ├── 🐍 gemini.py      — Optional AI adapter
│   │   ├── 🐍 models.py      — SQLAlchemy ORM
│   │   ├── 🐍 schemas.py     — Pydantic API contracts
│   │   └── 🐍 processing.py  — Upload + worker queue
│   └── 📂 tests/             — Pytest suite (42 tests)
├── 📂 src/
│   ├── 📂 api/
│   │   ├── 📄 hooks.ts        — All data hooks (single boundary)
│   │   ├── 📄 client.ts       — Mock/HTTP switch
│   │   └── 📄 mockApi.ts      — Demo data
│   ├── 📂 routes/             — TanStack Router pages
│   ├── 📂 components/         — React components
│   └── 📄 styles.css          — Shared workbench styles
├── 📂 docs/                   — Architecture, security, deploy docs
├── 📄 package.json
├── 📄 vite.config.ts
└── 📄 README.md
```

---

## 🛡️ Security & Privacy

<div align="center">

| Property | Status |
|:--------:|:------:|
| 🌐 Network binding | Loopback only (`127.0.0.1`) |
| 🔐 Authentication | None (single-user local tool) |
| 📡 External calls | None (Gemini is opt-in only) |
| 🗄️ Data storage | Local SQLite + local filesystem |
| 🔑 Secret handling | `.env.local` files, git-ignored |
| 🧹 CORS | Exact allowlist, no credentials |
| 📄 Security headers | `nosniff`, `DENY`, `no-store` |

</div>

> ⚠️ **Do not** expose RECORDLINE via `0.0.0.0`, a reverse proxy, port forwarding, or tunnel.
> Obtain qualified security/privacy/legal review before any regulated or commercial use.

---

## 🗺️ Workspace Views

<div align="center">

| View | Purpose |
|:----:|:--------|
| 📄 **Documents** | Upload, process, and browse extracted passages |
| 🕸️ **Graph** | Interactive relationship network between files |
| ⚔️ **Conflicts** | Grouped inconsistencies with evidence clusters |
| 📅 **Timeline** | Chronological view of all dated events |
| 💬 **Ask** | Evidence-grounded Q&A with cited passages |
| 📋 **Audit** | Full history of review actions |

</div>

---

## 🔄 Data Backup

SQLite WAL sidecars (`doctrace.db`, `.db-shm`, `.db-wal`) and `backend/data/files/` form **one consistency unit**.

```powershell
# Stop backend before backup
# Then copy entire backend/data/ directory
```

See [`docs/deploy.md`](docs/deploy.md) for safe backup, restore, and rollback procedures.

---

## 📚 Documentation

| Document | Contents |
|----------|----------|
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | Architecture decisions & rationale |
| [`docs/RECORDLINE.md`](docs/RECORDLINE.md) | Full technical documentation |
| [`docs/deploy.md`](docs/deploy.md) | Deployment, backup & restore |
| [`docs/security-review.md`](docs/security-review.md) | Security review findings |
| [`docs/privacy-notes.md`](docs/privacy-notes.md) | Privacy obligations |
| [`evaluation_report.md`](evaluation_report.md) | Metric definitions & results |

---

<div align="center">

---

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=16&pause=1000&color=7B2FFF&center=true&vCenter=true&width=600&lines=Built+with+%E2%9D%A4%EF%B8%8F+for+document+intelligence;Local+%E2%80%A2+Private+%E2%80%A2+Evidence-first;No+cloud.+No+tracking.+Just+answers." alt="Footer typing"/>

<br/>

**⭐ Star this repo if RECORDLINE helps you make sense of your documents!**

<br/>

![GitHub stars](https://img.shields.io/github/stars/Angel-ai1612/RecordLine?style=for-the-badge&logo=github&labelColor=0d1117&color=7b2fff)
![GitHub forks](https://img.shields.io/github/forks/Angel-ai1612/RecordLine?style=for-the-badge&logo=github&labelColor=0d1117&color=00d4ff)
![GitHub issues](https://img.shields.io/github/issues/Angel-ai1612/RecordLine?style=for-the-badge&logo=github&labelColor=0d1117&color=ff2f86)

<br/>

*RECORDLINE is connected to [Lovable](https://lovable.dev). Never force-push or rebase published commits.*

</div>
