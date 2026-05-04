---
month: <% tp.file.title %>
year: <% tp.file.title.substring(0, 4) %>
type: monthly
tags: [monthly-note]
monthly-goal: ""
---
# Month <% tp.file.title %>

---

## 🎯 Monthly Goals
1. 
2. 
3. 

---

## 📈 Weekly Breakdown

_Coming in Sprint 4_

---

## 🏆 Wins This Month

## 🚧 Challenges

## 💡 Key Learnings

## 📋 Next Month Goals

---

## 📦 Close This Month

> Run this when the month is complete. Moves all weekly notes from `Logbook/Weekly/` → `Logbook/Archive/Weekly/YYYY/`.

```meta-bind-button
label: "📦 Close Month & Archive Weekly Notes"
style: destructive
actions:
  - type: js
    file: "Templates/Scripts/migrate-month.js"
```
