## Assignment 4 – Task Dashboard

**Files**

- `index.html` – Base HTML structure and script includes.
- `styles.css` – Minimal but modern styling for the dashboard and tasks.
- `taskManager.js` – Contains the `Task` and `TaskManager` ES6 classes and all immutable state updates.
- `api.js` – Simulated async API with `fetchTasks()` using `setTimeout` and Promises.
- `main.js` – Wires everything together: DOM manipulation, event handling, async loading, and rendering.

**How it works**

- Click the **Load Tasks** button to start loading.
- The app shows a loading message while `fetchTasks()` resolves after 1500 ms.
- Raw task objects are passed through `JSON.stringify` and `JSON.parse`, then converted into `Task` instances.
- `TaskManager` stores tasks immutably and exposes methods to set, add, remove, and toggle tasks.
- The list is rendered dynamically using `createElement`, `appendChild`, and event listeners for **Toggle** and **Delete** buttons.

**Challenges**

- Ensuring immutability: the `Task` class uses `Object.defineProperty` to make `id` read‑only and all `TaskManager` methods create new arrays instead of mutating the existing one.
- Keeping DOM rendering and state management clearly separated (pure state in `TaskManager`, side‑effects in `main.js`) while still using only vanilla JavaScript and simple global exposure instead of modules.


