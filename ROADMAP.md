# React Intern Roadmap Tracker

Use this file to track intern training.  
Tick a box only after the topic was taught **and** shown in this project.

**Legend**

- `[x]` Covered
- `[ ]` Not covered yet
- `[~]` Started, not finished (GitHub shows this as unchecked text; we still write it so the note is visible)

**Last updated:** 23 Dec 2026  
**Current day:** Day 2  
**Current branch:** `day-1-react-setup-with-vite-react-tailwind`  
**Day 1 notes:** [`DAY-1.md`](./DAY-1.md)  
**Day 2 notes:** [`DAY-2.md`](./DAY-2.md)

---

## Progress snapshot

| Module | Covered | Total | Status |
| --- | ---: | ---: | --- |
| 0. Project setup | 4 | 4 | Done |
| 1. React Fundamentals | 5 | 5 | Done |
| 2. React Hooks | 5 | 12 | In progress |
| 3. Component Communication | 1 | 3 | In progress |
| 4. Forms & Event Handling | 0 | 3 | Not started |
| 5. React Router | 0 | 4 | Not started |
| 6. API Integration | 0 | 5 | Not started |
| 7. State Management | 0 | 3 | Not started |
| 8. Advanced React | 0 | 4 | Not started |
| 9. Professional Development | 0 | 4 | Not started |
| **Overall** | **15** | **47** | **Day 2 in progress** |

---

## 0. Project setup

These items are outside the React topic list, but Day 1 depended on them.

- [x] Create a React app with Vite
- [x] Install and configure Tailwind CSS
- [x] Understand the starter files (`main.jsx`, `App.jsx`, `index.html`)
- [x] Initialize Git and create a Day 1 branch

**Where to look in code**

- `my-app/package.json` — React, Vite, Tailwind
- `my-app/vite.config.js` — React + Tailwind plugins
- `my-app/src/main.jsx` — app entry
- `my-app/src/index.css` — `@import "tailwindcss";`

---

## 1. React Fundamentals

Components, JSX, Props, State, Events

- [x] Components
- [x] JSX
- [x] Props
- [x] State
- [x] Events

**Day 1 notes**

- Full lesson: [`DAY-1.md`](./DAY-1.md)
- A component is a function that returns UI. `StudentCard` and `App` are both components.
- JSX lets us write HTML-like markup inside JavaScript.
- Props are inputs. `App` passes `name`, `age`, and `city` into `StudentCard`.

**Day 2 notes**

- State is component data that can change over time.
- Events such as `onClick` run a function when the user interacts with the UI.
- Full lesson: [`DAY-2.md`](./DAY-2.md)

**Where to look in code**

- `my-app/src/components/StudentCard.jsx`
- `my-app/src/App.jsx`

---

## 2. React Hooks

### useState (State concept)

- [x] State concept
- [x] useState syntax
- [x] Counter application
- [x] State with strings
- [x] State with booleans
- [ ] State with objects and arrays
- [ ] State and input fields
- [ ] Props vs State

### Other hooks

- [ ] useEffect
- [ ] useRef
- [ ] useMemo
- [ ] useCallback

---

## 3. Component Communication

- [x] Parent-child
- [ ] Lifting state
- [ ] Prop drilling

**Day 1 notes**

- `App` is the parent. `StudentCard` is the child.
- Data moves down through props. The child does not own that data.
- Lifting state and prop drilling come after we start using `useState`.

---

## 4. Forms & Event Handling

- [ ] Controlled inputs
- [ ] Validation
- [ ] Form submission

---

## 5. React Router

- [ ] Navigation
- [ ] Routes
- [ ] Dynamic routes
- [ ] Layouts

---

## 6. API Integration

- [ ] Fetch
- [ ] Axios
- [ ] CRUD
- [ ] Loading
- [ ] Errors

---

## 7. State Management

- [ ] Context API
- [ ] Redux Toolkit
- [ ] Zustand

---

## 8. Advanced React

- [ ] Custom hooks
- [ ] Lazy loading
- [ ] Suspense
- [ ] Performance

---

## 9. Professional Development

- [ ] Folder architecture
- [ ] Testing
- [ ] Authentication
- [ ] Deployment

**Note:** Day 1 introduced a simple `src/components/` folder. Full folder architecture is still unchecked until we design a real project structure.

---

## Day-by-day log

Add a new block after every session. Keep it short: what we taught, which files changed, and what interns should practice.

### Day 1 — 23 Dec 2026

**Notes:** [`DAY-1.md`](./DAY-1.md)  
**Branch:** `day-1-react-setup-with-vite-react-tailwind`

**Taught**

- [x] Vite + React setup
- [x] Tailwind CSS
- [x] Components
- [x] JSX
- [x] Props
- [x] Parent-child rendering

**Built**

- `StudentCard` component
- Three student cards rendered from `App`

**Not taught yet**

- State / `useState` usage
- Events
- Everything from Day 2 onward on this roadmap

**Intern practice**

1. Add one more `StudentCard` with different props.
2. Create a new component and reuse it twice.
3. Explain in one sentence: what is the difference between a component and a prop?

### Day 2 — 23 Dec 2026

**Notes:** [`DAY-2.md`](./DAY-2.md)

**Taught**

- [x] State concept
- [x] useState syntax
- [x] Counter application
- [x] Events (`onClick`)
- [x] State with strings
- [x] State with booleans
- [ ] State with objects and arrays
- [ ] State and input fields
- [ ] Props vs State

**Built / explained**

- Why a normal variable does not re-render the UI
- `useState` counter
- Increase, Decrease, and Reset buttons
- Direct state update vs setter vs functional update
- String state: change student name
- Boolean state: show/hide password and dark mode toggle

**Intern practice**

1. Build the Like Button in [`DAY-2.md`](./DAY-2.md).
2. Keep Likes from going below `0`.
3. Rebuild the counter without looking at the notes.
4. Build the Student Profile Toggle from Part 2.

### Day 3 — planned

- [ ] State with objects and arrays
- [ ] State and input fields
- [ ] Props vs State

---

## How to update this tracker

After each class:

1. Tick every topic that was actually taught.
2. Update the progress snapshot counts.
3. Add a Day N log with files changed and practice tasks.
4. Update the “Current status” table in [`README.md`](./README.md).
5. Commit with a message like `docs: mark day 2 useState topics complete`.
