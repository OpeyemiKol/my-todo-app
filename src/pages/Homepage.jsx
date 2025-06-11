import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchTodos, deleteTodo } from "../api/todos";
import { useState } from "react";
import Pagination from "../components/Pagination";
import AddTodoModal from "../components/AddTodoModal";
import TodoHeader from "../components/TodoHeader";
import TodoFilters from "../components/TodoFilters";
import TodoList from "../components/TodoList";

function Homepage() {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const itemsPerPage = 10;

  const {
    data: todos = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });

  const { mutate: deleteMutate } = useMutation({
    mutationFn: async (id) => {
      const todo = queryClient
        .getQueryData(["todos"])
        ?.find((t) => t.id === id);
      if (todo?.__temp) return null;
      return deleteTodo(id);
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries(["todos"]);
      const previousTodos = queryClient.getQueryData(["todos"]);
      queryClient.setQueryData(["todos"], (old) =>
        old.filter((todo) => todo.id !== id)
      );
      return { previousTodos };
    },
    onError: (_err, _id, context) => {
      queryClient.setQueryData(["todos"], context.previousTodos);
      alert("Failed to delete todo. Rolled back.");
    },
  });

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.todo
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "completed" && todo.completed) ||
      (statusFilter === "pending" && !todo.completed);
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredTodos.length / itemsPerPage);
  const currentTodos = filteredTodos.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (isLoading)
    return (
      <div className="text-center p-40 text-blue-800 text-2xl">
        Loading todos...
      </div>
    );
  if (isError)
    return (
      <div className="text-center p-40 text-red-600 text-xl">
        Error: {error.message}
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <TodoHeader />

      {/* ✅ Add Todo Button - Positioned nicely under header */}
      <div className="flex justify-center mt-4 mb-8">
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md shadow-md transition font-semibold"
        >
          Add Todo
        </button>
      </div>

      <TodoFilters
        searchQuery={searchQuery}
        setSearchQuery={(value) => {
          setSearchQuery(value);
          setCurrentPage(1);
        }}
        statusFilter={statusFilter}
        setStatusFilter={(value) => {
          setStatusFilter(value);
          setCurrentPage(1);
        }}
      />

      {/* ✅ Professional Container for Todo List */}
      <div className="bg-white mt-6 p-6 rounded-2xl shadow-lg border border-gray-200">
        <TodoList todos={currentTodos} onDelete={deleteMutate} />
      </div>

      {/* ✅ Keep pagination outside the container */}
      <div className="mt-8 flex justify-center">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>

      <AddTodoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}

export default Homepage;
