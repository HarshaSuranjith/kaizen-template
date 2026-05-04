# 🗂️ Sprint Plan — Obsidian Kaizen System

> Last updated: 2026-05-04

---

## Dependency Chain

```
Sprint 1 (Daily gaps)
    └─► Sprint 2 (Daily polish)
            └─► Sprint 3 (Weekly — needs daily YAML fields from S1+S2)
                    └─► Sprint 4 (Monthly — needs weekly template from S3)
                            └─► Sprint 5 (Dashboard — needs all data sources)
```

---

## 🏃 Sprint 1 — Daily Template: Foundation Gaps
**Goal:** Fill what's missing in the daily template before building on top of it  
**File:** `Templates/Daily.md`

- [ ] **1.1** Add b1-b4 frontmatter fields (p1-p8, r1-r2, utilization, status per block) — currently not in YAML
- [ ] **1.2** Add pomodoro execution section with Metabind toggles (4 blocks × 8 pomodoros each)
- [ ] **1.3** Add DataviewJS pomodoro visual dashboard (🟩⬜ progress bars + totals)
- [ ] **1.4** Fix navigation button styling (CSS snippet or Templater link alternative)

---

## 🏃 Sprint 2 — Daily Template: Polish & Automation
**Goal:** Make the daily template fully self-reporting — no manual math  
**File:** `Templates/Daily.md`

- [ ] **2.1** Add evening habit frontmatter fields (bind existing checkboxes to YAML for queryability)
- [ ] **2.2** Add DataviewJS habit visual progress bar (morning 7 habits + evening 5 habits)
- [ ] **2.3** Automate Daily Progress Summary section (replace manual text fields with DataviewJS)
- [ ] **2.4** Add end-of-day visual grid dashboard (ADHD-friendly at-a-glance summary)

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
| Sprint 1 — Daily Gaps | 4 | 0 | 🔴 Not started |
| Sprint 2 — Daily Polish | 4 | 0 | 🔴 Not started |
| Sprint 3 — Weekly | 6 | 0 | 🔴 Not started |
| Sprint 4 — Monthly | 6 | 0 | 🔴 Not started |
| Sprint 5 — Dashboard | 4 | 0 | 🔴 Not started |
| **Total** | **24** | **0** | |
