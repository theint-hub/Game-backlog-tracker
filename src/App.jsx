import { useState } from "react";
import GameForm from "./components/GameForm";
import StatusTabs from "./components/StatusTabs";
import GameList from "./components/GameList";
import useLocalStorage from "./hooks/useLocalStorage";

function App() {
  const [games, setGames] = useLocalStorage("games", []);
  const [filter, setFilter] = useState("all");

  let shownGames;
  if (filter === "all") {
    shownGames = games;
  } else {
    shownGames = games.filter((game) => game.status === filter);
  }

  function handleAddGame(game) {
    setGames([...games, game]);
  }

  function handleDelete(id) {
    const newGames = games.filter((game) => game.id !== id);
    setGames(newGames);
  }

  function handleStatusChange(id, newStatus) {
    const newGames = games.map((game) => {
      if (game.id === id) {
        return { ...game, status: newStatus };
      } else {
        return game;
      }
    });
    setGames(newGames);
  }

  return (
    <div className="max-w-md md:max-w-5xl mx-auto p-4 md:px-8 md:pt-12">
      <h1 className="text-2xl font-bold">Game Backlog</h1>
      <p className="mt-3 text-muted max-w-xl md:text-lg">
        Keep track of what you want to play, what you are playing, and what you
        have finished.
      </p>
      <div className="mt-6 md:mt-9 flex flex-col lg:flex-row lg:items-start gap-5 md:gap-8">
        <div className="lg:w-80 lg:shrink-0">
          <GameForm onAddGame={handleAddGame} />
        </div>
        <div className="flex flex-col gap-5 lg:flex-1 min-w-0">
          <StatusTabs filter={filter} onFilterChange={setFilter} />
          <GameList
            games={shownGames}
            filter={filter}
            onFilterChange={setFilter}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
