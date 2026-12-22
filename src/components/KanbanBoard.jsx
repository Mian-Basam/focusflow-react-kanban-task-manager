import { useCallback } from "react";

export default function KanbanBoard({ tasks, dispatch }) {
  const onDrop = useCallback((e, status) => {
    const id = Number(e.dataTransfer.getData("id"));
    dispatch({ type: "MOVE", payload: { id, status } });
  }, [dispatch]);

  const onDragStart = (e, id) => {
    e.dataTransfer.setData("id", id);
  };

  const columns = ["todo", "inprogress", "done"];

  return (
    <div className="kanban">
      {columns.map((col) => (
        <div
          key={col}
          className="kanban-column"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => onDrop(e, col)}
        >
          <h3>{col.toUpperCase()}</h3>

          {tasks
            .filter((t) => t.status === col)
            .map((task) => (
              <div
                key={task.id}
                draggable
                onDragStart={(e) => onDragStart(e, task.id)}
                className="kanban-card"
              >
                {task.text}
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}