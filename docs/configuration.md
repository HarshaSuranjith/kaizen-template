# ⚙️ Configuration Guide — Obsidian Kaizen System

> Last updated: 2026-05-04  
> Update this file whenever a sprint changes folder paths, plugin settings, or frontmatter fields.

---

## 📦 Required Plugins

| Plugin | Purpose | Min Version |
|--------|---------|-------------|
| **Templater** | Template generation, date logic, script execution | 2.x |
| **Meta Bind** | Interactive inputs (toggles, sliders, selects, buttons) | 1.x |
| **Dataview** | Queries, aggregation, DataviewJS blocks | 0.5.x |
| **Periodic Notes** | Daily/weekly/monthly note creation | 1.x |
| **Tracker** _(optional)_ | Habit tag-based line charts | any |
| **Day Planner** _(optional)_ | Timeline view for tasks | any |

---

## 🗂️ Vault Folder Structure

```
Kaizen/
├── Logbook/
│   ├── Daily/          ← active daily notes (current week, flat)
│   ├── Weekly/         ← active weekly notes (current month, flat)
│   ├── Monthly/        ← active monthly notes (current year, flat)
│   ├── Yearly/         ← yearly notes (flat, never archived)
│   └── Archive/
│       ├── Daily/YYYY/MM/    ← archived daily notes
│       ├── Weekly/YYYY/      ← archived weekly notes
│       ├── Monthly/YYYY/     ← archived monthly notes
│       └── Yearly/           ← archived yearly notes
│
├── Templates/
│   ├── Daily.md
│   ├── Weekly.md
│   ├── Monthly.md
│   ├── Dashboard.md
│   └── Scripts/
│       ├── add-task.js
│       ├── migrate-week.js
│       ├── migrate-month.js
│       └── migrate-year.js
│
├── Dashboards/
└── docs/
    ├── configuration.md   ← this file
    ├── sprint-plan.md
    └── improvements.md
```

---

## 🔌 Plugin Configuration

### Templater

| Setting | Value |
|---------|-------|
| Template folder | `Templates` |
| Trigger Templater on new file creation | ✅ ON |
| Enable Templater in new file creation | ✅ ON |
| User scripts folder | `Templates/Scripts` |

### Periodic Notes

| Note type | Folder | Template | Filename format |
|-----------|--------|----------|----------------|
| Daily | `Logbook/Daily` | `Templates/Daily.md` | `YYYY-MM-DD` |
| Weekly | `Logbook/Weekly` | `Templates/Weekly.md` | `YYYY-[W]WW` |
| Monthly | `Logbook/Monthly` | `Templates/Monthly.md` | `YYYY-MM` |

### Dataview

| Setting | Value |
|---------|-------|
| Enable DataviewJS | ✅ ON |
| Enable inline queries | ✅ ON |
| Inline query prefix | `=` |

### Meta Bind

| Setting | Value |
|---------|-------|
| Enable JS buttons | ✅ ON |

### Obsidian Core — Files & Links

| Setting | Value |
|---------|-------|
| Automatically update internal links | ✅ ON |
| Default location for new notes | `Logbook/Daily` |

---

## 📄 Template: Daily.md

**Location:** `Templates/Daily.md`  
**Created in:** `Logbook/Daily/`  
**Filename format:** `YYYY-MM-DD`

### Frontmatter Fields

#### Date / Navigation
| Field | Type | Example |
|-------|------|---------|
| `date` | string | `2026-05-04` |
| `day` | string | `Monday` |
| `week` | wikilink | `[[2026-W19]]` |
| `month` | wikilink | `[[2026-05]]` |
| `type` | string | `daily` |
| `tags` | list | `[daily-note]` |

#### Morning Metrics
| Field | Type | Range |
|-------|------|-------|
| `morning-energy` | number | 1–10 |
| `morning-focus` | number | 1–10 |
| `sleep-quality` | number | 1–10 |
| `mood` | number | 1–5 |

#### Evening Metrics
| Field | Type | Range |
|-------|------|-------|
| `evening-energy` | number | 1–10 |
| `evening-focus` | number | 1–10 |
| `evening-mood` | number | 1–5 |

#### Morning Habits (7)
| Field | Type |
|-------|------|
| `habit-meditation` | boolean |
| `habit-exercise` | boolean |
| `habit-nutrition` | boolean |
| `habit-medication` | boolean |
| `habit-reading` | boolean |
| `habit-hydration` | boolean |
| `habit-planning` | boolean |

#### ADHD Tracking
| Field | Type | Range |
|-------|------|-------|
| `medication-taken` | boolean | — |
| `mood-stability` | number | 1–10 |
| `sensory-overwhelm` | number | 1–10 |

#### Pomodoro Blocks (b1–b4)
Each block has identical structure:

| Field | Type | Notes |
|-------|------|-------|
| `b1.p1` … `b1.p8` | boolean | Pomodoro completion |
| `b1.r1`, `b1.r2` | boolean | Rest break taken |
| `b1.utilization` | number | 0=—, 1=Self Imp, 2=Language, 3=Work, 4=Unutilized |
| `b1.status` | number | 0=—, 1=Very Low, 2=Low, 3=Moderate, 4=Success, 5=Legendary |

Same fields repeat for `b2`, `b3`, `b4`.

### Dataview Paths Used
```
FROM "Logbook/Daily" OR "Logbook/Archive/Daily"
```

### Tracker Plugin Path
```yaml
folder: Logbook/Daily
```

---

## 📄 Template: Weekly.md

**Location:** `Templates/Weekly.md`  
**Created in:** `Logbook/Weekly/`  
**Filename format:** `YYYY-[W]WW` (e.g. `2026-W19`)

### Frontmatter Fields
| Field | Type | Example |
|-------|------|---------|
| `week` | string | `2026-W19` |
| `month` | wikilink | `[[2026-05]]` |
| `year` | string | `2026` |
| `type` | string | `weekly` |
| `tags` | list | `[weekly-note]` |
| `weekly-goal` | string | `""` |

### Migration Button
The **📦 Close Week** button runs `Templates/Scripts/migrate-week.js` via Meta Bind JS action.  
It moves all matching `Logbook/Daily/YYYY-MM-DD.md` files into `Logbook/Archive/Daily/YYYY/MM/`.

---

## 📄 Template: Monthly.md

**Location:** `Templates/Monthly.md`  
**Created in:** `Logbook/Monthly/`  
**Filename format:** `YYYY-MM` (e.g. `2026-05`)

### Frontmatter Fields
| Field | Type | Example |
|-------|------|---------|
| `month` | string | `2026-05` |
| `year` | string | `2026` |
| `type` | string | `monthly` |
| `tags` | list | `[monthly-note]` |
| `monthly-goal` | string | `""` |

### Migration Button
The **📦 Close Month** button runs `Templates/Scripts/migrate-month.js` via Meta Bind JS action.  
It moves all matching `Logbook/Weekly/YYYY-Www.md` files into `Logbook/Archive/Weekly/YYYY/`.

---

## 🔧 Migration Scripts

All scripts use the Meta Bind JS action format: `async function run(engine)`.  
They are invoked by `type: js` buttons in Weekly/Monthly templates.

| Script | Trigger | Source | Destination |
|--------|---------|--------|-------------|
| `migrate-week.js` | Close Week button in Weekly note | `Logbook/Daily/YYYY-MM-DD.md` | `Logbook/Archive/Daily/YYYY/MM/` |
| `migrate-month.js` | Close Month button in Monthly note | `Logbook/Weekly/YYYY-Www.md` | `Logbook/Archive/Weekly/YYYY/` |
| `migrate-year.js` | Close Year button in Yearly note | `Logbook/Monthly/YYYY-MM.md` | `Logbook/Archive/Monthly/YYYY/` |
| `add-task.js` | Templater user script | — | Generates task line in Daily note |

### Weekly script: date matching logic
- Reads ISO week from the active file title (e.g. `2026-W19`)
- Calculates Mon–Sun dates using Jan 4 anchor method (ISO 8601 compliant)
- Skips dates that don't have a corresponding file (no error)
- Creates `YYYY/MM` subfolder if it doesn't exist

---

## 🔄 Changelog

| Date | Sprint | Change |
|------|--------|--------|
| 2026-05-04 | S0 | Created `Logbook/` + `Logbook/Archive/` folder hierarchy |
| 2026-05-04 | S0 | Migrated root `Daily/` notes → `Logbook/Archive/Daily/YYYY/MM/` |
| 2026-05-04 | S0 | Removed root `Daily/`, `Weekly/`, `Monthly/` folders |
| 2026-05-04 | S0 | Created `migrate-week.js`, `migrate-month.js`, `migrate-year.js` |
| 2026-05-04 | S0 | Updated Periodic Notes target folders to `Logbook/*` |
| 2026-05-04 | S1 | Added `b1`–`b4` frontmatter blocks to `Daily.md` |
| 2026-05-04 | S1 | Added pomodoro execution section with Metabind toggles |
| 2026-05-04 | S1 | Added DataviewJS execution results dashboard |
| 2026-05-04 | S1 | Fixed navigation buttons to inline `BUTTON[id]` style |
| 2026-05-04 | S1 | Fixed Dataview/Tracker folder paths → `Logbook/Daily` |
