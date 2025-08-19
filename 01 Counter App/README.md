# 🟢 Project 1: Counter App (Easy Level)

🎯 **Goal:** Build a counter with three buttons → `Increment`, `Decrement`, `Reset`.

---

## 🚀 Step 1: What are we trying to build?

We want a simple **counter application** where a number:

- Starts at **0**  
- Can be **increased** when clicking `Increment`  
- Can be **decreased** when clicking `Decrement`  
- Can be **reset to 0** when clicking `Reset`  

---

## 🖼️ Step 2: What UI do we need?

👉 On the screen, we need:

- A place to **show the current number**  
- A button to **increase** the number  
- A button to **decrease** the number  
- A button to **reset** the number  

### ✅ HTML Skeleton
```html
<div id="counter-app">
  <h1 id="count">0</h1>
  <button id="increment">Increment</button>
  <button id="decrement">Decrement</button>
  <button id="reset">Reset</button>
</div>
```

👉 Why this structure?  
Because the `<h1>` with `id="count"` will display the **current number**, and each button will **update** it.

---

## ⚡ Step 3: Add JavaScript Functionality

We now make the buttons work step by step.

### 3.1 Select Elements
```js
const countDisplay = document.getElementById("count");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");
```

### 3.2 Track the Counter State
```js
let count = 0;
```

### 3.3 Add Event Listeners
```js
incrementBtn.addEventListener("click", () => {
  count++;
  countDisplay.textContent = count;
});

decrementBtn.addEventListener("click", () => {
  count--;
  countDisplay.textContent = count;
});

resetBtn.addEventListener("click", () => {
  count = 0;
  countDisplay.textContent = count;
});
```

---

## 🎯 Step 4: Think Like an Interviewer

👉 Why does this work?

- We keep the current **state** in the `count` variable.  
- Each button **changes the state** (increment, decrement, reset).  
- After each change, we **update the DOM** (`countDisplay.textContent = count`).  
- This is the **same principle** frameworks like React/Angular follow internally (state → UI).  

---

## 🔥 Bonus Interview Question

**Q:** What if we don’t want the counter to go below 0?  

**A:** Add a simple condition inside `decrement`:

```js
decrementBtn.addEventListener("click", () => {
  if (count > 0) {
    count--;
    countDisplay.textContent = count;
  }
});
```

---

## ✅ What You Learned Here

- DOM Selection → `document.getElementById()`  
- Event Handling → `addEventListener("click", ...)`  
- Updating UI → `textContent`  
- State Management → `let count = 0;`  

---

## 📌 Final Thought

This simple project teaches **the foundation of every JavaScript UI app**:  
**state → events → UI update**.  
If you master this flow, you can scale it up to build calculators, to-do apps, and even complex projects in React or Angular.
