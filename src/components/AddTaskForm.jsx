import { useState } from "react";

function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) {
      return;
    }

    onAdd(title);

    setTitle("");
  }

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What needs to be done?"
      />

      <button type="submit">
        Add Task
      </button>
    </form>
  );
}

export default AddTaskForm;