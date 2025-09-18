import type { FC } from "react";

const TodoHeader: FC = () => {
  return (
    <div className="mb-8 text-center">
      <div className="flex justify-center items-center gap-4">
        <img
          src="/accountability.png"
          alt="Todo Icon"
          className="w-16 h-16 object-contain"
        />
        <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">
          My Todo List
        </h1>
      </div>
    </div>
  );
};

export default TodoHeader;
