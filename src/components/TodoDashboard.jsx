import React, { useState, useEffect, useMemo } from "react";
import TodoTable from "./TodoTable";

// activeTab ni prop sifatida qabul qiladi
export default function TodoDashboard({ activeTab }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://biyovo1194.pythonanywhere.com/api/v1/tasks/")
      .then((res) => res.json())
      .then((resData) => {
        // Konsoldagi strukturaga ko'ra: resData.data.results ichida massiv bor
        if (resData && resData.data && Array.isArray(resData.data.results)) {
          setTasks(resData.data.results); // Aynan massivni o'zini saqlaymiz
        } else {
          setTasks([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Xatolik:", err);
        setTasks([]);
        setLoading(false);
      });
  }, []);

  // Filterlash qismi
  const filteredTasks = useMemo(() => {
    if (activeTab === "All") return tasks;
    if (activeTab === "Active") return tasks.filter((task) => !task.completed);
    if (activeTab === "Completed")
      return tasks.filter((task) => task.completed);
    return tasks;
  }, [activeTab, tasks]);

  return (
    <div className="mt-6">
      <TodoTable tasks={filteredTasks} loading={loading} />
    </div>
  );
}
