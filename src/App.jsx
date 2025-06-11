import { Routes, Route, Navigate } from "react-router-dom";
import Homepage from "./pages/Homepage";
import TodoDetail from "./pages/TodoDetail";
import TestError from "./pages/TestError";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] via-[#e2e8f0] to-[#f1f5f9] py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl border border-gray-200 p-6">
        <Routes>
          <Route path="/" element={<Navigate to="/todos" />} />
          <Route path="/todos" element={<Homepage />} />
          <Route path="/todos/:id" element={<TodoDetail />} />
          <Route path="/test-error" element={<TestError />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
