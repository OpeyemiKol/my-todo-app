const todoUrl = "https://dummyjson.com/todos";

// Fetch all todos
export const fetchTodos = async () => {
  const res = await fetch(todoUrl);
  if (!res.ok) throw new Error("Error fetching todos");
  const data = await res.json();
  return data.todos;
};

// Fetch a single todo by ID
export const fetchTodosById = async (id) => {
  const res = await fetch(`${todoUrl}/${id}`);
  if (!res.ok) throw new Error("Error fetching todo by ID");
  return res.json();
};

// Create a new todo
export const createTodo = async (newTodo) => {
  const res = await fetch(`${todoUrl}/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newTodo),
  });
  if (!res.ok) throw new Error("Error creating todo");
  return res.json();
};

// Delete a todo by ID
export const deleteTodo = async (id) => {
  const res = await fetch(`${todoUrl}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Error deleting todo");
  return res.json();
};

// ✅ Update a todo by ID
export const updateTodo = async (id, updatedData) => {
  const res = await fetch(`${todoUrl}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedData),
  });
  if (!res.ok) throw new Error("Error updating todo");
  return res.json();
};
