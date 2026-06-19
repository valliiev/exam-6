import React, { useState } from "react";

export default function TodoInput({ onTaskAdded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  // Formani tozalash funksiyasi
  const handleClear = () => {
    setTitle("");
    setDescription("");
  };

  // Backendga POST so'rovi yuborish
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Iltimos, Title kiriting!");

    setLoading(true);

    fetch("https://biyovo1194.pythonanywhere.com/api/v1/tasks/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title,
        description: description,
        completed: false, // Yangi task har doim faol (false) holatda qo'shiladi
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setLoading(false);
        handleClear(); // Inputlarni tozalash
        if (onTaskAdded) onTaskAdded(); // Jadvalni qayta yuklash funksiyasini chaqirish
      })
      .catch((err) => {
        console.error("Qo'shishda xatolik:", err);
        setLoading(false);
      });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col md:flex-row items-end gap-4 p-4 text-slate-200"
    >
      {/* Title Input */}
      <div className="flex flex-col gap-1.5 w-full md:w-64">
        <label className="text-xs font-medium text-slate-400">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full px-4 py-2.5 bg-[#172554]/20 border border-slate-700/50 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-sm"
        />
      </div>

      {/* Description Textarea/Input */}
      <div className="flex flex-col gap-1.5 w-full md:w-80">
        <label className="text-xs font-medium text-slate-400">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          rows="1"
          className="w-full px-4 py-2.5 bg-[#172554]/20 border border-slate-700/50 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-sm resize-none"
        />
      </div>

      {/* Tugmalar */}
      <div className="flex items-center gap-2">
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2.5 bg-[#1e3a8a] text-blue-200 hover:bg-[#2563eb] hover:text-white font-medium rounded-xl text-sm transition-all shadow-lg shadow-indigo-950/50 disabled:opacity-50"
        >
          {loading ? "..." : "Add"}
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="px-6 py-2.5 bg-slate-800/40 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-700/50 font-medium rounded-xl text-sm transition-all"
        >
          Clear
        </button>
      </div>
    </form>
  );
}
