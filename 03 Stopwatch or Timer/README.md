# 🟢 Project 3: Stopwatch / Timer

🎯 **Goal:** Build a stopwatch that can **start, stop, and reset**.

---

## Step 1: Think about the UI

👉 What do we need?

* A **display** to show elapsed time (starts at `00:00:00`).
* A **Start** button → begin counting.
* A **Stop** button → pause counting.
* A **Reset** button → reset back to `00:00:00`.

So, one text display + three buttons.

---

## Step 2: Create the HTML

```html
<div id="stopwatch-app">
  <h1 id="display">00:00:00</h1>
  <button id="start">Start</button>
  <button id="stop">Stop</button>
  <button id="reset">Reset</button>
</div>
````

👉 Why?
Because `#display` shows time, and each button will control the stopwatch.

---

## Step 3: Add JavaScript step by step

### Step 3.1: Select the elements

```js
const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");
```

---

### Step 3.2: State variables

We need to **track time** and the **interval**.

```js
let seconds = 0;      // elapsed time
let interval = null;  // will hold setInterval reference
```

---

### Step 3.3: Format time function

Convert seconds → `HH:MM:SS`.

```js
function formatTime(sec) {
  const hrs = String(Math.floor(sec / 3600)).padStart(2, "0");
  const mins = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
  const secs = String(sec % 60).padStart(2, "0");
  return `${hrs}:${mins}:${secs}`;
}
```

👉 Why?
Because raw seconds (`65`) aren’t user-friendly. This makes it human-readable.

---

### Step 3.4: Update display function

```js
function updateDisplay() {
  display.textContent = formatTime(seconds);
}
```

---

### Step 3.5: Button actions

**Start button:**

* Only start if not already running.
* Increment seconds every second.

```js
startBtn.addEventListener("click", () => {
  if (interval) return; // prevent multiple timers
  interval = setInterval(() => {
    seconds++;
    updateDisplay();
  }, 1000);
});
```

**Stop button:**

* Pause the timer (clear the interval).

```js
stopBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
});
```

**Reset button:**

* Stop the timer.
* Reset seconds back to 0.
* Update UI.

```js
resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
  seconds = 0;
  updateDisplay();
});
```

---

## Step 4: Think Like Interviewer – Why This Works

* We **stored state** (`seconds`) and updated it logically.
* We used **setInterval/clearInterval** for timed execution.
* We prevented **multiple intervals** (a common bug in interviews).
* We **separated concerns**: one function for formatting, one for display.

This is the **same pattern real apps use for timers and countdowns**.

---

✅ **What you learned here:**

* `setInterval` and `clearInterval`
* State management with variables
* String formatting (`padStart`)
* Guarding against duplicate intervals

---

🔥 **Possible interviewer twists:**

1. ❓ Can you make it **count down** from 5 minutes?

   * Start `seconds = 300` and **decrement** instead of increment.
2. ❓ Can you add **Lap feature**?

   * Store `seconds` snapshots in an array and render them as list items.
3. ❓ Can you persist the stopwatch after refresh?

   * Save `seconds` in `localStorage` and restore it on page load.

---
