import TaskItem from "./TaskItem";

function TaskList({ tasks, onToggle, onDelete }) { 
     return (
    <section className="task-list">
      {tasks.map((task) => (
<TaskItem
  key={task.id}
  task={task}
  onToggle={onToggle}
  onDelete={onDelete}
/>
      ))}
    </section>
  );
}

export default TaskList;