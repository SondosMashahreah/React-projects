import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import TaskItem from "./TaskItem";

function CalendarView({ tasks, onToggle, onDelete }) {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const dateStr = (d) => d.toISOString().split("T")[0];

  const selectedTasks = tasks.filter(
    (t) => t.dueDate === dateStr(selectedDate)
  );

  const tileContent = ({ date, view }) => {
    if (view === "month") {
      const count = tasks.filter((t) => t.dueDate === dateStr(date)).length;
      if (count > 0) {
        return <div className="calendar-dot">{count}</div>;
      }
    }
    return null;
  };

  return (
    <div className="calendar-view">
      <div className="calendar-container">
        <Calendar
          onChange={setSelectedDate}
          value={selectedDate}
          tileContent={tileContent}
          locale="en-US"
          formatMonth={(locale, date) =>
            date.toLocaleString("en-US", { month: "long" })
          }
          formatShortWeekday={(locale, date) =>
            date.toLocaleString("en-US", { weekday: "short" })
          }
        />
      </div>
      <div className="calendar-tasks">
        <h3>
          Tasks for{" "}
          {selectedDate.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </h3>
        {selectedTasks.length === 0 ? (
          <div className="empty-state">No tasks for this day.</div>
        ) : (
          <div className="task-list-wrapper">
            {selectedTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CalendarView;