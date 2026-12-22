import {
  useState,
  useMemo,
  useCallback,
  useTransition,
  useDeferredValue,
  useEffect,
} from "react";

import useTasks from "./hooks/useTasks";
import KanbanBoard from "./components/KanbanBoard";
import "./index.css";

export default function App() {
  const { tasks, dispatch } = useTasks();

  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const [isPending, startTransition] = useTransition();
  const deferredSearch = useDeferredValue(search);

  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  // ADD
  const addTask = useCallback(() => {
    if (!input.trim()) return;
    dispatch({ type: "ADD", payload: input });
    setInput("");
  }, [input, dispatch]);

  // DELETE
  const deleteTask = useCallback((id) => {
    dispatch({ type: "DELETE", payload: id });
  }, [dispatch]);

  // TOGGLE
  const toggleTask = useCallback((id) => {
    dispatch({ type: "TOGGLE", payload: id });
  }, [dispatch]);

  // FILTER
  const filteredTasks = useMemo(() => {
    return tasks.filter((t) =>
      t.text.toLowerCase().includes(deferredSearch.toLowerCase())
    );
  }, [tasks, deferredSearch]);

  // STATS
  const stats = useMemo(() => {
    return {
      total: tasks.length,
      completed: tasks.filter((t) => t.completed).length,
    };
  }, [tasks]);

  return (
    <div className={dark ? "app dark" : "app"}>
      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>FocusFlow</h2>
        <button onClick={() => setDark(!dark)}>
          {dark ? "Light" : "Dark"}
        </button>
      </div>

      {/* MAIN */}
      <div className="main">
        <div className="header">
          <h3>Dashboard</h3>
        </div>

        <div className="content">
          {/* INPUT */}
          <div className="input-box">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="New task..."
            />
            <button onClick={addTask}>Add</button>
          </div>

          {/* SEARCH */}
          <input
            className="search"
            placeholder="Search..."
            onChange={(e) =>
              startTransition(() => setSearch(e.target.value))
            }
          />

          {isPending && <p>Filtering...</p>}

          {/* STATS */}
          <div className="stats">
            <div>Total: {stats.total}</div>
            <div>Completed: {stats.completed}</div>
          </div>

          {/* KANBAN */}
          <KanbanBoard tasks={filteredTasks} dispatch={dispatch} />
        </div>
      </div>
    </div>
  );
}