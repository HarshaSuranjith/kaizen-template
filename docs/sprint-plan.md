# 🗂️ Sprint Plan — Obsidian Kaizen System

> Last updated: 2026-05-04  
> Sources: `claude.md` (template structure) + `improvements.md` (ADHD optimizations)

---

## Vault Structure (Target)

```
Kaizen/
├── Logbook/                          ← single source of truth for all notes
│   ├── Daily/                        ← active daily notes (current week, flat)
│   │   └── 2026-05-04.md
│   ├── Weekly/                       ← active weekly notes (current month, flat)
│   │   └── 2026-W19.md
│   ├── Monthly/                      ← active monthly notes (current year, flat)
│   │   └── 2026-05.md
│   ├── Yearly/
│   │   └── 2026.md
│   └── Archive/                      ← all archived notes live here
│       ├── Daily/YYYY/MM/
│       │   └── 2026/04/2026-04-28.md
│       ├── Weekly/YYYY/
│       │   └── 2026/2026-W18.md
│       ├── Monthly/YYYY/
│       │   └── 2026/2026-04.md
│       └── Yearly/
│           └── 2025.md
│
├── Templates/                        ← permanent, never archived
│   ├── Daily.md
│   ├── Weekly.md
│   ├── Monthly.md
│   └── Dashboard.md
│
├── Dashboards/
└── docs/
```

**How notes are created:**  
Periodic Notes plugin points directly to `Logbook/Daily/`, `Logbook/Weekly/`, `Logbook/Monthly/` — notes start flat (active).

**Migration triggers:**
- Weekly close → moves `Logbook/Daily/YYYY-MM-DD.md` × 7 → `Logbook/Archive/Daily/YYYY/MM/`
- Monthly close → moves `Logbook/Weekly/YYYY-Www.md` × ~4 → `Logbook/Archive/Weekly/YYYY/`
- Yearly close → moves `Logbook/Monthly/YYYY-MM.md` × 12 → `Logbook/Archive/Monthly/YYYY/`

**Dataview queries:**
- Active only: `FROM "Logbook/Daily"`
- Full history: `FROM "Logbook/Daily" OR "Logbook/Archive/Daily"`

---

## Dependency Chain

```
Pre-Sprint (Baseline metrics)
    └─► Sprint 0 (Vault reorganization — Logbook structure + migration scripts)
            └─► Sprint 1 (Daily gaps — pomodoro + buttons)
                    └─► Sprint 2 (Daily polish — habits + summary)
                            ├─► Sprint 3 (Weekly — needs daily YAML from S1+S2)
                            │       └─► Sprint 4 (Monthly — needs weekly from S3)
                            │               └─► Sprint 5 (Dashboard — needs all sources)
                            └─► Sprint 6 (ADHD: Gamification + Energy)
                                    └─► Sprint 7 (ADHD: Focus + Accountability)
```

---

## 🔬 Pre-Sprint — Baseline Measurement
**Goal:** Capture current performance before any changes (required for success metrics)  
**File:** Manual tracking in any daily note

- [ ] **0.1** Record average daily pomodoros completed (track 3–5 days): __ / 32
- [ ] **0.2** Record habit completion rate: __%
- [ ] **0.3** Record task completion rate: __%
- [ ] **0.4** Record context switches per block (estimate): __
- [ ] **0.5** Record time estimation accuracy (estimate vs actual): __%

---

## 🏃 Sprint 0 — Vault Reorganization
**Goal:** Establish Logbook as the single note store and build migration scripts  
**Critical:** All Dataview paths in future sprints depend on this structure

### Folder Setup
- [x] **S0.1** Create `Logbook/Daily/`, `Logbook/Weekly/`, `Logbook/Monthly/`, `Logbook/Yearly/` folders
- [x] **S0.2** Create `Logbook/Archive/Daily/`, `Logbook/Archive/Weekly/`, `Logbook/Archive/Monthly/`, `Logbook/Archive/Yearly/` folders
- [ ] **S0.3** Enable "Automatically update internal links" (Obsidian Settings → Files) ⚠️ _manual — do in Obsidian UI_
- [ ] **S0.4** Update Periodic Notes plugin: set Daily folder → `Logbook/Daily/`, Weekly → `Logbook/Weekly/`, Monthly → `Logbook/Monthly/` ⚠️ _manual — do in Obsidian UI_
- [x] **S0.5** Migrate existing `Daily/*.md` → `Logbook/Archive/Daily/YYYY/MM/` (one-time manual migration of old notes)
- [x] **S0.6** Delete (or empty) the now-obsolete root-level `Daily/`, `Weekly/`, `Monthly/` folders

### Migration Scripts (Meta Bind JS — `Templates/Scripts/`)
- [x] **S0.7** Write weekly migration script — moves `Logbook/Daily/YYYY-MM-DD.md` × 7 → `Logbook/Archive/Daily/YYYY/MM/`
- [x] **S0.8** Write monthly migration script — moves `Logbook/Weekly/YYYY-Www.md` → `Logbook/Archive/Weekly/YYYY/`
- [x] **S0.9** Write yearly migration script — moves `Logbook/Monthly/YYYY-MM.md` → `Logbook/Archive/Monthly/YYYY/`
- [x] **S0.10** Add "📦 Close Week" Metabind button to Weekly template (triggers weekly script)
- [x] **S0.11** Add "📦 Close Month" Metabind button to Monthly template (triggers monthly script)

### Verification
- [ ] **S0.12** Confirm active Dataview queries use `FROM "Logbook/Daily"`, history queries use `FROM "Logbook/Daily" OR "Logbook/Archive/Daily"`
- [ ] **S0.13** Test full cycle: create test note in `Logbook/Daily/` → press Close Week button → verify file moved to `Logbook/Archive/Daily/YYYY/MM/` + all links still resolve

---

## 🏃 Sprint 1 — Daily Template: Foundation Gaps
**Goal:** Fill what's missing in the daily template before building on top of it  
**File:** `Templates/Daily.md`

- [x] **1.1** Add b1-b4 frontmatter fields (p1-p8, r1-r2, utilization, status per block) — currently not in YAML
- [x] **1.2** Add pomodoro execution section with Metabind toggles (4 blocks × 8 pomodoros each)
- [x] **1.3** Add DataviewJS pomodoro visual dashboard (🟩⬜ progress bars + totals)
- [x] **1.4** Fix navigation button styling (inline `BUTTON[id]` with `hidden: true`)

---

## 🏃 Sprint 2 — Daily Template: Polish & Automation
**Goal:** Make the daily template fully self-reporting — no manual math  
**File:** `Templates/Daily.md`

- [x] **2.1** Add evening habit frontmatter fields (bind existing checkboxes to YAML for queryability)
- [x] **2.2** Add DataviewJS habit visual progress bar (morning 7 habits + evening 5 habits)
- [x] **2.3** Automate Daily Progress Summary section (replace manual text fields with DataviewJS)
- [x] **2.4** Add end-of-day visual grid dashboard (ADHD-friendly at-a-glance summary)

---

## 🏃 Sprint 3 — Weekly Template
**Goal:** Build full weekly review that aggregates all 7 daily notes automatically  
**File:** `Templates/Weekly.md`

- [ ] **3.1** Frontmatter + Templater date logic (week, month, start/end dates)
- [ ] **3.2** Daily rollup table (DataviewJS — all 7 days with key metrics per row)
- [ ] **3.3** Total pomodoros + block utilization breakdown across the week
- [ ] **3.4** Average metrics (energy, focus, mood, sleep) + identify best/worst day
- [ ] **3.5** Habit consistency % per habit across the week (streak foundation)
- [ ] **3.6** Goals, wins, challenges, and next-week planning sections

---

## 🏃 Sprint 4 — Monthly Template
**Goal:** Roll up weekly data and expose long-term trends  
**File:** `Templates/Monthly.md`

- [ ] **4.1** Frontmatter + Templater date logic (month, year, week range)
- [ ] **4.2** Weekly rollup table (DataviewJS — all weeks in the month)
- [ ] **4.3** Month-total pomodoros + utilization breakdown by category
- [ ] **4.4** Week-over-week trend analysis (improving/declining per metric)
- [ ] **4.5** Habit streak tracking (longest streak per habit this month)
- [ ] **4.6** Goals review, key learnings, and next-month planning sections

---

## 🏃 Sprint 5 — Dashboard Template
**Goal:** Vault-level at-a-glance view for current week and rolling stats  
**File:** `Templates/Dashboard.md`

- [ ] **5.1** Current week snapshot (today's stats inline)
- [ ] **5.2** Rolling 30-day habit heatmap (DataviewJS grid)
- [ ] **5.3** Pomodoro trend (last 4 weeks, week-by-week comparison)
- [ ] **5.4** Quick-jump navigation (today, this week, this month)

---

## 📊 Progress

| Sprint | Tasks | Done | Status |
|--------|-------|------|--------|
| Pre-Sprint — Baseline | 5 | 0 | 🔴 Not started |
| Sprint 0 — Vault Reorganization | 13 | 9 | 🟡 In progress (2 manual steps remain) |
| Sprint 1 — Daily Gaps | 4 | 4 | ✅ Complete |
| Sprint 2 — Daily Polish | 4 | 4 | ✅ Complete |
| Sprint 3 — Weekly | 6 | 0 | 🔴 Not started |
| Sprint 4 — Monthly | 6 | 0 | 🔴 Not started |
| Sprint 5 — Dashboard | 4 | 0 | 🔴 Not started |
| **Total** | **41** | **0** | |
