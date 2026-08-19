function TaskItem({ task, onToggle, onDelete }) {
  const priorityLabel = {
    low: "Low",
    medium: "Medium",
    high: "High"
  };

  return (
    <div className="task-item">
      <button
        className={`complete-button ${task.completed ? "completed" : ""}`}
        onClick={() => onToggle(task.id)}
        aria-label="Complete task"
      >
        {task.completed && "✓"}
      </button>

      <div className="task-info">
        <span className={`task-title ${task.completed ? "completed" : ""}`}>
          {task.title}
        </span>
        {task.description && <span className="task-desc">{task.description}</span>}
        <div className="task-meta">
          {task.priority && (
            <span className={`task-priority priority-${task.priority}`}>
              {priorityLabel[task.priority]}
            </span>
          )}
          {task.dueDate && <span className="task-due"> {task.dueDate}</span>}
        </div>
      </div>

      <button
        className="delete-button"
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
      >
        ×
      </button>
    </div>
  );
}

export default TaskItem;