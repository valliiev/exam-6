import React from "react";

function TodoFilter({ activeTab, setActiveTab }) {
  const tabs = ["All", "Active", "Completed"];

  return (
    <div className="flex items-center gap-2 p-1.5 bg-[#172554]/30 border border-slate-700/50 rounded-2xl backdrop-blur-sm">
      {tabs.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
              px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ease-in-out
              ${
                isActive
                  ? "bg-[#1e3a8a] text-blue-200 shadow-lg shadow-indigo-950/50"
                  : "text-slate-400 hover:text-slate-200"
              }
            `}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}

export default TodoFilter;
