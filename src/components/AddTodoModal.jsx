import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTodo } from "../api/todos";
import { useState } from "react";
import { nanoid } from "nanoid";

const AddTodoModal = ({ isOpen, onClose }) => {
  const [todoText, setTodoText] = useState("");
  const [status, setStatus] = useState("pending");
  const queryClient = useQueryClient();

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: createTodo,

    // Optimistically update UI
    onMutate: async (newTodo) => {
      await queryClient.cancelQueries(["todos"]);

      const previousTodos = queryClient.getQueryData(["todos"]) || [];

      const optimisticTodo = {
        ...newTodo,
        id: nanoid(), // temporary unique ID
        __temp: true,
      };

      queryClient.setQueryData(["todos"], (old) => [
        optimisticTodo,
        ...(old || []),
      ]);

      return { previousTodos };
    },

    // Replace temp todo with real server data
    onSuccess: (response) => {
      const newTodo = {
        id: response.id,
        todo: response.todo,
        completed: response.completed,
        userId: response.userId,
      };

      queryClient.setQueryData(["todos"], (oldTodos = []) => {
        // Remove the temp one
        const filtered = oldTodos.filter((t) => !t.__temp);
        return [newTodo, ...filtered];
      });

      setTodoText("");
      setStatus("pending");
      onClose();
    },

    // Rollback on error
    onError: (err, newTodo, context) => {
      queryClient.setQueryData(["todos"], context.previousTodos);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!todoText.trim()) return;

    mutate({
      todo: todoText,
      completed: status === "completed",
      userId: 1,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md border border-gray-200">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          Add New Todo
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Todo Text
            </label>
            <input
              type="text"
              name="text"
              id="text"
              value={todoText}
              onChange={(e) => setTodoText(e.target.value)}
              placeholder="Enter todo"
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:ring-purple-300"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:ring-purple-300"
            >
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          {isError && (
            <p className="text-red-600 text-sm">Error: {error.message}</p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-700 rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isPending}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded"
            >
              {isPending ? "Adding..." : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTodoModal;
