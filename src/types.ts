export type NoteCategory =
  | "positive feedback"
  | "concern"
  | "improvement point"
  | "blocker"
  | "achievement"
  | "follow-up action"
  | "reminder";

export type NoteSentiment = "positive" | "watch" | "neutral";

export type DateRangeKey = "7d" | "30d" | "quarter" | "all";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  team: string;
  manager: string;
  focus: string;
}

export interface Note {
  id: string;
  teamMemberId: string;
  rawText: string;
  category: NoteCategory;
  sentiment: NoteSentiment;
  tags: string[];
  createdAt: string;
  followUpDate?: string;
}

export interface GeneratedSummary {
  title: string;
  description: string;
  talkingPoints: string[];
  followUps: string[];
  noteCount: number;
  rangeLabel: string;
}
