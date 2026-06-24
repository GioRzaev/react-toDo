import { useState, useEffect } from "react";

const initialTodos = [
  { id: 1, name: "Сделать зарядку", checked: false },
  { id: 2, name: "Позавтракать", checked: false },
  { id: 3, name: "Погулять с Баксом", checked: false },
];

export const useTodos = () => {
  const [todoList, setTodo] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : initialTodos;
  });

  const [nextId, setNextId] = useState(() => {
    const saved = localStorage.getItem("todos");
    if (!saved) return 4;
    const todos = JSON.parse(saved);
    return todos.length > 0 ? Math.max(...todos.map((t) => t.id)) + 1 : 4;
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoList));
  }, [todoList]);

  const addTodo = (name) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setTodo((prev) => [...prev, { id: nextId, name: trimmed, checked: false }]);
    setNextId((id) => id + 1);
  };

  const deleteTodo = (id) => setTodo((prev) => prev.filter((t) => t.id !== id));

  const toggleCheck = (id) =>
    setTodo((prev) =>
      prev.map((t) => (t.id === id ? { ...t, checked: !t.checked } : t)),
    );

  const editTodo = (id, name) =>
    setTodo((prev) => prev.map((t) => (t.id === id ? { ...t, name } : t)));

  return { todos: todoList, addTodo, deleteTodo, toggleCheck, editTodo };
};
