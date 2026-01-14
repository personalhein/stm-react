import { useState, useCallback } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import useLocalStorage from "./hooks/useLocalStorage";
import { fakeApi } from "./utils/fakeApi";
import { debounce } from "./utils/debounce";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [filter, setFilter] = useState("all");
  const [keyword, setKeyword] = useState("");

  const addTask = async (title) => {
    const newTask = {
      id: Date.now(),
      title,
      completed: false
    };

    await fakeApi(newTask);
    setTasks(prev => [...prev, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(prev =>
      prev.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleSearch = useCallback(
    debounce(value => setKeyword(value), 300),
    []
  );

  const filteredTasks = tasks
    .filter(t =>
      filter === "all"
        ? true
        : filter === "completed"
        ? t.completed
        : !t.completed
    )
    .filter(t => t.title.toLowerCase().includes(keyword.toLowerCase()));

  return (
    <div className="app">
      <h2>Smart Task Manager</h2>

      <TaskForm onAdd={addTask} onSearch={handleSearch} />

      <div className="filters">
        {["all", "active", "completed"].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={filter === f ? "active" : ""}
          >
            {f}
          </button>
        ))}
      </div>

      <TaskList
        tasks={filteredTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
    </div>
  );
}