import { NoteCategory } from "../types";
import { categoryAccent } from "../lib/notes";

interface QuickCaptureCardProps {
  memberName: string;
  draftText: string;
  draftTags: string;
  followUpDate: string;
  selectedCategory: NoteCategory;
  categories: NoteCategory[];
  onDraftTextChange: (value: string) => void;
  onDraftTagsChange: (value: string) => void;
  onFollowUpDateChange: (value: string) => void;
  onSelectCategory: (category: NoteCategory) => void;
  onSave: () => void;
}

export function QuickCaptureCard({
  memberName,
  draftText,
  draftTags,
  followUpDate,
  selectedCategory,
  categories,
  onDraftTextChange,
  onDraftTagsChange,
  onFollowUpDateChange,
  onSelectCategory,
  onSave,
}: QuickCaptureCardProps) {
  return (
    <section className="rounded-[2rem] border border-white/70 bg-white/85 p-5 shadow-note">
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
            Quick capture
          </p>
          <h3 className="mt-2 text-xl font-semibold text-ink">
            Add a raw note for {memberName}
          </h3>
          <p className="mt-1 text-sm text-stone-600">
            Capture the real observation first. Use structure only to make retrieval easier later.
          </p>
        </div>

        <label className="sr-only" htmlFor="selected-member-note">
          Add note for selected member
        </label>
        <textarea
          id="selected-member-note"
          rows={4}
          value={draftText}
          onChange={(event) => onDraftTextChange(event.target.value)}
          placeholder={`Example: ${memberName} handled the review well, but needs clearer weekly updates and a follow-up next Tuesday.`}
          className="w-full rounded-[1.6rem] border border-stone-200 bg-[#fffaf3] px-4 py-4 text-sm leading-6 text-stone-700 outline-none transition focus:border-stone-400 focus:bg-white"
        />

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
            Category
          </p>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className={`rounded-full px-3 py-2 text-xs font-medium capitalize ring-1 transition ${
                    isActive
                      ? categoryAccent[category]
                      : "bg-white text-stone-600 ring-stone-200 hover:bg-stone-50"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-[1.2fr_0.8fr_auto]">
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.24em] text-stone-500" htmlFor="tag-input">
              Tags
            </label>
            <input
              id="tag-input"
              value={draftTags}
              onChange={(event) => onDraftTagsChange(event.target.value)}
              placeholder="ownership, release, follow-up"
              className="w-full rounded-[1.2rem] border border-stone-200 bg-[#fffaf3] px-4 py-3 text-sm text-stone-700 outline-none transition focus:border-stone-400 focus:bg-white"
            />
          </div>

          <div>
            <label
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.24em] text-stone-500"
              htmlFor="follow-up-date"
            >
              Follow-up
            </label>
            <input
              id="follow-up-date"
              type="date"
              value={followUpDate}
              onChange={(event) => onFollowUpDateChange(event.target.value)}
              className="w-full rounded-[1.2rem] border border-stone-200 bg-[#fffaf3] px-4 py-[0.8rem] text-sm text-stone-700 outline-none transition focus:border-stone-400 focus:bg-white"
            />
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={onSave}
              className="w-full rounded-[1.2rem] bg-stone-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-stone-800 sm:w-auto"
            >
              Save note
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
