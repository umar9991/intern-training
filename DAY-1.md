# Day 1 — React Components, JSX, and Props

**Date:** 23 Dec 2026  
**Topic:** Project setup, components, JSX, and props  
**Next day:** [Day 2 — State and `useState`](./DAY-2.md)

Day 1 covers React Fundamentals Lessons 1 to 3. We set up the project, learned how UI is split into components, wrote JSX, and passed data with props.

---

## Learning sequence

- [x] Vite + React project setup
- [x] Tailwind CSS
- [x] Components
- [x] JSX
- [x] Props
- [x] Parent-child rendering

---

## Project setup

Create and run the app:

```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm install tailwindcss @tailwindcss/vite
npm run dev
```

Tailwind is connected in two places:

- `vite.config.js` uses the `@tailwindcss/vite` plugin
- `src/index.css` contains `@import "tailwindcss";`

Open the local URL Vite prints (usually `http://localhost:5173`).

---

# Lesson 1: React Components

## 1. What is a component?

In React, a **component** is a reusable piece of UI.

Example: if you are building a website, these can all be separate components:

- Navbar
- Sidebar
- Header
- Profile Card
- Footer

Simple example: suppose your website has 10 student cards. Instead of writing the same HTML 10 times, you create one component and reuse it 10 times.

## 2. Create your first React component

Open `src/App.jsx` in the Vite project.

Replace the existing code with:

```jsx
function App() {
  return (
    <div>
      <h1>Hello React!</h1>
      <p>My first React component.</p>
    </div>
  )
}

export default App
```

Run:

```bash
npm run dev
```

Browser output:

```text
Hello React!
My first React component.
```

Congratulations. You created your first React component.

## 3. Understand the code

```jsx
function App() {
```

This creates a JavaScript function named `App`.

```jsx
return (
  <div>
    <h1>Hello React!</h1>
    <p>My first React component.</p>
  </div>
)
```

The component returns **JSX**, which describes the UI.

```jsx
export default App
```

This means we can import the component in other files.

For example:

```jsx
import App from './App.jsx'
```

This already happens in `main.jsx`.

## 4. Create a reusable component

Create a `components` folder inside `src`.

Project structure:

```text
src/
│
├── components/
│   └── StudentCard.jsx
│
├── App.jsx
├── index.css
└── main.jsx
```

### `StudentCard.jsx`

```jsx
function StudentCard() {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md">
      <h2 className="text-xl font-bold">
        Umar Ahmad
      </h2>

      <p className="text-gray-500">
        Software Engineering Student
      </p>

      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg mt-3">
        View Profile
      </button>
    </div>
  )
}

export default StudentCard
```

Import it in `App.jsx`:

```jsx
import StudentCard from './components/StudentCard'

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-6">
        Students
      </h1>

      <StudentCard />
      <StudentCard />
      <StudentCard />
    </div>
  )
}

export default App
```

### Browser output

```text
Students

Umar Ahmad
Software Engineering Student
View Profile

Umar Ahmad
Software Engineering Student
View Profile

Umar Ahmad
Software Engineering Student
View Profile
```

We created one component and reused it 3 times.

## 5. Three important component rules

1. A component name must start with a capital letter (`StudentCard`).
2. A component returns JSX.
3. Export a component so it can be reused in another file.

## 6. Practice task

Create a `ProductCard.jsx` component.

### Requirements

- Product name: iPhone 17 Pro
- Price: Rs. 450,000
- Description: Latest Apple smartphone.
- An **Add to Cart** button
- Style it with Tailwind CSS

### Starter structure

```jsx
function ProductCard() {
  return (
    <div>
      {/* Your code here */}
    </div>
  )
}

export default ProductCard
```

### Quick knowledge check

**Why is the component named `StudentCard`, not `studentCard`?**

- React components are written in PascalCase.
- React only accepts uppercase names.
- This is a CSS requirement.

**Answer:** React components are written in PascalCase.

React treats lowercase names as HTML tags. `studentCard` would be treated like a normal HTML element, not a React component.

**Next lesson:** JSX — how JavaScript and HTML-like syntax are used together in React.

Write `ProductCard` yourself first, then move on to JSX.

---

# Lesson 2: JSX (JavaScript XML)

## 1. What is JSX?

JSX stands for **JavaScript XML**.

JSX is a syntax extension that lets us write HTML-like code inside JavaScript.

Example:

```jsx
function App() {
  return (
    <div>
      <h1>Hello React</h1>
      <p>Learning JSX</p>
    </div>
  )
}
```

Here we are writing HTML-like syntax inside a JavaScript function. That is JSX.

**Important:** JSX is not actual HTML. It is JavaScript syntax that React tooling transforms into JavaScript.

## 2. How do we use JavaScript in JSX?

Use curly brackets `{}` to write JavaScript expressions.

### `App.jsx`

```jsx
function App() {

  const name = "Umar"
  const age = 22

  return (
    <div>
      <h1>Hello {name}</h1>
      <p>My age is {age}</p>
      <p>Next year I will be {age + 1}</p>
    </div>
  )
}

export default App
```

Output:

```text
Hello Umar
My age is 22
Next year I will be 23
```

Understand this:

- `{name}` shows the JavaScript variable value
- `{age}` shows the age
- `{age + 1}` calculates a JavaScript expression

## 3. Differences between HTML and JSX

Some HTML attributes are different in JSX.

| HTML | JSX | Purpose |
| --- | --- | --- |
| `class` | `className` | CSS classes |
| `for` | `htmlFor` | Label association |
| `onclick` | `onClick` | Click event |
| `tabindex` | `tabIndex` | Keyboard navigation |
| `style="color:red"` | `style={{ color: "red" }}` | Inline styling |

Example:

```jsx
function App() {
  return (
    <div className="container">
      <h1 className="text-blue-600">
        Hello React
      </h1>

      <button
        onClick={() => alert("Hello Umar")}
      >
        Click Me
      </button>
    </div>
  )
}

export default App
```

## 4. Inline styling in JSX

In React, inline styling is written as a JavaScript object.

```jsx
function App() {

  const headingStyle = {
    color: "blue",
    fontSize: "30px",
    backgroundColor: "lightgray",
    padding: "20px"
  }

  return (
    <div>
      <h1 style={headingStyle}>
        Welcome to React
      </h1>
    </div>
  )
}

export default App
```

Notice:

- CSS properties are written in camelCase
- `background-color` becomes `backgroundColor`
- `font-size` becomes `fontSize`
- The inline style value is a JavaScript object

## 5. Conditions in JSX

You can use a ternary operator inside JSX.

```jsx
function App() {

  const isLoggedIn = true

  return (
    <div>
      <h1>
        {isLoggedIn ? "Welcome Back!" : "Please Login"}
      </h1>
    </div>
  )
}

export default App
```

Output:

```text
Welcome Back!
```

## 6. Arrays and expressions in JSX

```jsx
function App() {

  const skills = ["React", "Node.js", "Python"]

  return (
    <div>
      <h1>My Skills</h1>

      <p>{skills[0]}</p>
      <p>{skills[1]}</p>
      <p>{skills[2]}</p>
    </div>
  )
}

export default App
```

Output:

```text
React
Node.js
Python
```

In a later lesson we will use `map()` to render this dynamically.

## 7. Important JSX rules

1. JSX generally needs one parent element.
2. Use `className` instead of `class`.
3. Write JavaScript expressions inside `{}`.
4. Self-closing tags must be closed, for example `<img />`.
5. JSX attributes follow camelCase in most cases.

If you need multiple parent elements, use a Fragment:

```jsx
function App() {
  return (
    <>
      <h1>Hello</h1>
      <p>Welcome to React</p>
    </>
  )
}
```

## Practice task

Create a `Profile.jsx` component.

### Requirements

- Name variable
- Age variable
- Skills array
- Profile heading
- Calculate age with a JavaScript expression (`age + 1`)
- Display skills individually for now
- Use Tailwind CSS

### Knowledge check

**What do we use in JSX to display a JavaScript variable value?**

- Square brackets `[ ]`
- Curly brackets `{ }`
- Parentheses `( )`

**Answer:** Curly brackets `{ }`

**Next:** Lesson 3 — Props

We will learn how to pass dynamic data from one component to another.

---

# Lesson 3: Props in React

## 1. What are props?

**Props** stands for **Properties**.

In React, props are used to pass data from one component to another.

Simple example: suppose you are building a website that shows 3 student cards.

Each student has:

- A different name
- A different age
- A different department

You do not need a separate component for each student. Create one component and pass different data through props.

## 2. Component without props

### `StudentCard.jsx`

```jsx
function StudentCard() {
  return (
    <div>
      <h2>Umar Ahmad</h2>
      <p>Age: 22</p>
      <p>Department: Computer Science</p>
    </div>
  )
}

export default StudentCard
```

**Problem:** if there are 10 students, you would need 10 components, or you would keep changing hardcoded data in the same component.

## 3. Component with props

Update `StudentCard.jsx`:

```jsx
function StudentCard(props) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md">
      <h2 className="text-xl font-bold">
        {props.name}
      </h2>

      <p>Age: {props.age}</p>

      <p>Department: {props.department}</p>
    </div>
  )
}

export default StudentCard
```

Here `props` is an object. It contains the data coming from the parent component.

Now in `App.jsx`:

```jsx
import StudentCard from './components/StudentCard'

function App() {
  return (
    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-6">
        Students List
      </h1>

      <StudentCard
        name="Umar Ahmad"
        age={22}
        department="Computer Science"
      />

      <StudentCard
        name="Ali Ahmed"
        age={23}
        department="Software Engineering"
      />

      <StudentCard
        name="Ahmed Khan"
        age={21}
        department="Artificial Intelligence"
      />

    </div>
  )
}

export default App
```

## 4. Browser output

```text
Students List

Umar Ahmad
Age: 22
Department: Computer Science

Ali Ahmed
Age: 23
Department: Software Engineering

Ahmed Khan
Age: 21
Department: Artificial Intelligence
```

We used one `StudentCard` component, but each card shows different data.

## 5. Props destructuring

Professional React code often uses props destructuring.

Instead of:

```jsx
function StudentCard(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>{props.age}</p>
    </div>
  )
}
```

We can write:

```jsx
function StudentCard({ name, age, department }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{age}</p>
      <p>{department}</p>
    </div>
  )
}

export default StudentCard
```

Here `{ name, age, department }` extracts values directly from the props object.

**Recommendation:** learn destructuring and use it in projects. The code is cleaner.

## 6. Important props rules

1. Props are passed from parent to child.
2. Props are read-only. A child component cannot directly modify props.
3. Props can pass any JavaScript value: strings, numbers, arrays, objects, functions, and components.
4. Props make a component reusable.

### Bonus: default props

If the parent does not pass a value, you can use a default value.

```jsx
function StudentCard({ name = "Unknown Student", age = 18 }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{age}</p>
    </div>
  )
}
```

## 7. Practice task

Create a `ProductCard.jsx` component.

### Requirements

- Product name
- Product price
- Product category
- Product description
- An **Add to Cart** button

Pass 3 different products from `App.jsx` using props.

### Example data

| Product | Price | Category |
| --- | ---: | --- |
| iPhone 17 Pro | 450000 | Mobile |
| MacBook Air | 350000 | Laptop |
| AirPods Pro | 75000 | Accessories |

## 8. Knowledge check

**Can we directly modify props in React?**

- Yes, we can modify them in the child component.
- No, props are read-only.
- Only when using `useState`.

**Answer:** No, props are read-only.

---

## What we built in this repo

The current Day 1 app uses the same ideas with a simpler card:

- `my-app/src/components/StudentCard.jsx` — child component that receives props
- `my-app/src/App.jsx` — parent that renders 3 student cards

```jsx
<StudentCard name="John" age="20" city="New York" />
<StudentCard name="Jane" age="21" city="Los Angeles" />
<StudentCard name="Jim" age="22" city="Chicago" />
```

That is parent → child communication: `App` owns the data, `StudentCard` only displays it.

---

## Next lesson

**Lesson 4: State and `useState`**

Full notes: [`DAY-2.md`](./DAY-2.md)

This is where React starts managing and updating data inside a component, such as a counter, login status, shopping cart, and forms.
