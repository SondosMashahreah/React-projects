import { useState } from "react";

function Header({ tasks, onReset }) {
  const [isOpen, setIsOpen] = useState(false);

  function handleReset() {
    if (tasks.length === 0) {
      window.alert("There is no task to delete.");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete all tasks?"
    );

    if (confirmed) {
      onReset();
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
            <button onClick={handleReset}>
              Reset Database
            </button>

            <button>
              Calendar
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;