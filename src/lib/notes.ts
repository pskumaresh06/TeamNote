import { DateRangeKey, GeneratedSummary, Note, NoteCategory, NoteSentiment, TeamMember } from "../types";

const categoryKeywordMap: Record<NoteCategory, string[]> = {
  "positive feedback": ["positive", "good", "great", "helped", "supported", "well", "appreciate"],
  concern: ["concern", "issue", "problem", "risk", "worry"],
  "improvement point": ["improve", "improvement", "better", "coach", "needs to", "should"],
  blocker: ["blocked", "blocker", "stuck", "waiting", "dependency"],
  achievement: ["shipped", "closed", "completed", "achieved", "delivered", "built"],
  "follow-up action": ["follow up", "follow-up", "discuss", "check with", "review in 1:1"],
  reminder: ["remind", "reminder", "remember", "before friday", "before review"],
};

const categorySummaryOrder: NoteCategory[] = [
  "achievement",
  "positive feedback",
  "concern",
  "improvement point",
  "blocker",
  "follow-up action",
  "reminder",
];

export const categoryAccent: Record<NoteCategory, string> = {
  "positive feedback": "bg-emerald-100 text-emerald-900 ring-emerald-200",
  concern: "bg-rose-100 text-rose-900 ring-rose-200",
  "improvement point": "bg-amber-100 text-amber-900 ring-amber-200",
  blocker: "bg-orange-100 text-orange-900 ring-orange-200",
  achievement: "bg-sky-100 text-sky-900 ring-sky-200",
  "follow-up action": "bg-violet-100 text-violet-900 ring-violet-200",
  reminder: "bg-stone-200 text-stone-900 ring-stone-300",
};

export const sentimentAccent: Record<NoteSentiment, string> = {
  positive: "text-emerald-800",
  watch: "text-rose-800",
  neutral: "text-stone-700",
};

const daysByRange: Record<Exclude<DateRangeKey, "all">, number> = {
  "7d": 7,
  "30d": 30,
  quarter: 90,
};

export const rangeLabel: Record<DateRangeKey, string> = {
  "7d": "last 7 days",
  "30d": "last 30 days",
  quarter: "this quarter",
  all: "all time",
};

export const formatShortDate = (value: string) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
  }).format(new Date(value));

export const filterNotesByRange = (notes: Note[], range: DateRangeKey) => {
  if (range === "all") {
    return notes;
  }

  const now = new Date();
  const cutoff = new Date(now);
  cutoff.setDate(now.getDate() - daysByRange[range]);

  return notes.filter((note) => new Date(note.createdAt) >= cutoff);
};

export const inferCategoryFromText = (text: string): NoteCategory => {
  const normalized = text.toLowerCase();

  for (const category of categorySummaryOrder) {
    if (categoryKeywordMap[category].some((keyword) => normalized.includes(keyword))) {
      return category;
    }
  }

  return "follow-up action";
};

export const sentimentForCategory = (category: NoteCategory): NoteSentiment => {
  if (category === "positive feedback" || category === "achievement") {
    return "positive";
  }

  if (category === "concern" || category === "improvement point" || category === "blocker") {
    return "watch";
  }

  return "neutral";
};

export const parseTags = (value: string) =>
  value
    .split(",")
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean);

const parsePromptRange = (prompt: string, fallback: DateRangeKey): DateRangeKey => {
  const normalized = prompt.toLowerCase();

  if (normalized.includes("last 7 days") || normalized.includes("this week")) {
    return "7d";
  }

  if (normalized.includes("last 30 days") || normalized.includes("this month")) {
    return "30d";
  }

  if (normalized.includes("quarter")) {
    return "quarter";
  }

  if (normalized.includes("all time") || normalized.includes("overall")) {
    return "all";
  }

  return fallback;
};

const parsePromptCategories = (prompt: string) => {
  const normalized = prompt.toLowerCase();
  const requested = categorySummaryOrder.filter((category) => {
    if (normalized.includes(category)) {
      return true;
    }

    if (category === "positive feedback" && (normalized.includes("positive") || normalized.includes("wins"))) {
      return true;
    }

    if (category === "achievement" && (normalized.includes("achievements") || normalized.includes("wins"))) {
      return true;
    }

    return false;
  });

  return requested.length > 0 ? requested : null;
};

export const buildSummary = (
  member: TeamMember,
  notes: Note[],
  prompt: string,
  selectedRange: DateRangeKey,
): GeneratedSummary => {
  const effectiveRange = parsePromptRange(prompt, selectedRange);
  const requestedCategories = parsePromptCategories(prompt);
  const rangedNotes = filterNotesByRange(notes, effectiveRange);
  const filteredNotes =
    requestedCategories === null
      ? rangedNotes
      : rangedNotes.filter((note) => requestedCategories.includes(note.category));

  if (filteredNotes.length === 0) {
    return {
      title: `No matching notes for ${member.name}`,
      description: `There are no notes matching this request for ${rangeLabel[effectiveRange]}. Try widening the date range or removing category-specific terms.`,
      talkingPoints: [],
      followUps: [],
      noteCount: 0,
      rangeLabel: rangeLabel[effectiveRange],
    };
  }

  const notesByCategory = categorySummaryOrder.map((category) => ({
    category,
    notes: filteredNotes.filter((note) => note.category === category),
  }));

  const topThemes = notesByCategory
    .filter((entry) => entry.notes.length > 0)
    .slice(0, 3)
    .map((entry) => entry.category);

  const talkingPoints = notesByCategory
    .filter((entry) => entry.notes.length > 0)
    .map((entry) => {
      const latestNote = [...entry.notes].sort(
        (left, right) => new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime(),
      )[0];

      return `${entry.category}: ${latestNote.rawText}`;
    });

  const followUps = filteredNotes
    .filter((note) => note.followUpDate || note.category === "follow-up action" || note.category === "reminder")
    .map((note) => {
      const followUpPrefix = note.followUpDate
        ? `Follow up by ${formatShortDate(note.followUpDate)}`
        : "Follow up";

      return `${followUpPrefix}: ${note.rawText}`;
    });

  return {
    title: `${member.name} summary for ${rangeLabel[effectiveRange]}`,
    description: `${member.name} has ${filteredNotes.length} relevant notes across ${topThemes.join(", ")}.`,
    talkingPoints,
    followUps,
    noteCount: filteredNotes.length,
    rangeLabel: rangeLabel[effectiveRange],
  };
};

export const findMemberMention = (value: string, members: TeamMember[]) => {
  const normalized = value.toLowerCase();
  return members.find((member) => normalized.includes(member.name.toLowerCase())) ?? null;
};
