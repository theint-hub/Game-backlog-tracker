const statusColor = {
  backlog: "border-status-backlog text-status-backlog",
  playing: "border-status-playing text-status-playing",
  completed: "border-status-completed text-status-completed",
};

const covers = [
  "bg-gradient-to-br from-amber-500 to-amber-700",
  "bg-gradient-to-br from-pink-500 to-violet-600",
  "bg-gradient-to-br from-sky-400 to-indigo-500",
  "bg-gradient-to-br from-emerald-400 to-cyan-700",
  "bg-gradient-to-br from-slate-400 to-slate-700",
  "bg-gradient-to-br from-orange-400 to-red-600",
];

const platformLabel = {
  pc: "PC",
  playstation: "PlayStation",
  xbox: "Xbox",
  switch: "Switch",
  mobile: "Mobile",
};

function GameCard({ game, onDelete, onStatusChange }) {
  const cover = covers[game.id % covers.length];

  return (
    <div className="flex flex-col w-full h-full bg-panel p-3 border border-field-border rounded-2xl">
      <div className="flex flex-row items-center gap-3">
        <div className={`flex w-14 h-14 rounded-xl shrink-0 ${cover}`}></div>
        <div className="flex flex-col flex-1 min-w-0">
          <h2 className="text-lg font-bold truncate">{game.title}</h2>
          <span className="text-muted">{platformLabel[game.platform]}</span>
          <select
            value={game.status}
            aria-label={`Status of ${game.title}`}
            onChange={(e) => onStatusChange(game.id, e.target.value)}
            className={`bg-page p-2 rounded-lg w-full mt-2 border ${statusColor[game.status]}`}
          >
            <option value="backlog">Backlog</option>
            <option value="playing">Playing</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        <button
          type="button"
          aria-label={`Delete ${game.title}`}
          onClick={() => onDelete(game.id)}
          className="w-11 h-11 shrink-0 rounded-xl border border-field-border flex items-center justify-center text-label-text cursor-pointer hover:text-red-400"
        >
          <i className="fa-solid fa-trash text-lg" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  );
}

export default GameCard;
