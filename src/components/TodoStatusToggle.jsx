import React, { useState } from "react";

export default function TodoStatusToggle({ taskId, currentStatus, onUpdated }) {
  const [loading, setLoading] = useState(false);

  const handleToggle = () => {
    setLoading(true);
    fetch(`https://biyovo1194.pythonanywhere.com/api/v1/tasks/${taskId}/`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !currentStatus }),
    })
      .then((res) => res.json())
      .then(() => {
        setLoading(true);
        if (onUpdated) onUpdated();
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all active:scale-95 disabled:opacity-50 border ${
        currentStatus
          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20"
          : "bg-amber-500/10 text-amber-400 border-amber-500/30 hover:bg-amber-500/20"
      }`}
    >
      {/* Dumaloq ptichka (checkbox) qismi */}
      <span
        className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] transition-all font-bold ${
          currentStatus
            ? "bg-emerald-500 border-emerald-500 text-[#0b1329]"
            : "border-amber-500/60 text-transparent"
        }`}
      >
        ✓
      </span>
      <span>{currentStatus ? "Completed" : "Active"}</span>
    </button>
  );
}
