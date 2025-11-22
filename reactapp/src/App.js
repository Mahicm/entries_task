import React from "react";
import TaskList from "./components/TaskList";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-center py-6">Task Manager</h1>
      <TaskList />
    </div>
  );
}

export default App;
