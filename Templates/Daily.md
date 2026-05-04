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
habit-dinner: false
habit-tomorrow-prep: false
habit-wind-down: false
habit-hydration-evening: false
habit-sleep: false
medication-taken: false 
mood-stability: 0 
sensory-overwhelm: 0
b1:
  p1: false
  p2: false
  p3: false
  p4: false
  p5: false
  p6: false
  p7: false
  p8: false
  r1: false
  r2: false
  utilization: 0
  status: 0
b2:
  p1: false
  p2: false
  p3: false
  p4: false
  p5: false
  p6: false
  p7: false
  p8: false
  r1: false
  r2: false
  utilization: 0
  status: 0
b3:
  p1: false
  p2: false
  p3: false
  p4: false
  p5: false
  p6: false
  p7: false
  p8: false
  r1: false
  r2: false
  utilization: 0
  status: 0
b4:
  p1: false
  p2: false
  p3: false
  p4: false
  p5: false
  p6: false
  p7: false
  p8: false
  r1: false
  r2: false
  utilization: 0
  status: 0
---
# <% tp.date.now("dddd, MMMM DD, YYYY", 0, tp.file.title, "YYYY-MM-DD") %>

## 🧭 Navigation

`BUTTON[nav-prev]` `BUTTON[nav-today]` `BUTTON[nav-next]`

**Jump to:** [[#🌅 Morning Routine (5:30 - 7:45)|🌅 Morning]] · [[#📋 Planned Tasks|📋 Tasks]] · [[#⏱️ Task Execution|⏱️ Execution]] · [[#📝 Notes|📝 Notes]] · [[#📊 Daily Progress Summary|📊 Progress]] · [[#🌙 Evening Routine (22:00 - 00:00)|🌙 Evening]] · [[#📈 Habit Tracking Summary|📈 Habits]]

```meta-bind-button
id: nav-prev
label: ⬅️ Previous
hidden: true
style: default
actions:
  - type: command
    command: "periodic-notes:open-previous-daily-note"
```
```meta-bind-button
id: nav-today
label: 📅 Today
hidden: true
style: primary
actions:
  - type: command
    command: "periodic-notes:open-daily-note"
```
```meta-bind-button
id: nav-next
label: ➡️ Next
hidden: true
style: default
actions:
  - type: command
    command: "periodic-notes:open-next-daily-note"
```

<div style="background:linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-2, #7c3aed) 100%); border-radius:12px; padding:24px 32px; text-align:center; margin:8px 0; box-shadow:0 4px 24px rgba(0,0,0,0.18)">
  <p style="color:rgba(255,255,255,0.75); font-size:0.95em; letter-spacing:0.08em; text-transform:uppercase; margin:0 0 6px">⚡ James Clear</p>
  <p style="color:#fff; font-size:1.25em; font-style:italic; margin:0 0 4px; font-weight:400">You do not rise to the level of your goals.</p>
  <p style="color:#fff; font-size:1.5em; font-weight:700; margin:0; letter-spacing:0.02em">You fall to the level of your <span style="border-bottom:3px solid rgba(255,255,255,0.6); padding-bottom:2px">systems</span>.</p>
</div>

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

### 📊 Execution Results

```dataviewjs
const blocks = ['b1', 'b2', 'b3', 'b4'];
const blockNames = ['B1 (0800–1200)', 'B2 (1300–1700)', 'B3 (1800–2200)', 'B4 (Optional)'];
const blockColors = ['🟦', '🟩', '🟨', '🟥'];
const pomodoros = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8'];
const utilizationLabels = ['—', '🧠 Self Imp', '🌍 Language', '💼 Work', '❌ Unutilized'];
const statusLabels = ['—', '😔 Very Low', '😕 Low', '😐 Moderate', '✅ Success', '🏆 Legendary'];

let total = 0;
let output = [];

for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    const data = dv.current()[block];
    let count = 0;
    for (const p of pomodoros) { if (data?.[p]) count++; }
    total += count;
    const util = utilizationLabels[data?.utilization || 0];
    const status = statusLabels[data?.status || 0];
    const bar = '🍅'.repeat(count) + '⬜'.repeat(8 - count);
    output.push(`${blockColors[i]} **${blockNames[i]}:** ${bar} (${count}/8) | ${util} | ${status}`);
}

const pct = Math.round((total / 32) * 100);
const totalBar = '🟩'.repeat(Math.round(total / 2)) + '⬜'.repeat(16 - Math.round(total / 2));
dv.paragraph(`**Total:** ${totalBar} **${total}/32** (${pct}%)`);
dv.list(output);
```
---

## ⏱️ Task Execution

### 🟦 Block 1 (0800–1200)

**Use:** `INPUT[inlineSelect(option(0, —), option(1, 🧠 Self Imp), option(2, 🌍 Language), option(3, 💼 Work), option(4, ❌ Unutilized)):b1.utilization]`   **Status:** `INPUT[inlineSelect(option(0, —), option(1, 😔 Very Low), option(2, 😕 Low), option(3, 😐 Moderate), option(4, ✅ Success), option(5, 🏆 Legendary)):b1.status]`

🍅`INPUT[toggle:b1.p1]`P1   🍅`INPUT[toggle:b1.p2]`P2   🍅`INPUT[toggle:b1.p3]`P3   🍅`INPUT[toggle:b1.p4]`P4   ☕`INPUT[toggle:b1.r1]`R1   
🍅`INPUT[toggle:b1.p5]`P5   🍅`INPUT[toggle:b1.p6]`P6   🍅`INPUT[toggle:b1.p7]`P7   🍅`INPUT[toggle:b1.p8]`P8   ☕`INPUT[toggle:b1.r2]`R2

---

### 🟩 Block 2 (1300–1700)

**Use:** `INPUT[inlineSelect(option(0, —), option(1, 🧠 Self Imp), option(2, 🌍 Language), option(3, 💼 Work), option(4, ❌ Unutilized)):b2.utilization]`   **Status:** `INPUT[inlineSelect(option(0, —), option(1, 😔 Very Low), option(2, 😕 Low), option(3, 😐 Moderate), option(4, ✅ Success), option(5, 🏆 Legendary)):b2.status]`

🍅`INPUT[toggle:b2.p1]`P1   🍅`INPUT[toggle:b2.p2]`P2   🍅`INPUT[toggle:b2.p3]`P3   🍅`INPUT[toggle:b2.p4]`P4   ☕`INPUT[toggle:b2.r1]`R1   
🍅`INPUT[toggle:b2.p5]`P5   🍅`INPUT[toggle:b2.p6]`P6   🍅`INPUT[toggle:b2.p7]`P7   🍅`INPUT[toggle:b2.p8]`P8   ☕`INPUT[toggle:b2.r2]`R2

---

### 🟨 Block 3 (1800–2200)

**Use:** `INPUT[inlineSelect(option(0, —), option(1, 🧠 Self Imp), option(2, 🌍 Language), option(3, 💼 Work), option(4, ❌ Unutilized)):b3.utilization]`   **Status:** `INPUT[inlineSelect(option(0, —), option(1, 😔 Very Low), option(2, 😕 Low), option(3, 😐 Moderate), option(4, ✅ Success), option(5, 🏆 Legendary)):b3.status]`

🍅`INPUT[toggle:b3.p1]`P1   🍅`INPUT[toggle:b3.p2]`P2   🍅`INPUT[toggle:b3.p3]`P3   🍅`INPUT[toggle:b3.p4]`P4   ☕`INPUT[toggle:b3.r1]`R1   
🍅`INPUT[toggle:b3.p5]`P5   🍅`INPUT[toggle:b3.p6]`P6   🍅`INPUT[toggle:b3.p7]`P7   🍅`INPUT[toggle:b3.p8]`P8   ☕`INPUT[toggle:b3.r2]`R2

---

### 🟥 Block 4 (Optional)

**Use:** `INPUT[inlineSelect(option(0, —), option(1, 🧠 Self Imp), option(2, 🌍 Language), option(3, 💼 Work), option(4, ❌ Unutilized)):b4.utilization]`   **Status:** `INPUT[inlineSelect(option(0, —), option(1, 😔 Very Low), option(2, 😕 Low), option(3, 😐 Moderate), option(4, ✅ Success), option(5, 🏆 Legendary)):b4.status]`

🍅`INPUT[toggle:b4.p1]`P1   🍅`INPUT[toggle:b4.p2]`P2   🍅`INPUT[toggle:b4.p3]`P3   🍅`INPUT[toggle:b4.p4]`P4   ☕`INPUT[toggle:b4.r1]`R1   
🍅`INPUT[toggle:b4.p5]`P5   🍅`INPUT[toggle:b4.p6]`P6   🍅`INPUT[toggle:b4.p7]`P7   🍅`INPUT[toggle:b4.p8]`P8   ☕`INPUT[toggle:b4.r2]`R2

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

```dataviewjs
const p = dv.current();

// --- Pomodoros ---
const blocks = ['b1','b2','b3','b4'];
const poms = ['p1','p2','p3','p4','p5','p6','p7','p8'];
let totalPoms = 0;
let deepBlocks = 0;
for (const b of blocks) {
  const count = poms.filter(p2 => p[b]?.[p2]).length;
  totalPoms += count;
  if (count >= 6) deepBlocks++;
}
const pomPct = Math.round((totalPoms / 32) * 100);
const pomBar = '🍅'.repeat(totalPoms) + '⬜'.repeat(32 - totalPoms);

// --- Tasks ---
const tasks = p.file.tasks ?? [];
const workTasks     = tasks.filter(t => t.text.includes('[W]'));
const personalTasks = tasks.filter(t => t.text.includes('[H]'));
const workDone     = workTasks.filter(t => t.completed).length;
const personalDone = personalTasks.filter(t => t.completed).length;
const totalDone  = workDone + personalDone;
const totalTasks = workTasks.length + personalTasks.length;

// --- Focus sessions (pomodoros as proxy) ---
const focusSessions = totalPoms;

// --- Output ---
dv.paragraph(
  `| Metric | Value |\n` +
  `|--------|-------|\n` +
  `| 🍅 Pomodoros | **${totalPoms}/32** (${pomPct}%) |\n` +
  `| 🧠 Deep Work Blocks (≥6 poms) | **${deepBlocks}/4** |\n` +
  `| ✅ Tasks Completed | **${totalDone}/${totalTasks}** |\n` +
  `| 💼 Work Tasks | ${workDone}/${workTasks.length} |\n` +
  `| 🙋 Personal Tasks | ${personalDone}/${personalTasks.length} |`
);
```


<div style="background:linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%); border-radius:12px; padding:24px 32px; text-align:center; margin:8px 0; box-shadow:0 4px 24px rgba(0,0,0,0.35)">
  <p style="color:rgba(180,180,255,0.65); font-size:0.9em; letter-spacing:0.1em; text-transform:uppercase; margin:0 0 6px">🌙 Daily Mantra</p>
  <p style="color:#e2e8f0; font-size:1.35em; font-weight:700; margin:0 0 4px; letter-spacing:0.02em">Small improvements <span style="border-bottom:3px solid #818cf8; padding-bottom:2px">compound</span>.</p>
  <p style="color:rgba(200,200,255,0.75); font-size:1em; font-style:italic; margin:0">Progress over perfection.</p>
</div>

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

#### 🎉 What went well today? (Celebrate wins!)`INPUT[textArea(placeholder(What wins can you celebrate? Big or small)):reflection-wins]`
#### 🎯 What could be improved?`INPUT[textArea(placeholder(What would you do differently?)):reflection-improve]`
#### 🚧 What blockers did I face?`INPUT[textArea(placeholder(What got in the way today?)):reflection-blockers]`
#### 🧠 What did I learn about my ADHD today?`INPUT[textArea(placeholder(What helped focus? What scattered it? Any patterns?)):reflection-adhd]`

#### 📈 Energy & Focus Patterns

**Best focus time:** **Energy dips:** **Hyperfocus moments:**

## 🧠 ADHD Management Notes

**Medication taken:** `INPUT[toggle:medication-taken]` 
**Mood stability :** `INPUT[slider(minValue(1), maxValue(10), addLabels):mood-stability]` **Sensory overwhelm :** `INPUT[slider(minValue(1), maxValue(10), addLabels):sensory-overwhelm]`

#### What helped focus:`INPUT[textArea(placeholder(Environments and conditions that worked...)):adhd-helped]`
#### What scattered focus:`INPUT[textArea(placeholder(Distractions and triggers to watch...)):adhd-scattered]`
#### Strategies that worked:`INPUT[textArea(placeholder(Techniques or approaches that helped today...)):adhd-strategies-worked]`
#### Strategies to try tomorrow:`INPUT[textArea(placeholder(What will you experiment with tomorrow?)):adhd-strategies-tomorrow]`
#### ⚡ Tomorrow's Key Adjustment`INPUT[textArea(placeholder(One concrete change for tomorrow...)):adhd-adjustment]`

---

### Self-Care Checklist

- `INPUT[toggle:habit-dinner]` 🍽️ Dinner logged #habit/dinner
- `INPUT[toggle:habit-tomorrow-prep]` 📝 Tomorrow's preparation #habit/tomorrow-prep
- `INPUT[toggle:habit-wind-down]` 🧘 Evening wind-down (meditation/reading) #habit/wind-down
- `INPUT[toggle:habit-hydration-evening]` 💧 Water intake goal met (2L) #habit/hydration-evening
- `INPUT[toggle:habit-sleep]` 😴 Sleep routine started #habit/sleep

### Evening Metrics

**Energy :** `INPUT[slider(minValue(1), maxValue(10), addLabels):evening-energy]` **Focus :** `INPUT[slider(minValue(1), maxValue(10), addLabels):evening-focus]` **Mood:** `INPUT[inlineSelect(option(1, 😞), option(2, 😐), option(3, 🙂), option(4, 😊), option(5, 😄)):evening-mood]`

---

## 📈 Habit Tracking Summary

```dataviewjs
const p = dv.current();

const morning = [
  ['🧘 Meditation',  p['habit-meditation']],
  ['🏃 Exercise',    p['habit-exercise']],
  ['🥗 Nutrition',   p['habit-nutrition']],
  ['💊 Medication',  p['habit-medication']],
  ['📖 Reading',     p['habit-reading']],
  ['💧 Hydration',   p['habit-hydration']],
  ['📈 Planning',    p['habit-planning']],
];

const evening = [
  ['🍽️ Dinner',       p['habit-dinner']],
  ['📝 Tomorrow Prep', p['habit-tomorrow-prep']],
  ['🧘 Wind-down',    p['habit-wind-down']],
  ['💧 Hydration Eve',p['habit-hydration-evening']],
  ['😴 Sleep',        p['habit-sleep']],
];

function bar(habits) {
  const done = habits.filter(h => h[1]).length;
  const pct = Math.round((done / habits.length) * 100);
  const filled = '🟩'.repeat(done);
  const empty  = '⬜'.repeat(habits.length - done);
  const rows = habits.map(([name, val]) => `${val ? '✅' : '⬜'} ${name}`).join(' · ');
  return `${filled}${empty}  **${done}/${habits.length}** (${pct}%)\n${rows}`;
}

dv.paragraph('**🌅 Morning Habits**\n' + bar(morning));
dv.paragraph('**🌙 Evening Habits**\n' + bar(evening));

const total = morning.length + evening.length;
const totalDone = [...morning, ...evening].filter(h => h[1]).length;
const totalPct = Math.round((totalDone / total) * 100);
dv.paragraph(`**📊 Today's Habit Score: ${totalDone}/${total} (${totalPct}%)**`);
```

---

## 🏁 End-of-Day Score

```dataviewjs
const p = dv.current();

// Pomodoros
const blocks = ['b1','b2','b3','b4'];
const poms = ['p1','p2','p3','p4','p5','p6','p7','p8'];
let totalPoms = 0;
for (const b of blocks) totalPoms += poms.filter(px => p[b]?.[px]).length;
const pomScore = Math.round((totalPoms / 32) * 100);

// Habits
const morningHabits = ['habit-meditation','habit-exercise','habit-nutrition','habit-medication','habit-reading','habit-hydration','habit-planning'];
const eveningHabits = ['habit-dinner','habit-tomorrow-prep','habit-wind-down','habit-hydration-evening','habit-sleep'];
const allHabits = [...morningHabits, ...eveningHabits];
const habitDone = allHabits.filter(h => p[h]).length;
const habitScore = Math.round((habitDone / allHabits.length) * 100);

// Tasks
const tasks = p.file.tasks ?? [];
const trackedTasks = tasks.filter(t => t.text.includes('[W]') || t.text.includes('[H]'));
const taskDone = trackedTasks.filter(t => t.completed).length;
const taskScore = trackedTasks.length > 0 ? Math.round((taskDone / trackedTasks.length) * 100) : 0;

// Metrics
const energy = ((p['morning-energy'] || 0) + (p['evening-energy'] || 0)) / 2;
const focus  = ((p['morning-focus']  || 0) + (p['evening-focus']  || 0)) / 2;

// Overall score (weighted)
const overall = Math.round((pomScore * 0.4) + (habitScore * 0.35) + (taskScore * 0.25));

// Rating
const rating = overall >= 85 ? ['🏆','Legendary','#22c55e'] :
               overall >= 70 ? ['✅','Success',  '#86efac'] :
               overall >= 50 ? ['😐','Moderate', '#fbbf24'] :
               overall >= 30 ? ['😕','Low',      '#f97316'] :
                               ['😔','Very Low', '#ef4444'];

function scoreBar(pct, color) {
  const filled = Math.round(pct / 10);
  return `<span style="color:${color}">${'█'.repeat(filled)}</span>${'░'.repeat(10 - filled)} ${pct}%`;
}

dv.el('div', `
<div style="border:1px solid var(--background-modifier-border); border-radius:12px; padding:20px 24px; background:var(--background-secondary)">
  <div style="text-align:center; margin-bottom:16px">
    <span style="font-size:2.5em">${rating[0]}</span>
    <h3 style="margin:4px 0 2px; font-size:1.4em; color:${rating[2]}">${rating[1]}</h3>
    <p style="margin:0; font-size:2em; font-weight:700; color:${rating[2]}">${overall}%</p>
  </div>
  <table style="width:100%; border-collapse:collapse; font-size:0.95em">
    <tr><td style="padding:4px 8px">🍅 Pomodoros</td><td style="font-family:monospace">${scoreBar(pomScore, '#818cf8')}</td><td style="text-align:right">${totalPoms}/32</td></tr>
    <tr><td style="padding:4px 8px">✅ Habits</td><td style="font-family:monospace">${scoreBar(habitScore, '#34d399')}</td><td style="text-align:right">${habitDone}/${allHabits.length}</td></tr>
    <tr><td style="padding:4px 8px">📋 Tasks</td><td style="font-family:monospace">${scoreBar(taskScore, '#fb923c')}</td><td style="text-align:right">${taskDone}/${trackedTasks.length}</td></tr>
    <tr><td style="padding:4px 8px">⚡ Energy</td><td style="font-family:monospace">${scoreBar(Math.round(energy * 10), '#fbbf24')}</td><td style="text-align:right">${energy.toFixed(1)}/10</td></tr>
    <tr><td style="padding:4px 8px">🎯 Focus</td><td style="font-family:monospace">${scoreBar(Math.round(focus * 10), '#60a5fa')}</td><td style="text-align:right">${focus.toFixed(1)}/10</td></tr>
  </table>
</div>
`, {cls: 'end-of-day-dashboard'});
```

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
FROM "Logbook/Daily" OR "Logbook/Archive/Daily"
WHERE file.day = date("<% tp.file.title %>")
FLATTEN file.tasks as tasks
WHERE tasks.text AND contains(tasks.text, "⏱️")
```
