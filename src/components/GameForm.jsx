import { useState } from "react";

function GameForm({ onAddGame }) {
  const [title, setTitle] = useState("");
  const [platform, setPlatform] = useState("pc");
  const [status, setStatus] = useState("backlog");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const titleTrimmed = title.trim();
    if (!titleTrimmed) {
      setError("Please enter Game Title");
      return;
    }
    setError("");
    const game = {
      id: Date.now(),
      title: titleTrimmed,
      platform,
      status,
    };
    onAddGame(game);
    setTitle("");
  }
  return (
    <form
      className="bg-panel border border-card-border rounded-2xl p-4 flex flex-col gap-3"
      onSubmit={handleSubmit}
    >
      <h2 className="text-xl font-bold text-main-text">Add a game</h2>
      <div className="flex flex-col gap-2">
        <label htmlFor="title" className="text-sm font-medium text-label-text">
          Title
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setError("");
          }}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? "title-error" : undefined}
          placeholder="Elden Ring"
          className={`h-12 w-full rounded-xl px-3 bg-input-bg border text-main-text placeholder:text-placeholder ${error ? "border-red-400" : "border-field-border"}`}
        />
        {error && (
          <p id="title-error" role="alert" className="text-sm text-red-400">
            {error}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="platform"
          className="text-sm font-medium text-label-text"
        >
          Platform
        </label>
        <select
          name="platform"
          id="platform"
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
          className="h-12 w-full rounded-xl px-3 bg-input-bg border border-field-border text-main-text"
        >
          <option value="pc">PC</option>
          <option value="playstation">PlayStation</option>
          <option value="xbox">Xbox</option>
          <option value="switch">Switch</option>
          <option value="mobile">Mobile</option>
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="status" className="text-sm font-medium text-label-text">
          Status
        </label>
        <select
          name="status"
          id="status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="h-12 w-full rounded-xl px-3 bg-input-bg border border-field-border text-main-text"
        >
          <option value="backlog">Backlog</option>
          <option value="playing">Playing</option>
          <option value="completed">Completed</option>
        </select>
      </div>
      <button
        type="submit"
        className="h-[52px] w-full rounded-xl font-semibold text-on-accent bg-gradient-to-r from-accent-cyan to-accent-green cursor-pointer"
      >
        Add game
      </button>
    </form>
  );
}

export default GameForm;
