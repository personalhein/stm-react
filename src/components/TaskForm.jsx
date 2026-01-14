import { useState } from "react";

export default function TaskForm({ onAdd, onSearch }) {
  const [value, setValue] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    onAdd(value);
    setValue("");
  };

  return (
    <>
      <form onSubmit={submit}>
        <input
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder="Add task"
        />
        <button>Add</button>
      </form>

      <input className="searchbox"
        placeholder="Search..."
        onChange={e => onSearch(e.target.value)}
      />
    </>
  );
}