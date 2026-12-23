# Day 2 — State and the `useState` Hook

**Date:** 23 Dec 2026  
**Topic:** React state, `useState`, events, counter, strings, and booleans  
**Previous day:** [Day 1 — Components, JSX, and Props](./DAY-1.md)

On Day 1 we passed fixed data with props. Today we learn how a component can remember data that **changes** while the app is running.

Day 2 has two parts:

- **Part 1:** State, `useState`, and a counter
- **Part 2:** `useState` with strings and booleans

---

## Learning sequence

- [x] What state is
- [x] `useState` syntax
- [x] Counter application
- [x] State with strings
- [x] State with booleans
- [ ] State with objects and arrays
- [ ] State and input fields
- [ ] Props vs State

---

# Part 1: State, `useState`, and Counter

## 1. What is state?

**State** is data that belongs to a component and can change over time.

Examples:

- Counter value: `0 → 1 → 2`
- Like button: Like → Unlike
- Cart items: `0 → 1 → 2`
- Form input: the user's name
- Toggle: Dark mode ON/OFF

Simple example: if a user clicks **Add to Cart**, the cart quantity should update. That changing value is managed with **state**.

Props are values a parent gives to a child. State is a value the component keeps and updates itself.

---

## 2. First, understand a normal JavaScript variable

```jsx
function App() {
  let count = 0;

  function increaseCount() {
    count = count + 1;
    console.log(count);
  }

  return (
    <div>
      <h1>Counter: {count}</h1>

      <button onClick={increaseCount}>
        Increase
      </button>
    </div>
  );
}

export default App;
```

Click the button.

The console will show:

```text
1
2
3
```

The screen will still show **Counter: 0**.

Why?

Changing a normal JavaScript variable does **not** make React re-render the component. React does not automatically know that the UI should update.

That is why we need React state.

---

## 3. What is the `useState` Hook?

`useState` is a built-in React Hook. It lets a component store and update changing data.

### Syntax

```jsx
const [state, setState] = useState(initialValue);
```

| Part | Meaning |
| --- | --- |
| `state` | Current value |
| `setState` | Function used to update the value |
| `initialValue` | Starting value |

### Example

```jsx
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Counter: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default App;
```

**Important:** when the button is clicked, the screen updates automatically.

---

## 4. Understand the code line by line

**Line 1**

```jsx
import { useState } from "react";
```

We import the `useState` Hook from React.

**Line 2**

```jsx
const [count, setCount] = useState(0);
```

- `count`: current counter value
- `setCount`: function that updates the counter
- `0`: initial value

**Line 3**

```jsx
setCount(count + 1);
```

We add `1` to the current value and update state.

**Line 4**

```jsx
<h1>Counter: {count}</h1>
```

We display the current state value on the screen.

---

## 5. Counter with multiple buttons

Now improve the example with Increase, Decrease, and Reset:

```jsx
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount(count + 1);
  }

  function decrease() {
    setCount(count - 1);
  }

  function reset() {
    setCount(0);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-5">
      <h1 className="text-3xl font-bold">
        Counter: {count}
      </h1>

      <div className="flex gap-3">
        <button
          onClick={decrease}
          className="bg-red-500 text-white px-5 py-2 rounded-lg"
        >
          Decrease
        </button>

        <button
          onClick={reset}
          className="bg-gray-600 text-white px-5 py-2 rounded-lg"
        >
          Reset
        </button>

        <button
          onClick={increase}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Increase
        </button>
      </div>
    </div>
  );
}

export default App;
```

Try this counter in the browser:

```text
Counter: 2

[ Decrease ]  [ Reset ]  [ Increase ]
```

This is an interactive example. Use it to understand React state in practice.

Each button uses an **event**:

- `onClick={increase}` runs `increase` when Increase is clicked
- `onClick={decrease}` runs `decrease` when Decrease is clicked
- `onClick={reset}` runs `reset` when Reset is clicked

---

## 6. Important rule for updating state

Do **not** change state directly:

```jsx
count = count + 1; // Wrong
```

Use the setter function:

```jsx
setCount(count + 1); // Correct
```

When the next value depends on the previous value, you can use a functional update:

```jsx
setCount(previousCount => previousCount + 1);
```

This is useful because React uses the latest previous state value.

---

## 7. Today's practice task

Build a **Like Button**.

### Requirements

1. Initially, Likes = `0`.
2. Clicking **Like** increases Likes by `1`.
3. Clicking **Unlike** decreases Likes by `1`.
4. Likes must never go below `0`.
5. The current Likes value must show on the screen.

### Hint

```jsx
const [likes, setLikes] = useState(0);
```

### Extra hint for requirement 4

```jsx
function unlike() {
  if (likes > 0) {
    setLikes(likes - 1);
  }
}
```

---

## Quick recap of Part 1

| Idea | Remember this |
| --- | --- |
| Normal variable | Changing it does not update the UI |
| State | Changing data that belongs to a component |
| `useState(0)` | Start the value at `0` |
| `count` | Read the current value |
| `setCount(...)` | Update the value and re-render the UI |
| `onClick` | Run a function when the user clicks |

---

# Part 2: `useState` with Strings and Booleans

## 1. `useState` with strings

A **string** is text, such as:

- Student name
- User email
- Username
- Product title

Example: we will build a small app where clicking a button changes the student name.

### `App.jsx`

```jsx
import { useState } from "react";

function App() {
  const [name, setName] = useState("Umar");

  function changeName() {
    setName("Ahmed");
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-5">
      <h1 className="text-3xl font-bold">
        Student Name: {name}
      </h1>

      <button
        onClick={changeName}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        Change Name
      </button>
    </div>
  );
}

export default App;
```

### Understand this line

```jsx
const [name, setName] = useState("Umar");
```

- `name` is the current string value.
- `setName` updates the name.
- `"Umar"` is the initial value.

When the button is clicked:

```jsx
setName("Ahmed");
```

React updates the UI, and the screen shows **Student Name: Ahmed**.

---

## 2. `useState` with booleans

A **boolean** has only 2 values:

- `true`
- `false`

Real-world examples:

- Login / Logout
- Show / Hide password
- Dark mode / Light mode
- Menu open / close
- Like / Unlike

Let's build **Show/Hide Password**.

### `App.jsx`

```jsx
import { useState } from "react";

function App() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-5">

      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter your password"
        className="border p-3 rounded-lg"
      />

      <button
        onClick={() => setShowPassword(!showPassword)}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        {showPassword ? "Hide Password" : "Show Password"}
      </button>

    </div>
  );
}

export default App;
```

### Important concepts

**1. Initial value**

```jsx
const [showPassword, setShowPassword] = useState(false);
```

The password starts hidden.

**2. Toggle**

```jsx
setShowPassword(!showPassword);
```

`!` means **NOT**.

| Current value | After `!` |
| --- | --- |
| `true` | `false` |
| `false` | `true` |

**3. Conditional rendering**

```jsx
{showPassword ? "Hide Password" : "Show Password"}
```

If `showPassword` is `true`, the button says **Hide Password**. Otherwise it says **Show Password**.

The input type also changes with the same idea:

```jsx
type={showPassword ? "text" : "password"}
```

- `true` → `text` (password is visible)
- `false` → `password` (password is hidden)

---

## 3. Practical example: Dark Mode toggle

Here is another real-world example:

```jsx
import { useState } from "react";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center gap-5
      ${darkMode ? "bg-gray-900 text-white" : "bg-white text-black"}`}
    >
      <h1 className="text-3xl font-bold">
        {darkMode ? "Dark Mode" : "Light Mode"}
      </h1>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        Toggle Theme
      </button>
    </div>
  );
}

export default App;
```

Here we used state together with Tailwind **conditional classes**. When `darkMode` is `true`, the page uses a dark background and white text. When it is `false`, the page uses a white background and black text.

---

## 4. Your practice

Build a **Student Profile Toggle** application.

### Requirements

1. Initially, the student name should show.
2. Clicking **Show Details** should show age and department.
3. Clicking **Hide Details** should hide those details.
4. The button text should change to match the current state.

### Hint

```jsx
const [showDetails, setShowDetails] = useState(false);
```

### Conditional rendering

```jsx
{showDetails && (
  <div>
    <p>Age: 22</p>
    <p>Department: Computer Science</p>
  </div>
)}
```

`showDetails && (...)` means: show this block only when `showDetails` is `true`.

---

## 5. What we have learned so far

| State type | Example |
| --- | --- |
| Number | Counter |
| String | Student Name |
| Boolean | Show/Hide Password |
| Boolean + conditional UI | Dark Mode |

---

## Next class

- State with objects and arrays
- State and input fields
- Props vs State
