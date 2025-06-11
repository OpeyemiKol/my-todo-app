# My Todo List App

A modern, responsive Todo List application built with React and Vite. It connects to a mock API to fetch, create, update, and delete todos. Key features include task creation, status filtering, search functionality, pagination, and nested routes for detailed task views.

## 🚀 Features

1. Fetches todos from a mock API
2. Add new todos using a modal
3. Search and filter todos by status (All, Completed, Pending)
4. View todo details via nested routing
5. Delete todos
6. Paginate todos (10 per page)

## 🛠️ Tech Stack

Frontend: React 19, Vite
State Management: React Query
Routing: React Router DOM v7
Styling: Tailwind CSS
Other Tools: Dexie, nanoid, React Error Boundary

## ⚙️ Installation & Setup (Local Development)

### Clone the repository:

git clone https://github.com/your-username/your-todo-repo.git

cd your-todo-repo

### Install dependencies:

npm install

### Start development server:

npm run dev

### Build for production:

npm run build

## 📡 API Reference

This app interacts with the DummyJSON Todos API:

Method Endpoint Description
GET /todos Fetch all todos
GET /todos/{id} Fetch a single todo
POST /todos Add a new todo
PUT /todos/{id} Update an existing todo
DELETE /todos/{id} Delete a todo

## ⚠️ Known Issues & Limitations

Non-persistent Data on Mock API: When a new todo is added and then the delete button is used on that newly added item, the deletion fails and the todo reappears (reverts back).

Reason: The mock API doesn't persist newly added todos to its database. As a result, when a delete action is triggered on a new todo, the API can't find it, and the app resets the list to the last known state, causing the new todo to disappear.

## 🚧 Future Improvements

Implement a persistent local storage (e.g., using Dexie with IndexedDB)
Add user authentication and private todo lists
Integrate a real backend (e.g., Firebase or Node.js/Express API)
Improve accessibility and keyboard navigation
# todo-app
# todos-app
