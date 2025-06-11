import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchTodosById } from "../api/todos";

const TodoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: todo,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["todo", id],
    queryFn: () => fetchTodosById(id),
  });

  if (isLoading) return <p className="text-center text-gray-600">Loading...</p>;
  if (isError)
    return <p className="text-center text-red-500">{error.message}</p>;
  if (!todo) return <p className="text-center text-gray-600">Todo not found</p>;

  return (
    <div className="max-w-2xl mx-auto mt-10 px-6">
      <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Todo Details</h1>

        <p className="mb-4 text-lg text-gray-700">
          <strong>Todo:</strong> {todo.todo}
        </p>
        <p className="mb-6 text-gray-600">
          <strong>Status:</strong>{" "}
          <span
            className={todo.completed ? "text-green-600" : "text-yellow-600"}
          >
            {todo.completed ? "Completed" : "Pending"}
          </span>
        </p>

        <div className="flex justify-end">
          <button
            onClick={() => navigate("/todos")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md font-medium transition"
          >
            Back to Todos
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoDetail;
