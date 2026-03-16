interface TopBarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  promptValue: string;
  onPromptChange: (value: string) => void;
  onPromptSubmit: () => void;
  captureStatus: string;
}

export function TopBar({
  searchValue,
  onSearchChange,
  promptValue,
  onPromptChange,
  onPromptSubmit,
  captureStatus,
}: TopBarProps) {
  return (
    <header className="rounded-[2rem] border border-white/70 bg-white/80 px-5 py-5 shadow-note backdrop-blur">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-500">
            Team Review Workspace
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Capture raw feedback quickly. Pull meeting-ready context when you need it.
          </h1>
          <p className="mt-2 text-sm leading-6 text-stone-600 sm:text-base">
            Mention a team member in the prompt bar to file a note instantly, or drill into one
            person to add structured feedback and generate a consolidated review summary.
          </p>
        </div>

        <div className="grid gap-3 lg:w-[30rem]">
          <label className="sr-only" htmlFor="member-search">
            Search team members and notes
          </label>
          <input
            id="member-search"
            type="search"
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search people, tags, blockers, improvement points..."
            className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-700 outline-none transition focus:border-stone-400 focus:bg-white"
          />

          <div className="rounded-[1.6rem] border border-stone-200 bg-stone-50 p-2">
            <label className="sr-only" htmlFor="quick-capture">
              Quick capture prompt
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="quick-capture"
                value={promptValue}
                onChange={(event) => onPromptChange(event.target.value)}
                placeholder="Try: Arun handled the API review well but still needs support for staging access"
                className="min-w-0 flex-1 rounded-[1.2rem] border border-transparent bg-white px-4 py-3 text-sm text-stone-700 outline-none transition focus:border-stone-300"
              />
              <button
                type="button"
                onClick={onPromptSubmit}
                className="rounded-[1.2rem] bg-stone-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-stone-800"
              >
                File note
              </button>
            </div>
            <p className="px-2 pt-2 text-xs text-stone-500">{captureStatus}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
