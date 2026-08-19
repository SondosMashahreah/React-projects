import { useEffect, useState } from "react";
import TaskList from "./components/TaskList";
import Header from "./components/Header/Header";
import CalendarView from "./components/CalendarView";
import FullAddTaskModal from "./components/FullAddTaskModal";
import "./App.css";
import "./components/Header/Header.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask({ title, description, priority, dueDate }) {
    const newTask = {
      id: Date.now() + Math.random(),
      title,
      description: description || null,
      priority,
      dueDate,
      completed: false,
    };
    setTasks((prev) => [...prev, newTask]);
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  function resetTasks() {
    setTasks([]);
  }

  const [view, setView] = useState("list");
  const [showModal, setShowModal] = useState(false);

  return (
    <main className="app">
      <div className="todo-container">
        <Header
          tasks={tasks}
          onReset={resetTasks}
          view={view}
          setView={setView}
          onOpenModal={() => setShowModal(true)}
        />

        <div className="todo-content">
          {view === "list" ? (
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
            </>
          ) : (
            <CalendarView
              tasks={tasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          )}
        </div>
      </div>

      <FullAddTaskModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onAdd={addTask}
      />
    </main>
  );
}

export default App;