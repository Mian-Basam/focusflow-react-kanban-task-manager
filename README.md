# FocusFlow – React Kanban Board & Task Manager with Drag and Drop

> **FocusFlow** is a fast, minimal **Kanban task manager built with React 19 and Vite**. Add tasks, drag them between **To Do → In Progress → Done**, search instantly, switch between dark and light mode, and keep everything saved in **localStorage**. It is built to show **React performance hooks** such as `useReducer`, `useMemo`, `useCallback`, `useTransition` and `useDeferredValue`.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![State](https://img.shields.io/badge/State-useReducer-purple)
![Drag & Drop](https://img.shields.io/badge/HTML5-Drag%20%26%20Drop-E34F26?logo=html5&logoColor=white)

---

## Table of Contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [State Management](#state-management)
- [Flow Diagram](#flow-diagram)
- [Performance Techniques](#performance-techniques)
- [Roadmap](#roadmap)
- [Author](#author)

---

## Overview

FocusFlow is a productivity dashboard and a hands-on reference for **modern React state management and rendering performance**. All task logic lives in a pure **reducer**. A **custom hook** (`useTasks`) wraps the reducer and handles persistence. The UI uses **concurrent rendering features** to keep typing smooth while it filters.

## Screenshots

<img src="screenshots/kanban-light.png" alt="FocusFlow React Kanban board with To Do, In Progress and Done columns" width="100%">
<p align="center"><sub>Kanban board with live stats (light theme)</sub></p>

<table>
  <tr>
    <td width="50%" align="center"><img src="screenshots/kanban-dark.png" alt="FocusFlow Kanban board in dark mode" width="100%"><br><sub>Dark mode</sub></td>
    <td width="50%" align="center"><img src="screenshots/search.png" alt="FocusFlow instant task search using useTransition and useDeferredValue" width="100%"><br><sub>Instant search with useTransition / useDeferredValue</sub></td>
  </tr>
</table>

## Features

| Feature | Description |
| --- | --- |
| ➕ **Add tasks** | Type a task and click **Add**; new tasks start in the *To Do* column |
| 🗂️ **Kanban board** | Three columns: `TODO`, `INPROGRESS`, `DONE` |
| 🖱️ **Drag and drop** | Move cards between columns with the native HTML5 Drag and Drop API |
| ✅ **Auto-complete** | Dropping a card into **Done** marks it `completed` |
| 🔎 **Instant search** | Filters tasks with `useTransition` and `useDeferredValue` |
| 📊 **Live stats** | Total and completed task counters |
| 🌗 **Dark / light theme** | The theme choice is saved in `localStorage` |
| 💾 **Persistence** | Tasks are saved to `localStorage` automatically |

## Tech Stack

- **React 19**: `useReducer`, `useMemo`, `useCallback`, `useTransition`, `useDeferredValue`, `memo`
- **Vite 8**: dev server and bundler
- **HTML5 Drag and Drop API**: no third-party drag-and-drop library
- **CSS**: custom styles with a dark-mode class switch
- **ESLint 9**

## Quick Start

### Prerequisites

- [Node.js](https://nodejs.org) **20.19+**
- npm

### Run with one command

```bash
git clone https://github.com/Mian-Basam/focusflow-react-kanban-task-manager.git
cd focusflow-react-kanban-task-manager
chmod +x run.sh
./run.sh
```

Then open **http://localhost:5173**.

| Command | What it does |
| --- | --- |
| `./run.sh` | Install dependencies if needed and start the dev server |
| `./run.sh build` | Production build in `dist/` |
| `./run.sh preview` | Build and serve the production bundle |
| `./run.sh lint` | Run ESLint |

### Or use npm directly

```bash
npm install
npm run dev
```

## Project Structure

```
focusflow-react-kanban-task-manager/
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
├── run.sh                      # One-command launcher
├── public/                     # Static assets
└── src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Layout, input, search, stats, theme toggle
    ├── App.css / index.css     # Styles, including the .dark theme
    ├── reducer/
    │   └── taskReducer.js      # Pure reducer: ADD, DELETE, TOGGLE, MOVE
    ├── hooks/
    │   └── useTasks.js         # useReducer + localStorage load/save + seed data
    └── components/
        ├── KanbanBoard.jsx     # Columns, drag start, drop handler
        └── TaskCard.jsx        # Memoized card with toggle/delete buttons (reusable)
```

## State Management

All task changes go through **one reducer**:

| Action | Payload | Effect |
| --- | --- | --- |
| `ADD` | `text` | Adds `{ id, text, completed: false, status: "todo" }` |
| `DELETE` | `id` | Removes the task |
| `TOGGLE` | `id` | Flips `completed` |
| `MOVE` | `{ id, status }` | Changes the column; sets `completed = status === "done"` |

`useTasks()` starts the reducer with a **lazy initializer**. It reads from `localStorage["tasks"]`, or uses three sample tasks if nothing is saved, and saves the state after every change.

## Flow Diagram

```mermaid
flowchart LR
    subgraph UI[App.jsx]
        I[Task input] -->|Add| D1[dispatch ADD]
        S[Search box] -->|startTransition| SS[setSearch]
        SS --> DV[useDeferredValue]
        DV --> F[useMemo: filteredTasks]
        T[Theme toggle] --> LS2[(localStorage: theme)]
    end

    subgraph Hook[useTasks hook]
        R[taskReducer] --> ST[tasks state]
        ST --> E[useEffect]
        E --> LS[(localStorage: tasks)]
    end

    subgraph Board[KanbanBoard.jsx]
        DS[onDragStart: set id] --> DR[onDrop on column]
        DR --> D2[dispatch MOVE]
    end

    D1 --> R
    D2 --> R
    ST --> F
    ST --> STATS[useMemo: stats]
    F --> Board
```

### Drag-and-Drop Sequence

```mermaid
sequenceDiagram
    participant U as User
    participant C as Kanban card
    participant Col as Target column
    participant R as taskReducer
    participant LS as localStorage

    U->>C: Drag card
    C->>C: dataTransfer.setData("id", task.id)
    U->>Col: Drop
    Col->>R: dispatch({type: "MOVE", payload: {id, status}})
    R-->>Col: New state (completed = status === "done")
    R->>LS: Saved by useEffect
```

## Performance Techniques

- **`useReducer`** keeps all update logic in one pure, testable function
- **`useCallback`** keeps handler references stable (`addTask`, `deleteTask`, `toggleTask`, `onDrop`)
- **`useMemo`** caches the filtered list and the stats
- **`useTransition`** marks search updates as non-urgent, so typing stays responsive
- **`useDeferredValue`** delays heavy filtering until React is idle
- **`React.memo`** on `TaskCard` skips re-renders when props haven't changed

## Roadmap

- [ ] Delete and edit actions on Kanban cards
- [ ] Due dates, priorities and labels
- [ ] Touch support for drag and drop on mobile
- [ ] Backend sync (Node.js, Express, MongoDB)

## Author

**Mian Basam**: [GitHub @Mian-Basam](https://github.com/Mian-Basam)

⭐ Star the repo if it helped you learn React state management!

---

**Keywords:** react kanban board, react task manager, drag and drop react, useReducer example, useTransition useDeferredValue, react performance optimization, react todo app, trello clone react, vite react project, react dark mode localStorage
