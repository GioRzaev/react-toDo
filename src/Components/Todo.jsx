// src/Components/Todo.jsx
import { useState } from "react";

export const Todo = ({ todo, onDelete, onToggle, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.name);

  if (isEditing) {
    return (
      <div className="todo-edit-mode">
        <input
          className="edit-input"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          autoFocus
        />
        <div className="edit-actions">
          <button
            className="btn-ok"
            onClick={() => {
              onEdit(editValue.trim());
              setIsEditing(false);
            }}
          >
            OK
          </button>
          <button className="btn-cancel" onClick={() => setIsEditing(false)}>
            Отмена
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="todo-item">
      <span
        className={`todo-text ${todo.checked ? "completed" : ""}`}
        onClick={onToggle}
      >
        {todo.name}
      </span>
      <div className="todo-item-actions">
        <button
          className="todo-action-btn btn-edit"
          onClick={() => setIsEditing(true)}
          aria-label="Редактировать задачу"
        >
          Редактировать
        </button>
        <button
          className="todo-action-btn btn-delete"
          onClick={onDelete}
          aria-label="Удалить задачу"
        >
          Удалить
        </button>
      </div>
    </div>
  );
};
