import React from "react";

function TodoItem({ todo, toggleComplete, removeTodo }) {
  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "0.5rem",
        background: "#f3f4f6",
        padding: "0.5rem 1rem",
        borderRadius: "6px",
        cursor: "pointer",
        transition: "background 0.2s ease-in-out",
      }}
    >
      <span
        onClick={() => toggleComplete(todo.id)}
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          color: todo.completed ? "#6b7280" : "#111827", // ✅ readable gray
          fontWeight: 500,
        }}
      >
        {todo.text}
      </span>

      <button
        onClick={() => removeTodo(todo.id)}
        style={{
          background: "red",
          color: "white",
          border: "none",
          borderRadius: "4px",
          padding: "0 0.5rem",
          cursor: "pointer",
        }}
      >
        X
      </button>
    </li>
  );
}

export default TodoItem;