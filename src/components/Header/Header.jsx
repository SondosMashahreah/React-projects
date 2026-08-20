import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTasks } from "../../context/TaskContext";

function Header({ onOpenModal }) {
  const [isOpen, setIsOpen] = useState(false);

  const { tasks, resetTasks } = useTasks();

  const location = useLocation();

  const isCalendar = location.pathname === "/calendar";

  function handleReset() {
    if (tasks.length === 0) {
      window.alert("There is no task to delete.");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete all tasks?"
    );

    if (confirmed) {
      resetTasks();
      setIsOpen(false);
    }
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
    {isCalendar ? (
      <Link to="/todos" onClick={() => setIsOpen(false)}>
        List
      </Link>
    ) : (
      <Link to="/calendar" onClick={() => setIsOpen(false)}>
        Calendar
      </Link>
    )}

    <button onClick={handleReset}>
      Reset Database
    </button>
  </div>
)}
      </div>
    </header>
  );
}

export default Header;