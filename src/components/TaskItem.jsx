function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="task-item">
      <button
        className={`complete-button ${
          task.completed ? "completed" : ""
        }`}
        onClick={() => onToggle(task.id)}
        aria-label="Complete task"
      >
        {task.completed && "✓"}
      </button>

      <span
        className={`task-title ${
          task.completed ? "completed" : ""
        }`}
      >
        {task.title}
      </span>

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