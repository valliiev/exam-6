import React from "react";
import TodoCard from "./components/TodoCard";
import TodoDashboard from "./components/TodoDashboard";
import TodoTable from "./components/TodoTable";

function App() {
  return (
    <div className="w-full max-w-7xl mx-auto py-20">
      <h1 className="text-4xl text-white mb-10">Todo List</h1>
      <TodoCard />
    </div>
  );
}

export default App;
