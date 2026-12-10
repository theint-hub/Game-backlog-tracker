const tabs = ["All", "Backlog", "Playing", "Completed"];
function StatusTabs({ filter, onFilterChange }) {
  return (
    <div className="flex flex-row gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {tabs.map((tab) => {
        const isActive = filter === tab.toLowerCase();
        return (
          <button
            key={tab}
            type="button"
            aria-pressed={isActive}
            onClick={() => onFilterChange(tab.toLowerCase())}
            className={`w-24 h-12 rounded-full border shrink-0 cursor-pointer ${isActive ? "bg-tab-selected border-accent-cyan text-white" : "bg-panel border-field-border"}`}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}

export default StatusTabs;
