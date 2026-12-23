# Intern Training — React

This repository is the working project for React intern training.  
We build one app together, session by session, and track every topic on the roadmap.

- **App:** [`my-app/`](./my-app) (React + Vite + Tailwind CSS)
- **Roadmap tracker:** [`ROADMAP.md`](./ROADMAP.md)
- **GitHub:** [umar9991/intern-training](https://github.com/umar9991/intern-training)

Use `ROADMAP.md` as the source of truth. After each session, tick what we covered and add a short day note.

---

## Current status

| Item | Status |
| --- | --- |
| Training day | Day 1 |
| Branch | `day-1-react-setup-with-vite-react-tailwind` |
| Stack | React 19, Vite, Tailwind CSS 4 |
| Last updated | 23 Dec 2026 |

**Covered so far:** project setup, Tailwind, components, JSX, props, and a first parent → child example.

**Next session:** state, `useState`, events, and a counter.

Full checklist: [ROADMAP.md](./ROADMAP.md)

---

## What we built on Day 1

We created a Vite React app, added Tailwind CSS, and replaced the starter screen with reusable student cards.

1. Scaffolded the app with Vite + React.
2. Installed and wired Tailwind CSS (`@tailwindcss/vite`).
3. Created a `StudentCard` component in `my-app/src/components/`.
4. Used **JSX** to render name, age, and city.
5. Passed data with **props** from `App` to `StudentCard`.
6. Rendered the same component three times with different values (John, Jane, Jim).

That is the parent → child pattern: `App` owns the data, `StudentCard` only displays it.

```jsx
<StudentCard name="John" age="20" city="New York" />
```

`useState` is imported in `StudentCard.jsx`, but state is **not used yet**. We will cover that next.

---

## Project structure

```text
react-for-interns/
├── README.md                 ← you are here
├── ROADMAP.md                ← topic tracker (tick after each class)
└── my-app/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx          ← React entry
        ├── App.jsx           ← parent component
        ├── index.css         ← Tailwind import
        └── components/
            └── StudentCard.jsx
```

---

## How to run the app

You need [Node.js](https://nodejs.org/) installed.

```bash
cd my-app
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

Other scripts:

```bash
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # ESLint
```

---

## How interns should use this repo

1. Pull the latest code before class.
2. Follow along in `my-app/`.
3. After class, open [`ROADMAP.md`](./ROADMAP.md) and review the ticked topics.
4. Rebuild the day’s example yourself without looking at the solution.
5. Ask questions on anything still marked `[ ]`.

---

## Roadmap (summary)

Tick details live in [`ROADMAP.md`](./ROADMAP.md).

| # | Module | Status |
| --- | --- | --- |
| 0 | Project setup (Vite, React, Tailwind, Git) | Done |
| 1 | React Fundamentals — Components, JSX, Props, State, Events | In progress |
| 2 | React Hooks — `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback` | Not started |
| 3 | Component Communication — parent-child, lifting state, prop drilling | In progress |
| 4 | Forms & Event Handling | Not started |
| 5 | React Router | Not started |
| 6 | API Integration | Not started |
| 7 | State Management — Context, Redux Toolkit, Zustand | Not started |
| 8 | Advanced React | Not started |
| 9 | Professional Development | Not started |

---

## Session log

### Day 1 — React setup, Tailwind, components, JSX, props

- Created the Vite + React project.
- Added Tailwind CSS.
- Learned what a component is and how JSX works.
- Built `StudentCard` and passed `name`, `age`, and `city` as props.
- Rendered multiple cards from `App`.
- Started Git and created branch `day-1-react-setup-with-vite-react-tailwind`.

**Practice before Day 2**

- Add a fourth student card with your own values.
- Create a second component, for example `TeacherCard`, and render it from `App`.
- Change the Tailwind classes on the card and see what updates.
