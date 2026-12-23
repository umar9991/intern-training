# Intern Training — React

This repository is the working project for React intern training.  
Lesson notes live in day files. Progress is tracked on the roadmap.

- **App:** [`my-app/`](./my-app) (React + Vite + Tailwind CSS)
- **Roadmap tracker:** [`ROADMAP.md`](./ROADMAP.md)
- **Day 1 notes:** [`DAY-1.md`](./DAY-1.md)
- **Day 2 notes:** [`DAY-2.md`](./DAY-2.md)
- **GitHub:** [umar9991/intern-training](https://github.com/umar9991/intern-training)

Use [`ROADMAP.md`](./ROADMAP.md) as the source of truth. After each session, tick what we covered.

---

## Current status

| Item | Status |
| --- | --- |
| Training day | Day 2 |
| Branch | `day-1-react-setup-with-vite-react-tailwind` |
| Stack | React 19, Vite, Tailwind CSS 4 |
| Last updated | 23 Dec 2026 |

**Covered so far:** project setup, Tailwind, components, JSX, props, parent → child, state, `useState`, events, counter, strings, and booleans.

**Next session:** state with objects/arrays, input fields, and props vs state.

---

## Lesson notes

| Day | File | Topics |
| --- | --- | --- |
| Day 1 | [`DAY-1.md`](./DAY-1.md) | Components, JSX, Props |
| Day 2 | [`DAY-2.md`](./DAY-2.md) | State, `useState`, counter, strings, booleans |

---

## Project structure

```text
react-for-interns/
├── README.md                 ← you are here
├── ROADMAP.md                ← topic tracker
├── DAY-1.md                  ← Day 1 lesson notes
├── DAY-2.md                  ← Day 2 lesson notes
└── my-app/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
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

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

---

## How interns should use this repo

1. Pull the latest code before class.
2. Follow along in `my-app/`.
3. Read the day file for that session (`DAY-1.md`, `DAY-2.md`, ...).
4. After class, open [`ROADMAP.md`](./ROADMAP.md) and review the ticked topics.
5. Rebuild the day’s example yourself without looking at the solution.
6. Ask questions on anything still marked `[ ]`.

---

## Roadmap (summary)

Tick details live in [`ROADMAP.md`](./ROADMAP.md).

| # | Module | Status |
| --- | --- | --- |
| 0 | Project setup (Vite, React, Tailwind, Git) | Done |
| 1 | React Fundamentals — Components, JSX, Props, State, Events | Done |
| 2 | React Hooks — `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback` | In progress |
| 3 | Component Communication — parent-child, lifting state, prop drilling | In progress |
| 4 | Forms & Event Handling | Not started |
| 5 | React Router | Not started |
| 6 | API Integration | Not started |
| 7 | State Management — Context, Redux Toolkit, Zustand | Not started |
| 8 | Advanced React | Not started |
| 9 | Professional Development | Not started |
