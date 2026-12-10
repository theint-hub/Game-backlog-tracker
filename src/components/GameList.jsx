import GameCard from "./GameCard";

const statusLabel = {
  backlog: "Backlog",
  playing: "Playing",
  completed: "Completed",
};

function GameList({ games, filter, onFilterChange, onStatusChange, onDelete }) {
  const isAll = filter === "all";
  const title = isAll ? "No games yet" : `No games in ${statusLabel[filter]}`;

  if (games.length === 0) {
    return (
      <div className="w-full bg-panel p-8 border border-dashed border-card-border rounded-lg">
        <div className="flex flex-col gap-8">
          <div className="flex justify-center pt-8">
            <i
              className="fa-solid fa-gamepad p-5 bg-card-border text-2xl text-accent-cyan rounded-xl"
              aria-hidden="true"
            ></i>
          </div>
          <div className="flex flex-col items-center justify-center gap-5">
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="text-lg text-muted text-center">
              {isAll
                ? "Add your first game with the form."
                : "Move a game here from your backlog, or add a new one with the form."}
            </p>
          </div>

          {!isAll && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => onFilterChange("all")}
                className="w-40 h-12 font-semibold border border-accent-cyan text-accent-cyan rounded-xl p-3"
              >
                Show all games
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
      {games.map((game) => (
        <GameCard
          key={game.id}
          game={game}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default GameList;
