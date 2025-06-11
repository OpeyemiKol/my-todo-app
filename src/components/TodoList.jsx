import TodoItem from "./TodoItem";

const TodoList = ({ todos, onDelete }) => {
  return (
    <ul className="mt-6 space-y-4">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onDelete={onDelete} />
      ))}
    </ul>
  );
};

export default TodoList;
