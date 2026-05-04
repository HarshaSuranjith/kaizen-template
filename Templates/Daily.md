---
date: <% tp.file.title %> 
day: <% tp.date.now("dddd", 0, tp.file.title, "YYYY-MM-DD") %> 
week: [[<% tp.date.now("YYYY-[W]WW", 0, tp.file.title, "YYYY-MM-DD") %>]]
month: [[<% tp.date.now("YYYY-MM", 0, tp.file.title, "YYYY-MM-DD") %>]] 
type: daily 
tags: [daily-note] 
morning-energy: 0 
morning-focus: 0 
evening-energy: 0 
evening-focus: 0 
sleep-quality: 0
mood: 3 
evening-mood: 3 
habit-meditation: false 
habit-exercise: false 
habit-nutrition: false 
habit-medication: false 
habit-reading: false 
habit-hydration: false 
habit-planning: false
medication-taken: false 
mood-stability: 0 
sensory-overwhelm: 0
---
# <% tp.date.now("dddd, MMMM DD, YYYY", 0, tp.file.title, "YYYY-MM-DD") %>

## 🧭 Navigation
```meta-bind-button
label: ⬅️ Previous
style: default
actions:
  - type: command
    command: "periodic-notes:open-previous-daily-note"
```
```meta-bind-button
label: 📅 Today
style: primary
actions:
  - type: command
    command: "periodic-notes:open-daily-note"
```
```meta-bind-button
label: ➡️ Next
style: default
actions:
  - type: command
    command: "periodic-notes:open-next-daily-note"
```

> [!quote] **You do not rise to the level of your goals. You fall to the level of your systems ⚠️ **.

---

## 🌅 Morning Routine (5:30 - 7:45)

```meta-bind-button
label: ✅ Complete Morning Routine
style: primary
actions:
  - type: command
    command: "editor:focus-bottom"
```

### Self-Care Checklist (5:30 - 7:30)

- [ ] 🧘 Meditation (15 min) #habit/meditation
- [ ] 🏃 Exercise (30 min) #habit/exercise
- [ ] 🥗 Healthy breakfast #habit/nutrition
- [ ] 💊 Medication #habit/medication
- [ ] 📖 Reading (30 min) #habit/reading
- [ ] 💧 Water (first glass) #habit/hydration
- [ ] 📈 Morning Planning #habit/planning

### Morning Metrics

**Energy :** `INPUT[slider(minValue(1), maxValue(10), addLabels):morning-energy]` | **Focus :** `INPUT[slider(minValue(1), maxValue(10), addLabels):morning-focus]` |  **Sleep :** `INPUT[slider(minValue(1), maxValue(10), addLabels):sleep-quality]`
**Mood:** `INPUT[inlineSelect(option(1, 😞), option(2, 😐), option(3, 🙂), option(4, 😊), option(5, 😄)):mood]` 

---

### Daily Planning (7:30 - 7:45)

_Review weekly sprint and plan today's execution_

**Weekly Sprint:** [[<% tp.date.now("YYYY-[W]WW", 0, tp.file.title, "YYYY-MM-DD") %>]]

**Today's Top 3 Priorities:** 1. 2. 3.

## **Adjustments from weekly plan:**

---

## 📋 Planned Tasks

> _Day Planner will create tasks here when you add them from the timeline_ _Format: Time | Description [W/H] ⏱️ [Est:h] [Actual:h] [Success:/10] Tags_

```meta-bind-button 
label: ⏱️ Open Timeline 
style: default 
actions: 
  - type: command 
    command: "obsidian-day-planner:show-day-planner-timeline"
```

- [ ] 8:00 - 10:00 | Task description [W] ⏱️ [Est:2h] [Actual: ] [Success:/10] #work #K5647
- [ ] 10:00 - 11:00 | Task description [W] ⏱️ [Est:1h] [Actual:] [Success:/10] #work #K5648
- [ ] 14:00 - 16:00 | Task description [H] ⏱️ [Est:2h] [Actual:] [Success:/10] #personal #K0207
- [ ]

---

## 📝 Notes

### Quick Capture

```meta-bind-button
label: 📝 New Quick Note
style: primary
actions:
  - type: templaterCreateNote
    templateFile: "Templates/QuickNote.md"
    folderPath: "Quick Notes"
```



### Today's Notes

### Context Switches & Interruptions

_Track unplanned work or distractions_

---

## 📊 Daily Progress Summary

### Time Summary

**Work Hours:** **Focus Sessions:** **Deep Work Blocks:**

### Task Completion

**Tasks Completed:** __ / __

- 💼 [W] Work: __ / __
- 🙋🏻 [H] Personal: __ / __

**Weighted Success Score:** _Calculate: (Σ(Success Rating × Task Importance)) / Total Tasks_

---

## 🌙 Evening Routine (22:00 - 00:00)

_Allocated: 2 hours | Reflection, preparation, and wind-down_

```meta-bind-button
label: 🌙 Start Evening Routine
style: primary
actions:
  - type: command
    command: "editor:focus-top"
```

### 🪞 Daily Reflection

#### 🎉 What went well today? (Celebrate wins!)

#### 🎯 What could be improved?

#### 🚧 What blockers did I face?

#### 🧠 What did I learn about my ADHD today?

_What helped focus? What scattered it? Any patterns?_

#### 📈 Energy & Focus Patterns

**Best focus time:** **Energy dips:** **Hyperfocus moments:**

## 🧠 ADHD Management Notes

**Medication taken:** `INPUT[toggle:medication-taken]` 
**Mood stability :** `INPUT[slider(minValue(1), maxValue(10), addLabels):mood-stability]` **Sensory overwhelm :** `INPUT[slider(minValue(1), maxValue(10), addLabels):sensory-overwhelm]`

#### What helped focus:

#### What scattered focus:

#### Strategies that worked:

#### Strategies to try tomorrow:

#### ⚡ Tomorrow's Key Adjustment

---

### Self-Care Checklist

- [ ] 🍽️ Dinner logged #habit/nutrition
- [ ] 📝 Tomorrow's preparation #habit/planning
- [ ] 🧘 Evening wind-down (meditation/reading) #habit/reading
- [ ] 💧 Water intake goal met (2L) #habit/hydration
- [ ] 😴 Sleep routine started #habit/sleep

### Evening Metrics

**Energy :** `INPUT[slider(minValue(1), maxValue(10), addLabels):evening-energy]` **Focus :** `INPUT[slider(minValue(1), maxValue(10), addLabels):evening-focus]` **Mood:** `INPUT[inlineSelect(option(1, 😞), option(2, 😐), option(3, 🙂), option(4, 😊), option(5, 😄)):evening-mood]`

---

## 📈 Habit Tracking Summary

### Daily Habit Completion

```tracker
searchType: tag
searchTarget: habit/meditation, habit/exercise, habit/reading, habit/nutrition, habit/hydration, habit/planning
folder: Daily
startDate: <% tp.date.now("YYYY-MM-01", 0, tp.file.title, "YYYY-MM-DD") %>
endDate: <% tp.date.now("YYYY-MM-DD", 0, tp.file.title, "YYYY-MM-DD") %>
line:
    title: "Habit Consistency This Month"
    yAxisLabel: "Count"
    lineColor: green
```

**Habits Completed Today:** `VIEW[{habit-meditation} + {habit-exercise} + {habit-nutrition} + {habit-medication} + {habit-reading} + {habit-hydration} + {habit-planning}]` / 7

---



---

## 📊 Daily Metrics Dashboard

```dataview
TABLE WITHOUT ID
    choice(completed, "✅", "⬜") as "Done",
    regexreplace(text, "^.*?\\|\\s*(.+?)\\s*\\[.\\].*$", "$1") as "Task",
    regexreplace(text, ".*\\[([WH])\\].*", "$1") as "Type",
    regexreplace(text, ".*\\[Est:(\\d+\\.?\\d*)h\\].*", "$1") as "Est(h)",
    regexreplace(text, ".*\\[Actual:(\\d*\\.?\\d*)h?\\].*", "$1") as "Act(h)",
    regexreplace(text, ".*\\[Success:(\\d+)/10\\].*", "$1") as "Score"
FROM "Daily/<% tp.file.title %>"
WHERE file.day = date("<% tp.file.title %>")
FLATTEN file.tasks as tasks
WHERE tasks.text AND contains(tasks.text, "⏱️")
```

---

> [!quote] Daily Mantra Small improvements compound. Progress over perfection.