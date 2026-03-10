import { useState } from "react";
import Sidebar from "./components/Sidebar";
import TodoList from "./components/TodoList";
import TodoInput from "./components/TodoInput";
import "./App.css";
import "./styles/layout.css";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "할 일 예시 1", completed: false },
    { id: 2, text: "할 일 예시 2", completed: false },
  ]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  return (
    <div className="app-container">
      <Sidebar todoCount={todos.length} />
      <div className="main-content">
        <h1 className="title">관리함</h1>
        <TodoList todos={todos} toggleTodo={toggleTodo} />
        <TodoInput addTodo={addTodo} />
      </div>
    </div>
  );
}

export default App;
