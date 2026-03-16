import { DateRangeKey, GeneratedSummary, TeamMember } from "../types";

interface SummaryPanelProps {
  member: TeamMember;
  prompt: string;
  range: DateRangeKey;
  isLoading: boolean;
  error: string | null;
  onPromptChange: (value: string) => void;
  onGenerate: () => void;
  summary: GeneratedSummary;
}

export function SummaryPanel({
  member,
  prompt,
  range,
  isLoading,
  error,
  onPromptChange,
  onGenerate,
  summary,
}: SummaryPanelProps) {
  return (
    <aside className="rounded-[2rem] border border-white/70 bg-[#fffaf3] p-5 shadow-note xl:sticky xl:top-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
          Meeting prep
        </p>
        <h3 className="mt-2 text-xl font-semibold text-ink">Query {member.name}'s history</h3>
        <p className="mt-1 text-sm leading-6 text-stone-600">
          Ask for a consolidated view of one person. The result stays focused on the selected team
          member and the chosen date range.
        </p>
      </div>

      <label className="sr-only" htmlFor="summary-prompt">
        Summary request for selected member
      </label>
      <textarea
        id="summary-prompt"
        rows={4}
        value={prompt}
        onChange={(event) => onPromptChange(event.target.value)}
        placeholder={`Example: Summarize ${member.name}'s improvement points and blockers from the last 30 days`}
        className="mt-4 w-full rounded-[1.6rem] border border-stone-200 bg-white px-4 py-4 text-sm leading-6 text-stone-700 outline-none transition focus:border-stone-400"
      />

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-xs uppercase tracking-[0.22em] text-stone-500">Scope: {summary.rangeLabel || range}</p>
        <button
          type="button"
          onClick={onGenerate}
          disabled={isLoading}
          className="rounded-[1.2rem] bg-stone-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-stone-800"
        >
          {isLoading ? "Generating..." : "Generate summary"}
        </button>
      </div>

      {error && (
        <div className="mt-4 rounded-2xl bg-rose-100 px-4 py-3 text-sm text-rose-900">{error}</div>
      )}

      <div className="mt-5 rounded-[1.6rem] bg-white p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-ink">{summary.title}</p>
            <p className="mt-1 text-xs text-stone-500">{summary.noteCount} notes considered</p>
          </div>
          <span className="rounded-full bg-stone-100 px-3 py-1 text-[11px] font-medium text-stone-600">
            {summary.rangeLabel}
          </span>
        </div>

        <p className="mt-4 text-sm leading-6 text-stone-700">{summary.description}</p>

        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
            Talking points
          </p>
          <div className="mt-3 space-y-2">
            {summary.talkingPoints.length > 0 ? (
              summary.talkingPoints.map((point) => (
                <div key={point} className="rounded-2xl bg-stone-50 px-3 py-3 text-sm leading-6 text-stone-700">
                  {point}
                </div>
              ))
            ) : (
              <div className="rounded-2xl bg-stone-50 px-3 py-3 text-sm text-stone-500">
                No talking points yet.
              </div>
            )}
          </div>
        </div>

        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
            Follow-ups
          </p>
          <div className="mt-3 space-y-2">
            {summary.followUps.length > 0 ? (
              summary.followUps.map((point) => (
                <div key={point} className="rounded-2xl bg-[#fff7df] px-3 py-3 text-sm leading-6 text-stone-700">
                  {point}
                </div>
              ))
            ) : (
              <div className="rounded-2xl bg-stone-50 px-3 py-3 text-sm text-stone-500">
                No follow-ups found in this slice.
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
