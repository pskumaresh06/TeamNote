import { startTransition, useDeferredValue, useEffect, useMemo, useState } from "react";
import { MemberOverview } from "./components/MemberOverview";
import { NoteCard } from "./components/NoteCard";
import { QuickCaptureCard } from "./components/QuickCaptureCard";
import { Sidebar } from "./components/Sidebar";
import { SummaryPanel } from "./components/SummaryPanel";
import { TopBar } from "./components/TopBar";
import { seedNotes, teamMembers } from "./data/seed";
import {
  filterNotesByRange,
  findMemberMention,
  formatShortDate,
  inferCategoryFromText,
  parseTags,
  rangeLabel,
  sentimentForCategory,
} from "./lib/notes";
import { DateRangeKey, GeneratedSummary, Note, NoteCategory } from "./types";

const categories: NoteCategory[] = [
  "positive feedback",
  "concern",
  "improvement point",
  "blocker",
  "achievement",
  "follow-up action",
  "reminder",
];

const buildEmptySummary = (memberName: string, range: DateRangeKey) => ({
  title: `${memberName} summary`,
  description: `Select a date range or ask a question to consolidate ${memberName}'s notes for ${rangeLabel[range]}.`,
  talkingPoints: [
    "Ask for wins, blockers, improvement points, or follow-ups.",
    "Example: Summarize this person's blockers and coaching points from the last 30 days.",
  ],
  followUps: [],
  noteCount: 0,
  rangeLabel: rangeLabel[range],
});

function App() {
  const [notes, setNotes] = useState<Note[]>(seedNotes);
  const [selectedMemberId, setSelectedMemberId] = useState(teamMembers[0]?.id ?? "");
  const [searchValue, setSearchValue] = useState("");
  const deferredSearchValue = useDeferredValue(searchValue);
  const [quickPromptValue, setQuickPromptValue] = useState("");
  const [captureStatus, setCaptureStatus] = useState(
    "Mention a team member by name in the prompt bar to file a note instantly.",
  );
  const [draftText, setDraftText] = useState("");
  const [draftTags, setDraftTags] = useState("");
  const [followUpDate, setFollowUpDate] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<NoteCategory>("follow-up action");
  const [range, setRange] = useState<DateRangeKey>("30d");
  const [categoryFilter, setCategoryFilter] = useState<NoteCategory | "all">("all");
  const [summaryPrompt, setSummaryPrompt] = useState("");
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  const filteredMembers = useMemo(() => {
    const query = deferredSearchValue.trim().toLowerCase();
    if (!query) {
      return teamMembers;
    }

    const memberMatches = new Set(
      notes
        .filter((note) => {
          const member = teamMembers.find((entry) => entry.id === note.teamMemberId);
          const noteText = `${note.rawText} ${note.tags.join(" ")}`.toLowerCase();
          return (
            noteText.includes(query) ||
            member?.name.toLowerCase().includes(query) ||
            member?.team.toLowerCase().includes(query)
          );
        })
        .map((note) => note.teamMemberId),
    );

    return teamMembers.filter((member) => memberMatches.has(member.id) || member.name.toLowerCase().includes(query));
  }, [deferredSearchValue, notes]);

  useEffect(() => {
    const hashMemberId = window.location.hash.replace("#", "");
    if (hashMemberId && teamMembers.some((member) => member.id === hashMemberId)) {
      setSelectedMemberId(hashMemberId);
    }
  }, []);

  useEffect(() => {
    if (!selectedMemberId) {
      return;
    }

    window.location.hash = selectedMemberId;
  }, [selectedMemberId]);

  useEffect(() => {
    if (!filteredMembers.some((member) => member.id === selectedMemberId) && filteredMembers[0]) {
      setSelectedMemberId(filteredMembers[0].id);
    }
  }, [filteredMembers, selectedMemberId]);

  const selectedMember = teamMembers.find((member) => member.id === selectedMemberId) ?? teamMembers[0];

  const notesForSelectedMember = useMemo(
    () =>
      notes
        .filter((note) => note.teamMemberId === selectedMember.id)
        .sort((left, right) => new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime()),
    [notes, selectedMember.id],
  );

  const noteCounts = useMemo(
    () =>
      teamMembers.reduce<Record<string, number>>((accumulator, member) => {
        accumulator[member.id] = notes.filter((note) => note.teamMemberId === member.id).length;
        return accumulator;
      }, {}),
    [notes],
  );

  const openFollowUps = useMemo(
    () =>
      teamMembers.reduce<Record<string, number>>((accumulator, member) => {
        accumulator[member.id] = notes.filter(
          (note) =>
            note.teamMemberId === member.id &&
            Boolean(note.followUpDate || note.category === "follow-up action" || note.category === "reminder"),
        ).length;
        return accumulator;
      }, {}),
    [notes],
  );

  const filteredNotes = useMemo(() => {
    const ranged = filterNotesByRange(notesForSelectedMember, range);
    if (categoryFilter === "all") {
      return ranged;
    }

    return ranged.filter((note) => note.category === categoryFilter);
  }, [categoryFilter, notesForSelectedMember, range]);

  const [summary, setSummary] = useState<GeneratedSummary>(() => buildEmptySummary(selectedMember.name, range));

  useEffect(() => {
    setSummary(buildEmptySummary(selectedMember.name, range));
    setSummaryPrompt(`Summarize ${selectedMember.name}'s wins, blockers, and follow-ups from the last 30 days.`);
    setSummaryError(null);
    setDraftText("");
    setDraftTags("");
    setFollowUpDate("");
    setSelectedCategory("follow-up action");
  }, [selectedMember.name, range]);

  const saveNote = (teamMemberId: string, rawText: string, category: NoteCategory, tagsValue: string, dueDate: string) => {
    if (!rawText.trim()) {
      return false;
    }

    const note: Note = {
      id: `note-${Date.now()}`,
      teamMemberId,
      rawText: rawText.trim(),
      category,
      sentiment: sentimentForCategory(category),
      tags: parseTags(tagsValue),
      createdAt: new Date().toISOString(),
      followUpDate: dueDate || undefined,
    };

    setNotes((current) => [note, ...current]);
    return true;
  };

  const handleSelectedNoteSave = () => {
    const didSave = saveNote(selectedMember.id, draftText, selectedCategory, draftTags, followUpDate);
    if (!didSave) {
      setCaptureStatus("Write a note before saving it.");
      return;
    }

    setDraftText("");
    setDraftTags("");
    setFollowUpDate("");
    setCaptureStatus(`Saved a ${selectedCategory} note for ${selectedMember.name}.`);
  };

  const handleQuickPromptSubmit = () => {
    const matchedMember = findMemberMention(quickPromptValue, teamMembers);
    if (!matchedMember) {
      setCaptureStatus("No team member name found in the prompt. Mention a name to file the note.");
      return;
    }

    const inferredCategory = inferCategoryFromText(quickPromptValue);
    const didSave = saveNote(matchedMember.id, quickPromptValue, inferredCategory, "", "");
    if (!didSave) {
      setCaptureStatus("Write a note before filing it.");
      return;
    }

    startTransition(() => {
      setSelectedMemberId(matchedMember.id);
      setQuickPromptValue("");
      setCaptureStatus(`Filed a ${inferredCategory} note for ${matchedMember.name}.`);
    });
  };

  const handleGenerateSummary = async () => {
    const notesForSummary = filterNotesByRange(notesForSelectedMember, range);
    if (notesForSummary.length === 0) {
      setSummary({
        title: `No notes available for ${selectedMember.name}`,
        description: `There are no notes for ${selectedMember.name} in ${rangeLabel[range]}. Add notes or widen the date range before generating a summary.`,
        talkingPoints: [],
        followUps: [],
        noteCount: 0,
        rangeLabel: rangeLabel[range],
      });
      setSummaryError(null);
      return;
    }

    setIsGeneratingSummary(true);
    setSummaryError(null);

    try {
      const apiResponse = await fetch("/api/summaries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          member: selectedMember,
          notes: notesForSummary,
          prompt: summaryPrompt,
          rangeLabel: rangeLabel[range],
        }),
      });

      const payload = await apiResponse.json();

      if (!apiResponse.ok) {
        throw new Error(payload.error || "Summary generation failed.");
      }

      setSummary(payload as GeneratedSummary);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Summary generation failed.";
      setSummaryError(message);
    } finally {
      setIsGeneratingSummary(false);
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-stone-900">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top_left,_rgba(255,222,173,0.45),_transparent_45%),radial-gradient(circle_at_top_right,_rgba(185,226,255,0.38),_transparent_35%)]" />
      <div className="relative mx-auto max-w-[1600px] px-4 py-6 sm:px-6 xl:px-8">
        <TopBar
          searchValue={searchValue}
          onSearchChange={setSearchValue}
          promptValue={quickPromptValue}
          onPromptChange={setQuickPromptValue}
          onPromptSubmit={handleQuickPromptSubmit}
          captureStatus={captureStatus}
        />

        <div className="mt-6 grid gap-6 xl:grid-cols-[300px_minmax(0,1fr)_380px]">
          <Sidebar
            members={filteredMembers}
            selectedMemberId={selectedMember.id}
            onSelectMember={setSelectedMemberId}
            noteCounts={noteCounts}
            openFollowUps={openFollowUps}
          />

          <main className="space-y-6">
            <MemberOverview
              member={selectedMember}
              noteCount={notesForSelectedMember.length}
              openFollowUps={openFollowUps[selectedMember.id] ?? 0}
              latestActivity={notesForSelectedMember[0] ? formatShortDate(notesForSelectedMember[0].createdAt) : "No notes"}
            />

            <QuickCaptureCard
              memberName={selectedMember.name}
              draftText={draftText}
              draftTags={draftTags}
              followUpDate={followUpDate}
              selectedCategory={selectedCategory}
              categories={categories}
              onDraftTextChange={setDraftText}
              onDraftTagsChange={setDraftTags}
              onFollowUpDateChange={setFollowUpDate}
              onSelectCategory={setSelectedCategory}
              onSave={handleSelectedNoteSave}
            />

            <section className="rounded-[2rem] border border-white/70 bg-white/85 p-5 shadow-note">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
                    {selectedMember.name}'s notes
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-ink">Structured history for discussion prep</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {(["7d", "30d", "quarter", "all"] as DateRangeKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setRange(key)}
                      className={`rounded-full px-3 py-2 text-xs font-medium uppercase tracking-[0.18em] transition ${
                        range === key
                          ? "bg-stone-900 text-white"
                          : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                      }`}
                    >
                      {rangeLabel[key]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setCategoryFilter("all")}
                  className={`rounded-full px-3 py-2 text-xs font-medium transition ${
                    categoryFilter === "all"
                      ? "bg-stone-900 text-white"
                      : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                  }`}
                >
                  All categories
                </button>
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setCategoryFilter(category)}
                    className={`rounded-full px-3 py-2 text-xs font-medium transition ${
                      categoryFilter === category
                        ? "bg-stone-900 text-white"
                        : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                {filteredNotes.length > 0 ? (
                  <div className="columns-1 gap-4 xl:columns-2 2xl:columns-3">
                    {filteredNotes.map((note) => (
                      <NoteCard key={note.id} note={note} />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-[1.8rem] border border-dashed border-stone-300 bg-[#fffaf3] px-5 py-12 text-center">
                    <p className="text-base font-semibold text-ink">No notes in this filter slice</p>
                    <p className="mt-2 text-sm text-stone-600">
                      Try a different date range or add a new note for {selectedMember.name}.
                    </p>
                  </div>
                )}
              </div>
            </section>
          </main>

          <SummaryPanel
            member={selectedMember}
            prompt={summaryPrompt}
            range={range}
            isLoading={isGeneratingSummary}
            error={summaryError}
            onPromptChange={setSummaryPrompt}
            onGenerate={handleGenerateSummary}
            summary={summary}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
