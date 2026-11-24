# Project Log

## 2026-11-24 - Graph relationship question routing

- Reported behavior: asking "which file is closely related in graph" returned "No extracted passage" because Ask searched passage text instead of the persisted Graph relationship rows.
- Fix: a deterministic Graph intent now selects the active workspace's highest-scoring non-rejected relationship using stable score/id ordering and returns both filenames, the relationship score, and server-owned RelationshipEvidence citations. It never calls Gemini.
- Hardening: budget/deadline intent keeps precedence; Graph relationship intent precedes generic section help; both relationship files must contribute resolvable workspace-scoped evidence; rejected and cross-workspace rows fail closed; citation-shaped filename fragments are neutralized before rendering.
- Verification: focused Graph/Gemini/API-contract checks passed 15/15; the complete backend suite passed 42/42 with 10 existing warnings; security PASS and independent code-review APPROVE found no remaining issues. The exact live question returned `medsaathi_receipt.png` and `medsaathi_receipt_scan.pdf` with score `0.930`, two dereferenceable citations, and frontend HTTP 200.

## 2026-11-24 - Ask product-help routing correction

- Reported behavior: questions such as "what is the use of timeline section" were incorrectly treated as document-evidence searches, producing unrelated lexical citations and an ambiguity warning.
- Root cause: the Ask endpoint had only field-intent and document-retrieval branches; it did not distinguish application help from questions about uploaded evidence. Gemini correctly rejected the irrelevant evidence response, so the endpoint returned its lexical fallback.
- Fix: explicit section/page/tab help questions now use a local product-help route before retrieval or Gemini. Timeline, Graph, Conflicts, Documents, Ask, and Audit have concise explanations; evidence-oriented questions continue through the existing deterministic/Gemini pipeline.
- Verification: the focused Gemini/API-contract slice passed 12/12, frontend lint passed, and the exact reported question returned the Timeline explanation with zero citations and no ambiguity note. Backend and frontend were restarted and verified on `127.0.0.1:8000` and `127.0.0.1:8080`.

## 2026-11-24 - Gemini-assisted Ask integration kickoff

- Request: Configure the supplied Gemini free-tier credential so the existing workspace Ask flow can answer evidence-grounded questions, then test the result.
- Classification: backend feature and external-service integration; size M. Risk flags: API credential handling, external transmission of potentially sensitive document excerpts, untrusted document prompt injection, quota exhaustion, and evidence integrity.
- Constraints: preserve the current frontend/API contract; keep deterministic budget/deadline answers first; send only the question and a small retrieved passage set; require citations that resolve to local passages; do not log or commit the key; fall back to the existing local answer on any provider/configuration/validation failure.
- Proposed test limits: stable free-tier `gemini-3.5-flash-lite`, no Google Search or other Gemini tools, one request per eligible question, no automatic retries, short timeout/output cap, and at most five Gemini calls per backend process.
- Team: security-first review and architecture handoff, backend implementation, then independent QA, security, and code-review gates.

## 2026-11-24 - Gemini-assisted Ask implementation and local verification

- Delivered: a server-only `gemini-3.5-flash-lite` adapter for generic Ask questions after workspace-scoped lexical retrieval. Deterministic budget/deadline answers remain first and local. The public `AnswerOut` contract, frontend hooks boundary, routes, and evidence drawer behavior are unchanged.
- Grounding and failure behavior: at most three bounded passages are labeled as untrusted evidence; Gemini returns structured JSON; the server range-checks, deduplicates, maps, and renumbers citations against its own passage rows. Missing configuration, no evidence, busy/call-limit state, timeout, provider/quota/safety/malformed output, or invalid citations all return the existing lexical answer with HTTP 200.
- Cost/security controls: the fixed HTTPS Google host and stable free-tier model are hard-coded; the key is sent only in `x-goog-api-key`; redirects, ambient proxy credentials, tools, Search grounding, and automatic retries are disabled. Each process permits one in-flight request and at most five attempts including failures. Routine logs contain category names only.
- Secret boundary: the user-supplied key is stored only in ignored, untracked, unstaged `backend/.env.local`; the checked-in example contains a placeholder. Tests force Gemini off before importing the app. Because the key was pasted into chat, rotation is still recommended after this test session.
- UI/docs: Ask now discloses that enabling Gemini sends the question and up to three relevant passages to Google, while citations remain local and the deterministic fallback remains available. Architecture, deployment, privacy, security, and operator docs describe free-tier improvement use and the fact that the five-attempt fuse is not a Google quota/billing guarantee.
- Verification: the final focused Gemini plus fixed-contract slice passed 11/11; the complete backend suite passed 38/38 with 10 existing warnings; frontend lint passed; Vitest passed 18/18; production build passed with existing Vite/Nitro advisory warnings; `git diff --check` passed apart from line-ending notices. Security PASS found no Critical, High, or open Medium issue, and the independent reviewer approved after exact supporting-quote validation and deterministic-intent gating were added.
- Live local proof: `/health` returned `ok` on `127.0.0.1:8000` and the frontend returned HTTP 200 on `127.0.0.1:8080`; both remain available. A real Gemini Ask was deliberately not sent because retrieved document passages would leave the machine. The user will perform the first provider-backed Ask directly in the disclosed UI.

## 2026-11-24 - Anime.js UI continuation and full live verification

- Request: Continue the Anime.js UI work, run the backend and frontend, and verify that everything is working.
- Runtime recovery: the first combined launch encountered a stale `.venv` interpreter reference, then the available project virtual environment was confirmed healthy on Python 3.12.10 with `pip check` clean. The sandbox blocked PowerShell job streaming and local sockets, so the combined launcher and live probes were run with the required local permissions rather than changing application behavior.
- Live proof: `npm run dev:all` started Uvicorn on `127.0.0.1:8000` and Vite on `127.0.0.1:8080`. `/health` returned `ok` with TF-IDF and RapidOCR, and `/workspaces` returned HTTP 200 with the expected page content. Both services were left running for the user.
- Current gates: frontend lint passed; Vitest passed 18/18; the full client, SSR and Nitro production build passed; backend pytest passed 31/31 with 10 existing dependency/schema warnings; offline npm audit reported zero vulnerabilities; `pip check` reported no broken requirements.
- Team/gates: prior Anime.js architecture, UI design, frontend, QA, security and independent code-review handoffs are complete. Review findings around progress continuity, graph redraw/keyboard behavior, drawer reduced-motion closure/focus trapping, edge opacity, counter clamping and lockfile consistency were fixed and re-reviewed with no open High or Medium findings.
- Remaining low items: existing `vite-tsconfig-paths` migration and Nitro `inlineDynamicImports` build warnings, plus a recommended manual reduced-motion visual check in a normal browser. The backend tests require extraction subprocess permissions in this environment; the elevated run completed in 48.90 seconds.

## 2026-11-19 - Final continuation and live verification

- Request: Continue the startup/lint repair and finish the remaining verification.
- Reviewer follow-up: independently re-reviewed the Python launcher fallback after the delegated reviewer reached its usage limit. The runner keeps `.venv` first, probes launcher-managed Python 3.11 then 3.12, preserves native exit codes, cleans up child jobs, and binds both services only to `127.0.0.1`.
- Current gates: repository lint passed with zero findings; frontend tests passed 17/17; backend tests passed 31/31 with 10 existing dependency/schema warnings; production build passed; offline npm audit found zero vulnerabilities; `pip check` found no broken requirements; PowerShell AST and `git diff --check` passed.
- Live proof: `npm run dev:all` reached Vite on `127.0.0.1:8080` and Uvicorn on `127.0.0.1:8000`; `/health` returned `ok` with TF-IDF/RapidOCR; `/workspaces` returned HTTP 200 and visibly loaded the three existing workspaces. The combined runner was left active for the user.

## 2026-11-18 - Startup and lint error repair

- Request: Fix the continuing errors after the initial run/test pass.
- Classification: bug fix; frontend, local runtime, QA, and security; size M. Risk flags remained local document uploads and persisted document content.
- Root causes: the combined runner rejected the available tested Python 3.12.14 environment; PowerShell jobs could treat ordinary native stderr as fatal remote errors; Vite was not explicitly bound to loopback; repository lint included generated/local artifacts and 110 source formatting errors plus seven Fast Refresh helper-export warnings.
- Fixes: `scripts/dev_all.ps1` now supports Python 3.11-3.12, probes launcher-managed 3.11/3.12 interpreters, routes native child output without losing exit codes, and binds both services to `127.0.0.1`. ESLint ignores only local/generated artifacts, retains the Fast Refresh rule with seven explicit helper exemptions, and the affected `src/**` files were formatted without behavior changes. Current startup docs now match the verified compatibility and loopback commands.
- Verification: lint passed with zero findings; frontend tests passed 17/17; backend tests passed 31/31; production build passed; live `/health` returned `ok` with TF-IDF/RapidOCR; `/workspaces` returned HTTP 200 and was visually confirmed in the browser. Security PASS and independent code-review APPROVE found no Critical/High issue. The repaired combined runner remains active for the user on ports 8000 and 8080.
- Remaining low items: existing dependency/schema deprecation warnings, the 549.88 kB client chunk, the obsolete `vite-tsconfig-paths` recommendation, and a Python 3.11 release/CI lane to complement the verified Python 3.12.14 run.

## 2026-11-18 - Current run and test verification

- Request: Run the project and test it without changing application behavior.
- Classification: audit/test; frontend, backend, security, and local runtime; size M. Risk flags: document uploads, parser/OCR processing, and locally persisted document content.
- Team: orchestrator, QA lead, security lead, and devops/runtime lead. Existing uncommitted project artifacts were preserved.
- Runtime repair: the ignored `.venv/pyvenv.cfg` pointed to a removed Codex runtime package. Its interpreter path was updated to the installed bundled Python 3.12.14 runtime; `pip check` then reported no broken requirements. This does not satisfy the documented Python 3.11 release check.
- Verification: backend suite passed 31/31 twice; frontend Vitest passed 17/17 twice; production client/SSR/Nitro build passed; an independent API-contract slice passed 4/4. Offline npm audit reported zero vulnerabilities, and the local-scope security gate found no Critical/High blocker.
- Open findings: repository lint fails with 511 findings (117 under `src/`); the main client chunk remains 549.88 kB; backend tests emit 10 dependency/schema warnings. The frontend reached ready on explicit `127.0.0.1`, and direct backend health returned `ok`/`tfidf`/`rapidocr`, but this environment blocked real loopback HTTP/browser probes, so the integrated live smoke is unverified. All started processes were stopped.

## 2026-11-17 - Figure capture set

- Request: Capture and store a numbered set of Figure 6.1-6.9 backend/validation and Figure 7.1-7.9 application screenshots.
- Classification: docs; frontend, backend, QA, and local-upload security; size M. Scope was limited to the loopback app and fictional bundled test fixtures.
- Delivered: 18 PNG files under `docs/Images/`, named by the requested figure number, plus `docs/Images/README.md` as the figure index. The invalid-file image shows the UI rejection of the bundled `unsupported.txt` fixture; the evidence views use the generated demo workspace.
- Verification: current backend suite passed 31/31; current frontend suite passed 17/17; each PNG was readable at 703x654 (health and workspace management were 717x667). Security gate found no Critical/High capture blocker within local scope.

## 2026-11-16 - RECORDLINE documentation refresh

- Request: Produce comprehensive project documentation under the product name RECORDLINE, including objectives, architecture, languages/frameworks, algorithms, methodology, and UML/use-case/other diagrams; replace reader-facing DocTrace naming in documentation while preserving technical `DOCTRACE_*` configuration identifiers.
- Classification: docs; architecture, frontend, backend, data, security/privacy; size M. Risk flags: local uploaded document content, persistence, OCR/parser processing.
- Team: orchestrator, read-only architect and security reviewers, then docs writer. No application code changes are authorized.
- Delivered: added `docs/RECORDLINE.md` as the master technical reference with objectives, stack, architecture, data/API model, algorithms, methodology, local-only operations, limitations, traceability, and nine Mermaid UML/use-case/context/flow diagrams. Updated reader-facing documentation titles and product prose to RECORDLINE while preserving `DOCTRACE_*`, `doctrace.db`, and other source-level compatibility identifiers.
- Verification: `npm run build` passed. Existing non-blocking client-chunk warning above 500 kB remains; no application behavior was changed.

## 2026-11-14 - DocTrace real backend kickoff

- Request: Build an offline-first FastAPI/SQLAlchemy/SQLite backend matching the existing React API contract, generate a deterministic synthetic acceptance corpus, connect the frontend, and evaluate three retrieval/relationship methods.
- Classification: build; frontend, backend, data, security, infra, docs; size XL.
- Risk flags: untrusted file uploads, potentially sensitive document contents, OCR/native parsers, local persistence, background processing, audit records.
- Assumptions: local single-user system bound to `127.0.0.1`; no authentication or public deployment; no runtime network/LLM calls; `.eml` unsupported unless added without changing the frontend contract; optional heavy NLP/OCR components degrade gracefully.
- Constraints: frontend API names/shapes remain fixed; all conclusions retain source-passage evidence; deterministic code decides dates, amounts, and conflicts; held-out data is never used for tuning.
- Team: orchestrator plus architect, test-writer/data-fixture builder, early security lead; backend, QA, reviewers, devops, blind-spot, and docs roles follow in later waves.
- Environment note: the provided directory is not a Git worktree (`git status` reports no repository), so no commits or history operations are possible here.

## 2026-11-15 - Final integrated verification

- Team roles completed: architecture, deterministic data/ground truth, backend, frontend integration, evaluation, QA, security, blind-spot/code review, accessibility/performance, devops/privacy, debugging, and documentation.
- Corpus: 22 scenario documents (14 development, 8 held-out), 14 true relationships, 5 must-not-link traps, 24 expected facts, 2 expected conflicts, 4 expected non-conflicts, 16 expected timeline events, and robustness fixtures. Two generator runs produced the same `EDE3F2CE...9D3D` manifest hash and verified rupee extraction.
- Backend verification: strict generated-corpus acceptance passed; the complete 31-test suite passed twice (15.33 s and 15.18 s); focused security/regression checks passed 17/17; `pip check` was clean.
- Frontend verification: 17/17 Vitest assertions passed and the production build passed. The known 549.88 kB shared-client chunk warning remains a Medium performance follow-up.
- Evaluation: keyword/entity, semantic TF-IDF, and hybrid were run separately on development and held-out splits. Hybrid reached 100% on annotated synthetic relationship, conflict, evidence, fact, timeline, and available OCR targets. Relationship precision is labelled precision over annotated positives and explicit negatives; unlabelled predicted pairs remain unknown. These are small synthetic regression results, not general accuracy claims.
- Live proof: the corrected backpressure-aware demo loader made all 14 documents ready in workspace `ws-b23eb5be9ed8496b868d4f02b8f6d929`; the smoke script passed and dereferenced answer, relationship, and timeline evidence. Browser verification covered Documents, Graph, evidence, Conflicts, review persistence, Timeline, Ask citations/ambiguity, and Audit.
- Final gates: security PASS with Medium residuals; blind-spot/code review APPROVE with Medium follow-ups; accessibility/performance PASS with Medium follow-ups; QA PASS with no Critical/High blockers.
- Remaining release checks: run on the supported Python 3.11 interpreter with a hash-locked/audited dependency set; add OS-level parser resource limits before untrusted use at scale; keep the service loopback-only until authentication/authorization/TLS exist; productize deletion/export/retention; reduce the large frontend chunk; expand exhaustive pair annotations for true relationship precision.
