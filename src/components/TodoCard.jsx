import React, { useState, useEffect, useMemo } from "react";
import { CiSearch } from "react-icons/ci";
import TodoTable from "./TodoTable";

export default function TodoCard() {
  // Statelar
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  // Backenddan ma'lumotlarni yuklash funksiyasi
  const fetchTasks = () => {
    setLoading(true);
    fetch("https://biyovo1194.pythonanywhere.com/api/v1/tasks/")
      .then((res) => res.json())
      .then((resData) => {
        if (resData && resData.data && Array.isArray(resData.data.results)) {
          setTasks(resData.data.results);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Xatolik:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Yangi vazifa qo'shish (POST)
  const handleAddTask = (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Title kiriting!");

    setActionLoading(true);
    fetch("https://biyovo1194.pythonanywhere.com/api/v1/tasks/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, completed: false }),
    })
      .then((res) => res.json())
      .then(() => {
        setTitle("");
        setDescription("");
        setActionLoading(false);
        fetchTasks(); // Ro'yxatni yangilash
      })
      .catch((err) => {
        console.error(err);
        setActionLoading(false);
      });
  };

  // Inputlarni tozalash
  const handleClear = () => {
    setTitle("");
    setDescription("");
  };

  // Statistika hisoblagichlari (Barcha ma'lumot ustida hisoblanadi)
  const stats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((t) => t.completed).length;
    const active = total - done;
    return { total, done, active };
  }, [tasks]);

  // Qidiruv va Tablar bo'yicha yakuniy filterlash
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      // 1. Tab bo'yicha tekshirish
      const matchesTab =
        activeTab === "All" ||
        (activeTab === "Active" && !task.completed) ||
        (activeTab === "Completed" && task.completed);

      // 2. Qidiruv bo'yicha tekshirish
      const matchesSearch = (task.title || "")
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      return matchesTab && matchesSearch;
    });
  }, [tasks, activeTab, searchQuery]);

  return (
    <div className="w-full max-w-5xl mx-auto p-6 bg-[#0b1329] rounded-3xl border border-slate-800/80 shadow-2xl text-slate-200 font-sans flex flex-col gap-6">
      {/* 1-QATOR: SEARCH, FILTER TUGMALARI VA SELECT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Qidiruv inputi (Search by title) */}
        <div className="lg:col-span-7 flex items-center gap-3 px-4 py-2.5 bg-[#172554]/20 border border-slate-800 rounded-xl focus-within:border-blue-500/50 transition-colors">
          <CiSearch className="text-slate-400 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title..."
            className="w-full bg-transparent outline-none text-sm placeholder-slate-500 text-slate-100"
          />
        </div>

        {/* Filter Tablar (All, Active, Completed) */}
        <div className="lg:col-span-3 flex justify-center lg:justify-end">
          <div className="flex items-center gap-1 p-1 bg-[#172554]/30 border border-slate-800/60 rounded-xl">
            {["All", "Active", "Completed"].map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 text-xs font-medium rounded-lg transition-all ${
                    isActive
                      ? "bg-[#1e3a8a] text-blue-200 shadow-md"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Newest Select Dropdown */}
        <div className="lg:col-span-2 flex justify-end">
          <select className="w-full lg:w-auto px-4 py-2.5 bg-[#172554]/20 border border-slate-800 rounded-xl text-xs text-slate-300 outline-none cursor-pointer hover:border-slate-700">
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>
      </div>

      {/* 2-QATOR: INPUTLAR (TITLE, DESCRIPTION), ADD/CLEAR VA STATISTIKA */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-2">
        {/* Inputlar formasi */}
        <form
          onSubmit={handleAddTask}
          className="flex flex-col sm:flex-row items-end gap-4 grow"
        >
          {/* Title input */}
          <div className="flex flex-col gap-1.5 w-full sm:w-48">
            <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title"
              className="w-full px-4 py-2.5 bg-[#172554]/20 border border-slate-800 rounded-xl outline-none text-sm focus:border-blue-500/50"
            />
          </div>

          {/* Description input */}
          <div className="flex flex-col gap-1.5 w-full sm:w-64">
            <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Description
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Qisqacha izoh..."
              className="w-full px-4 py-2.5 bg-[#172554]/20 border border-slate-800 rounded-xl outline-none text-sm focus:border-blue-500/50"
            />
          </div>

          {/* Action tugmalari */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="submit"
              disabled={actionLoading}
              className="px-5 py-2.5 bg-[#1e3a8a] text-blue-200 hover:bg-blue-600 hover:text-white rounded-xl text-xs font-semibold shadow-md transition-all disabled:opacity-50 min-w-15"
            >
              {actionLoading ? "..." : "Add"}
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="px-5 py-2.5 bg-slate-800/30 border border-slate-800 text-slate-400 hover:text-slate-200 rounded-xl text-xs font-semibold transition-all"
            >
              Clear
            </button>
          </div>
        </form>

        {/* Statistika badgelari (O'ng tomonda) */}
        <div className="flex items-center gap-3 self-center lg:self-end">
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/40 border border-slate-800/60 rounded-full text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span> Total:{" "}
            <strong className="text-slate-200">{stats.total}</strong>
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/40 border border-slate-800/60 rounded-full text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Done:{" "}
            <strong className="text-slate-200">{stats.done}</strong>
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/40 border border-slate-800/60 rounded-full text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-amber-500"></span> Active:{" "}
            <strong className="text-slate-200">{stats.active}</strong>
          </span>
        </div>
      </div>

      {/* 3-QATOR: HAQIQIY JADVAL KODLARI */}
      <div className="border-t border-slate-800/50 pt-4">
        <TodoTable
          tasks={filteredTasks}
          setTasks={setTasks}
          onRefresh={fetchTasks}
        />
      </div>

      {/* 4-QATOR: PAGINATION (PREV, PAGE COUNTER, NEXT) */}
      <div className="flex items-center justify-between border-t border-slate-800/50 pt-4 px-2">
        <button
          className="px-4 py-2 bg-slate-800/30 border border-slate-800 text-slate-400 hover:text-slate-200 rounded-xl text-xs font-medium transition-all disabled:opacity-30"
          disabled
        >
          &larr; Prev
        </button>
        <span className="text-xs text-slate-500 font-medium">
          Page <strong className="text-slate-300">1</strong> / 1
        </span>
        <button
          className="px-4 py-2 bg-slate-800/30 border border-slate-800 text-slate-400 hover:text-slate-200 rounded-xl text-xs font-medium transition-all disabled:opacity-30"
          disabled
        >
          Next &rarr;
        </button>
      </div>
    </div>
  );
}
