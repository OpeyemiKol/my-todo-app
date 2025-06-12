import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchTodos, deleteTodo } from "../api/todos";
import { useState } from "react";
import Pagination from "../components/Pagination";
import AddTodoModal from "../components/AddTodoModal";
import TodoHeader from "../components/TodoHeader";
import TodoFilters from "../components/TodoFilters";
import TodoList from "../components/TodoList";

function Homepage({ onGoBack }) {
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
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="bg-white/90 backdrop-blur-sm border border-gray-200 rounded-lg shadow-md px-6 py-4 text-center">
          <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-blue-800 text-base font-medium">
            Loading todos...
          </p>
        </div>
      </div>
    );

  if (isError)
    return (
      <div className="text-center p-40 text-red-600 text-xl">
        Error: {error.message}
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 relative">
      {/* Go Back Button */}
      <div className="absolute -top-2 left-4">
        <button
          onClick={onGoBack}
          className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-4 py-2 rounded-md shadow-sm border border-gray-300 transition"
        >
          ← Go Back
        </button>
      </div>

      <TodoHeader />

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

      <div className="bg-white mt-6 p-6 rounded-2xl shadow-lg border border-gray-200">
        <TodoList todos={currentTodos} onDelete={deleteMutate} />
      </div>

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
