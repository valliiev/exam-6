import React from "react";
import TodoEdit from "./TodoEdit";
import TodoDelete from "./TodoDelete";

export default function TodoTable({ tasks, setTasks, onRefresh }) {
  const toggleStatus = (id, currentStatus) => {
    // 1. Ekrandagi holatni backendni kutmasdan darhol o'zgartiramiz
    if (setTasks) {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === id ? { ...task, completed: !currentStatus } : task,
        ),
      );
    }

    // 2. Orqa fonda backendga so'rov yuboramiz (onRefresh bu yerda chaqirilmaydi!)
    fetch(`https://biyovo1194.pythonanywhere.com/api/v1/tasks/${id}/`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !currentStatus }),
    })
      .then((res) => res.json())
      .catch((err) => {
        console.error("Xatolik:", err);
        // Agar kutilmaganda tarmoqda xatolik bo'lsa, holatni eski holiga qaytaradi
        if (setTasks) {
          setTasks((prevTasks) =>
            prevTasks.map((task) =>
              task.id === id ? { ...task, completed: currentStatus } : task,
            ),
          );
        }
      });
  };

  const hasTasks = Array.isArray(tasks) && tasks.length > 0;

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-slate-800 bg-[#111c44]/10 backdrop-blur-md shadow-xl">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-800/80 bg-[#172554]/10 text-slate-400 uppercase text-[11px] tracking-wider font-semibold">
            <th className="py-4 px-6 w-16">ID</th>
            <th className="py-4 px-6">Vazifa</th>
            <th className="py-4 px-6 text-center w-36">Holati</th>
            <th className="py-4 px-6 text-center w-28">Amallar</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/40">
          {!hasTasks ? (
            <tr>
              <td
                colSpan="4"
                className="py-12 text-center text-slate-500 text-sm"
              >
                Hech qanday vazifa topilmadi.
              </td>
            </tr>
          ) : (
            tasks.map((task) => (
              <tr
                key={task.id}
                className="hover:bg-slate-800/10 transition-colors group"
              >
                <td className="py-4 px-6 text-slate-500 font-mono text-xs">
                  #{task.id}
                </td>

                <td className="py-4 px-6">
                  <div
                    className={`text-sm font-medium transition-all ${task.completed ? "line-through text-slate-500/80" : "text-slate-200"}`}
                  >
                    {task.title || "Nomsiz vazifa"}
                  </div>
                  {task.description && (
                    <div className="text-xs text-slate-500 mt-0.5 line-clamp-1 max-w-md">
                      {task.description}
                    </div>
                  )}
                </td>

                {/* STATUS TUGMASI */}
                <td className="py-4 px-6 text-center">
                  <button
                    onClick={() => toggleStatus(task.id, task.completed)}
                    className={`mx-auto flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all active:scale-95 border ${
                      task.completed
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/30 hover:bg-amber-500/20"
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] transition-all font-bold ${
                        task.completed
                          ? "bg-emerald-500 border-emerald-500 text-[#0b1329]"
                          : "border-amber-500/60 text-transparent"
                      }`}
                    >
                      ✓
                    </span>
                    <span>{task.completed ? "Completed" : "Active"}</span>
                  </button>
                </td>

                {/* EDIT VA DELETE AMALLARI */}
                <td className="py-4 px-6 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <TodoEdit task={task} onUpdated={onRefresh} />
                    <TodoDelete taskId={task.id} onDeleted={onRefresh} />
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
