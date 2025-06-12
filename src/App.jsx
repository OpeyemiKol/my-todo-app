import { Routes, Route, Navigate } from "react-router-dom";
import Homepage from "./pages/Homepage";
import TodoDetail from "./pages/TodoDetail";
import TestError from "./pages/TestError";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <div className="min-h-screen bg-[#e8f2f7] text-[#1e293b]">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Navigate to="/todos" replace />} />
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
