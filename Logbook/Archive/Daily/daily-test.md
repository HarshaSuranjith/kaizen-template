---
date: 2025-12-17
day: Wednesday
week:
  - - 2025-W51
month:
  - - 2025-12
type: daily
tags:
  - daily-note
ms-energy: 2
ms-focus: 0
ms-sleep: 0
ms-mood: 3
mrh-meditation: false
mrh-exercise: false
mrh-healthy-breakfast: false
mrh-hydration: false
mrh-planning: false
mrh-reading: false
mrh-medication: false
erh-meditation: false
erh-planning: false
erh-healthy-lunch: false
erh-healthy-dinner: false
erh-medication: false
erh-wind-down: false
erh-sleep: false
b1:
  p1: true
  p2: true
  p3: true
  p4: true
  p5: true
  p6: true
  p7: false
  p8: false
  r1: false
  r2: false
  utilization: 1
  status: 4
b2:
  p1: false
  p2: false
  p3: false
  p4: false
  p5: false
  p6: false
  p7: false
  p8: false
  r2: false
  r1: false
  utilization: 1
  status: 1
b3:
  p1: false
  p2: false
  p3: false
  p4: false
  p5: false
  p6: false
  p7: false
  p8: false
  r2: false
  r1: false
  utilization: 1
  status: 3
b4:
  r2: false
  p1: false
  p2: false
  p3: false
  r1: false
  p4: false
  p5: false
  p6: false
  p7: false
  p8: false
  utilization: 4
  status: 1
reflection:
  positives: test
  negatives: ""
  adhd: ""
  key-adjustment: ""
---

# 📆 <% tp.date.now("dddd, MMMM DD, YYYY", 0, tp.file.title, "YYYY-MM-DD") %>


## 🧭 Navigation



> [!quote] **You do not rise to the level of your goals. You fall to the level of your systems **.


##  🌅 Morning Routine (0530 - 0745)

### Morning Self-Care Checklist 

- `INPUT[toggle:mrh-meditation]` **🧘 Meditation (15 min)** #habit/meditation
- `INPUT[toggle:mrh-exercise]` **🏃 Exercise (30 min)** #habit/exercise
- `INPUT[toggle:mrh-healthy-breakfast]`  **🥗 Healthy breakfast** #habit/nutrition
- `INPUT[toggle:mrh-medication]` **💊 Medication **  #habit/medication
- `INPUT[toggle:mrh-reading]` **📖 Reading (30 min)** #habit/reading
- `INPUT[toggle:mrh-hydration]` **💧 Water (first glass)** #habit/hydration
- `INPUT[toggle:mrh-planning]` **📈 Morning Planning** #habit/planning

### Morning Metrics

**Energy :** `INPUT[slider(minValue(1), maxValue(10), addLabels):ms-energy]` | **Focus :** `INPUT[slider(minValue(1), maxValue(10), addLabels):ms-focus]` |  **Sleep :** `INPUT[slider(minValue(1), maxValue(10), addLabels):ms-sleep]`
**Mood:** `INPUT[inlineSelect(option(1, 😞), option(2, 😐), option(3, 🙂), option(4, 😊), option(5, 😄)):ms-mood]` 


### Daily Planning ( 0715 - 0745 )

_Review weekly sprint and plan today's execution_

// Link to weekly sprint

#### Today's priority tasks

- [ ] ⏫ 
- [ ] ⏫  
- [ ] 

#### Adjustments from weekly plan

- [ ]  
- [ ] 


## 📑 Planned Tasks
_Create tasks with day planner format_
 _Format: Time | Description [W/P] ⏱️ [Est:h] [Actual:h] [Success:/10] Tags_

%% - [ ] 8:00 - 10:00 | Task description [W] ⏱️ [Est:2h] [Actual: ] [Success:/10] #work #K5647 %%


### 🎯 Task Execution


```dataviewjs
const hour = new Date().getHours(); 
let status = ""; 
let emoji = "";

if (hour >= 8 && hour < 12) { 
	status = "Block 1 Active (0800-1200)"; emoji = "🟢";
} else if (hour >= 13 && hour < 17) { 
	status = "Block 2 Active (1300-1700)"; emoji = "🟢"; 
} else if (hour >= 18 && hour < 22) { 
	status = "Block 3 Active (1800-2200)"; emoji = "🟢"; 
} else if (hour >= 22 || hour < 5) { 
	status = "Block 4 / Sleep Time"; emoji = "🌙"; 
} else if (hour >= 5 && hour < 8) { 
	status = "Morning Routine (0530-0745)"; emoji = "🌅"; 
} else if (hour >= 12 && hour < 13) { 
	status = "Lunch Break"; emoji = "🍽️"; 
} else { 
	status = "Break Time"; emoji = "⏸️"; 
}

dv.span(`**⏰ Current Focus:** : ${emoji} ${status}`);
```

**Block 1:** `INPUT[inlineSelect(option(1, Self Improvement), option(2, Language), option(3, Work), option(4, Unutilized)):b1.utilization]` |   **Block 2:** `INPUT[inlineSelect(option(1, Self Improvement), option(2, Language), option(3, Work), option(4, Unutilized)):b2.utilization]`
**Block 3:** `INPUT[inlineSelect(option(1, Self Improvement), option(2, Language), option(3, Work), option(4, Unutilized)):b3.utilization]` |   **Block 4:** `INPUT[inlineSelect(option(1, Self Improvement), option(2, Language), option(3, Work), option(4, Unutilized)):b4.utilization]`


|        | B1 (0800- 1200) | B2 ( 1300 - 1700 ) | B3 ( 1800 - 2200 ) |  B4 (Optional) |
| ------ | --- | --- | --- | --- |
| 💼 **P1** | `INPUT[toggle:b1.p1]` |`INPUT[toggle:b2.p1]`|`INPUT[toggle:b3.p1]`|`INPUT[toggle:b4.p1]`|
| 💼 **P2** | `INPUT[toggle:b1.p2]` |`INPUT[toggle:b2.p2]`|`INPUT[toggle:b3.p2]`|`INPUT[toggle:b4.p2]`|
| 💼 **P3** | `INPUT[toggle:b1.p3]` |`INPUT[toggle:b2.p3]`|`INPUT[toggle:b3.p3]`|`INPUT[toggle:b4.p3]`|
| ⏰ **R1** | `INPUT[toggle:b1.r1]` |`INPUT[toggle:b2.r1]`|`INPUT[toggle:b3.r1]`|`INPUT[toggle:b4.r1]`|
| 💼 **P4** | `INPUT[toggle:b1.p4]` |`INPUT[toggle:b2.p4]`|`INPUT[toggle:b3.p4]`|`INPUT[toggle:b4.p4]`|
| 💼 **P5** | `INPUT[toggle:b1.p5]` |`INPUT[toggle:b2.p5]`|`INPUT[toggle:b3.p5]`|`INPUT[toggle:b4.p5]`|
| 💼 **P6** | `INPUT[toggle:b1.p6]` |`INPUT[toggle:b2.p6]`|`INPUT[toggle:b3.p6]`|`INPUT[toggle:b4.p6]`|
| ⏰ **R2** | `INPUT[toggle:b1.r2]` |`INPUT[toggle:b2.r2]`|`INPUT[toggle:b3.r2]`|`INPUT[toggle:b4.r2]`|
| 💼 **P7** | `INPUT[toggle:b1.p7]` |`INPUT[toggle:b2.p7]`|`INPUT[toggle:b3.p7]`|`INPUT[toggle:b4.p7]`|
| 💼 **P8** | `INPUT[toggle:b1.p8]` |`INPUT[toggle:b2.p8]`|`INPUT[toggle:b3.p8]`|`INPUT[toggle:b4.p8]`|

**Success Ratings**
**Block 1:** `INPUT[inlineSelect(option(1, Very Low), option(2, Low), option(3, Moderate), option(4, Success), option(5, Highly Successful) ):b1.status]` |   **Block 2:**`INPUT[inlineSelect(option(1, Very Low), option(2, Low), option(3, Moderate), option(4, Success), option(5, Highly Successful) ):b2.status]`
**Block 3:**`INPUT[inlineSelect(option(1, Very Low), option(2, Low), option(3, Moderate), option(4, Success), option(5, Highly Successful) ):b3.status]` |   **Block 4:** `INPUT[inlineSelect(option(1, Very Low), option(2, Low), option(3, Moderate), option(4, Success), option(5, Highly Successful) ):b4.status]`

### 🚧 Blockers

- 

## 📝 Notes


### Quick Capture

%% TODO: Create a metabind button to add quick notes  linked to here %%





## 📊 Daily Progress Summary

### Task Completion

```dataview 
TASK WHERE file.name = this.file.name AND contains(text, "[W]") GROUP BY completed 
```

- 💼 Work: `= length(filter(this.file.tasks, (t) => contains(t.text, "[W]") AND t.completed)) ` / `= length(filter(this.file.tasks, (t) => contains(t.text, "[W]")))` 
- 🙋🏻 Personal: `= length(filter(this.file.tasks, (t) => contains(t.text, "[P]") AND t.completed))` / `= length(filter(this.file.tasks, (t) => contains(t.text, "[P]")))`

### Task Execution  Results

```dataviewjs
const blocks = ['b1', 'b2', 'b3', 'b4']; 
const blockNames = ['B1 (0800-1200)', 'B2 (1300-1700)', 'B3 (1800-2200)', 'B4 (Optional)'];
const pomodoros = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8']; 
const statusLabels = ['', 'Very Low', 'Low', 'Moderate', 'Success', 'Highly Successful'];

let total = 0; 
let output = []; 

for (let i = 0; i < blocks.length; i++) 
{ 
	let count = 0; 
	let block = blocks[i];	
	
	for (let p of pomodoros) 
	{ 
		if (dv.current()[block]?.[p]) count++; 
	} 

	total += count; 
	
	// get labels and unitlization
	let utilization = dv.current()[block]?.utilization || 0;
	let status = dv.current()[block]?.status || 0;
	
	let utilizationLabel = ['', 'Self Improvement', 'Language', 'Work', 'Unutilized'][utilization] || '';
	let statusLabel = statusLabels[status] || '';
	
	// visual bar
	let filled = "🟩".repeat(count); 
	let empty = "⬜".repeat(8 - count);
	
	output.push(`**${blockNames[i]}:** ${filled}${empty} (${count}/8) | ${utilizationLabel} | ${statusLabel}`);
} 

// Total pomodoros 
dv.paragraph(`**Total Pomodoros Completed:** ${total} / 32\n`);

// Visual breakdown by block 
dv.list(output);
```

## 🌙 Evening Routine (22:00 - 00:00)

### Evening Self-Care Checklist

- `INPUT[toggle:erh-meditation]` **🧘 Meditation (15 min)** #habit/meditation
- `INPUT[toggle:erh-planning]` **📈 Planning Next Schedule** #habit/planning 
- `INPUT[toggle:erh-healthy-lunch]`  **🥗 Healthy Lunch** #habit/nutrition
- `INPUT[toggle:erh-healthy-dinner]`  **🥗 Healthy Dinner** #habit/nutrition
- `INPUT[toggle:erh-medication]` **💊 Medication **  #habit/medication
- `INPUT[toggle:erh-wind-down]` **📖 Reading (30 min)** #habit/reading
- `INPUT[toggle:erh-sleep]` ** Sleep Routine** #habit/reading

### 🪞 Daily Reflection

✅ **Positives**
`INPUT[textArea(title(Positives), placeholder(What went well today...)):reflection.positives]`

⛔️ **Negatives**
`INPUT[textArea(title(Negatives), placeholder(What went bad today...)):reflection.negatives]`

🧠 **ADHD and Mental Health**
`INPUT[textArea(title(ADHD), placeholder(How was your ADHD today ...)):reflection.adhd]`

⚡**Key Adjustments**
`INPUT[textArea(title(Key Adjustments), placeholder(What are the key adjustments needed to improve...)):reflection.key-adjustment]`