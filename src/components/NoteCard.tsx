import { categoryAccent, formatShortDate, sentimentAccent } from "../lib/notes";
import { Note } from "../types";

interface NoteCardProps {
  note: Note;
}

export function NoteCard({ note }: NoteCardProps) {
  return (
    <article className="mb-4 break-inside-avoid rounded-[1.8rem] border border-white/70 bg-white/90 p-4 shadow-note">
      <div className="flex items-start justify-between gap-3">
        <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ring-1 ${categoryAccent[note.category]}`}>
          {note.category}
        </span>
        <div className="text-right">
          <p className="text-xs text-stone-500">{formatShortDate(note.createdAt)}</p>
          <p className={`text-xs font-medium capitalize ${sentimentAccent[note.sentiment]}`}>
            {note.sentiment}
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-stone-700">{note.rawText}</p>

      {(note.tags.length > 0 || note.followUpDate) && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {note.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-[11px] font-medium text-stone-600"
            >
              #{tag}
            </span>
          ))}
          {note.followUpDate && (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-medium text-amber-900">
              Follow up by {formatShortDate(note.followUpDate)}
            </span>
          )}
        </div>
      )}
    </article>
  );
}
