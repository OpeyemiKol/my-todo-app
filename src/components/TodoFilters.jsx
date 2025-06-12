const TodoFilters = ({
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-6">
      <input
        type="text"
        name="text"
        id="text"
        placeholder="Search todos..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="flex-1 px-3 py-1.5 rounded-md bg-gray-50 border border-gray-300 shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition"
      />
      <select
        value={statusFilter}
        name="filter"
        id="filter"
        onChange={(e) => setStatusFilter(e.target.value)}
        className="px-3 py-1.5 rounded-md bg-gray-50 border border-gray-300 shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition"
      >
        <option value="all">All</option>
        <option value="completed">Completed</option>
        <option value="pending">Pending</option>
      </select>
    </div>
  );
};

export default TodoFilters;
