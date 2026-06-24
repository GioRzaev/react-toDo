// src/App.js
import "./App.css";
import { useState } from "react";
import { Todo } from "./Components/Todo";
import { useTodos } from "./useTodos";

const App = () => {
  const { todos, addTodo, deleteTodo, toggleCheck, editTodo } = useTodos();
  const [inputValue, setInputValue] = useState("");

  const inputHandler = (e) => setInputValue(e.target.value);

  const addTodoHandler = () => {
    addTodo(inputValue);
    setInputValue("");
  };

  return (
    <div className="App">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          addTodoHandler();
        }}
        className="todo-form"
      >
        <input
          className="todo-input"
          type="text"
          value={inputValue}
          onChange={inputHandler}
          placeholder="Новая задача…"
          aria-label="Введите название задачи"
        />
        <button className="todo-btn" type="submit">
          Добавить
        </button>
      </form>

      <div className="todo-list">
        {todos.map((todo) => (
          <Todo
            key={todo.id}
            todo={todo}
            onDelete={() => deleteTodo(todo.id)}
            onToggle={() => toggleCheck(todo.id)}
            onEdit={(name) => editTodo(todo.id, name)}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
