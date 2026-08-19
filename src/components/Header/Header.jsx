import { useState } from "react";

function Header({ tasks, onReset, view, setView, onOpenModal }) {
  const [isOpen, setIsOpen] = useState(false);

  function handleReset() {
    if (tasks.length === 0) {
      window.alert("There is no task to delete.");
      return;
    }
    const confirmed = window.confirm("Are you sure you want to delete all tasks?");
    if (confirmed) {
      onReset();
      setIsOpen(false);
    }
  }

  function handleCalendar() {
    setView(view === "list" ? "calendar" : "list");
    setIsOpen(false);
  }

  function handleAddTask() {
    onOpenModal();
    setIsOpen(false);
  }

  return (
    <header className="header">
      <h1>To Do List</h1>

      <div className="menu">
        <button
          className="menu-button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Open menu"
        >
          ⋮
        </button>

        {isOpen && (
          <div className="dropdown">
            <button onClick={handleAddTask}>+ Add Task</button>
            <button onClick={handleCalendar}>
              {view === "list" ? "Calendar" : "List"}
            </button>
            <button onClick={handleReset}>Reset Database</button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;