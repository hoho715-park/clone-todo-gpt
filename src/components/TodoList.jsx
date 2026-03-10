import TodoItem from "./TodoItem";
import "../styles/todo.css";

function TodoList({ todos, toggleTodo }) {
  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} toggleTodo={toggleTodo} />
      ))}
    </div>
  );
}

export default TodoList;
