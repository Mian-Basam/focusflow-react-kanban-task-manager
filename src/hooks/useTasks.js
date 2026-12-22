import { useReducer, useEffect } from "react";
import { taskReducer } from "../reducer/taskReducer";

const initialTasks = [
  {
    id: 1,
    text: "Build dashboard UI",
    completed: false,
    status: "todo",
  },
  {
    id: 2,
    text: "Optimize performance",
    completed: false,
    status: "inprogress",
  },
  {
    id: 3,
    text: "Deploy app",
    completed: true,
    status: "done",
  },
];

export default function useTasks() {
  const [tasks, dispatch] = useReducer(
    taskReducer,
    [],
    () => {
      const saved = localStorage.getItem("tasks");
      return saved ? JSON.parse(saved) : initialTasks;
    }
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return { tasks, dispatch };
}