---
week: <% tp.file.title %>
month: [[<% tp.date.now("YYYY-MM", 0, tp.file.title + "-01", "YYYY-[W]WW") %>]]
year: <% tp.file.title.substring(0, 4) %>
type: weekly
tags: [weekly-note]
weekly-goal: ""
---
# Week <% tp.file.title %>

> **Dates:** <% tp.date.now("YYYY-MM-DD", 0, tp.file.title + "-1", "YYYY-[W]WW-E") %> → <% tp.date.now("YYYY-MM-DD", 6, tp.file.title + "-1", "YYYY-[W]WW-E") %>

---

## 🎯 Weekly Goals
1. 
2. 
3. 

---

## 📈 Daily Rollup

_Coming in Sprint 3_

---

## 🏆 Wins This Week

## 🚧 Challenges & Blockers

## 💡 Insights & Patterns

## 📋 Next Week Planning

---

## 📦 Close This Week

> Run this when the week is complete. Moves all 7 daily notes from `Logbook/Daily/` → `Logbook/Archive/Daily/YYYY/MM/`.

```meta-bind-button
label: "📦 Close Week & Archive Daily Notes"
style: destructive
actions:
  - type: js
    file: "Templates/Scripts/migrate-week.js"
```
