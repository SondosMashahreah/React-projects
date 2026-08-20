import { Routes, Route, Navigate } from "react-router-dom";
import TodoPage from "./pages/TodoPage";
import CalendarPage from "./pages/CalendarPage";
import Header from "./components/Header/Header";
import "./App.css";
import "./components/Header/Header.css";

function App() {
  return (
    <main className="app">
      <div className="todo-container">

        <Header />

        <div className="todo-content">
          <Routes>
            <Route path="/todos" element={<TodoPage />} />
            <Route path="/calendar" element={<CalendarPage />} />

            <Route
              path="*"
              element={<Navigate to="/todos" replace />}
            />
          </Routes>
        </div>

      </div>
    </main>
  );
}

export default App;