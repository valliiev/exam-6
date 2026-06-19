import React, { useState } from "react";
import { RiDeleteBin6Line } from "react-icons/ri"; // O'chirish ikonkasi

export default function TodoDelete({ taskId, onDeleted }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = () => {
    if (!window.confirm("Ushbu vazifani o'chirishni xohlaysizmi?")) return;

    setLoading(true);
    fetch(`https://biyovo1194.pythonanywhere.com/api/v1/tasks/${taskId}/`, {
      method: "DELETE",
    })
      .then(() => {
        setLoading(false);
        if (onDeleted) onDeleted();
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors active:scale-95 disabled:opacity-50"
      title="O'chirish"
    >
      <RiDeleteBin6Line className="w-4 h-4" />
    </button>
  );
}
