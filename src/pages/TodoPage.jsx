import { useState } from "react";
import { useTasks } from "../context/TaskContext";
import TaskList from "../components/TaskList";
import FullAddTaskModal from "../components/FullAddTaskModal";

function TodoPage() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="section-header">
        <h2 className="section-title">All Tasks</h2>

        <button
          className="add-full-btn"
          onClick={() => setShowModal(true)}
        >
          + Add Task
        </button>
      </div>

      <TaskList
        tasks={tasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />

      <FullAddTaskModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onAdd={addTask}
      />
    </>
  );
}

export default TodoPage;