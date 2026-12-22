import { memo } from "react";

const TaskCard = memo(({ task, onToggle, onDelete }) => {
  return (
    <div className="card">
      <span className={task.completed ? "done" : ""}>
        {task.text}
      </span>

      <div>
        <button onClick={() => onToggle(task.id)}>✔</button>
        <button onClick={() => onDelete(task.id)}>🗑</button>
      </div>
    </div>
  );
});

export default TaskCard;