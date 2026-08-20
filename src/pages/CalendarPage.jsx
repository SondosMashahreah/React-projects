import { useTasks } from "../context/TaskContext";
import CalendarView from "../components/CalendarView";

function CalendarPage() {
  const { tasks, toggleTask, deleteTask } = useTasks();

  return (
    <CalendarView
      tasks={tasks}
      onToggle={toggleTask}
      onDelete={deleteTask}
    />
  );
}

export default CalendarPage;