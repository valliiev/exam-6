import React, { useState } from "react";
import { FiEdit2 } from "react-icons/fi"; // Tahrirlash ikonkasi

export default function TodoEdit({ task, onUpdated }) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState(task.title || "");
  const [description, setDescription] = useState(task.description || "");
  const [loading, setLoading] = useState(false);

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Title bo'sh bo'lishi mumkin emas!");

    setLoading(true);
    fetch(`https://biyovo1194.pythonanywhere.com/api/v1/tasks/${task.id}/`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    })
      .then((res) => res.json())
      .then(() => {
        setLoading(false);
        setIsOpen(false);
        if (onUpdated) onUpdated();
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  return (
    <>
      {/* Tahrirlash tugmasi */}
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 text-slate-500 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors active:scale-95"
        title="Tahrirlash"
      >
        <FiEdit2 className="w-4 h-4" />
      </button>

      {/* Modal Oyna (Faqat isOpen true bo'lganda ko'rinadi) */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-md bg-[#111c44] border border-slate-800 rounded-2xl p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-lg font-bold text-slate-200 mb-4">
              Vazifani tahrirlash
            </h3>

            <form onSubmit={handleUpdate} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 font-medium">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2 bg-[#0b1329] border border-slate-800 rounded-xl text-slate-200 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 font-medium">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="3"
                  className="w-full px-4 py-2 bg-[#0b1329] border border-slate-800 rounded-xl text-slate-200 text-sm outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-400 hover:text-slate-200 text-xs font-semibold rounded-xl transition-all"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-4 py-2 bg-[#1e3a8a] text-blue-200 hover:bg-blue-600 hover:text-white text-xs font-semibold rounded-xl transition-all disabled:opacity-50"
                >
                  {loading ? "Saqlanmoqda..." : "Saqlash"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
