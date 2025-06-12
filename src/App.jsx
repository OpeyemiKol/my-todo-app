import { Routes, Route, Navigate } from "react-router-dom";
import Homepage from "./pages/Homepage";
import TodoDetail from "./pages/TodoDetail";
import TestError from "./pages/TestError";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <div className="min-h-screen bg-[url('/bgimage2.jpg')] bg-cover bg-center bg-no-repeat text-[#1e293b]">
      <div className="min-h-screen bg-white/50">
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
    </div>
  );
}

export default App;
