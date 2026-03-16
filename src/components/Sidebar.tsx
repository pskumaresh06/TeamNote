import { TeamMember } from "../types";

interface SidebarProps {
  members: TeamMember[];
  selectedMemberId: string;
  onSelectMember: (memberId: string) => void;
  noteCounts: Record<string, number>;
  openFollowUps: Record<string, number>;
}

export function Sidebar({
  members,
  selectedMemberId,
  onSelectMember,
  noteCounts,
  openFollowUps,
}: SidebarProps) {
  return (
    <aside className="rounded-[2rem] border border-white/70 bg-[#fffaf3] p-4 shadow-note">
      <div className="mb-4 flex items-center justify-between px-2">
        <div>
          <h2 className="text-base font-semibold text-ink">People</h2>
          <p className="text-sm text-stone-500">One focused page per team member</p>
        </div>
        <div className="rounded-full bg-stone-900 px-3 py-1 text-xs font-medium text-white">
          {members.length}
        </div>
      </div>

      <div className="space-y-2">
        {members.map((member) => {
          const isActive = member.id === selectedMemberId;

          return (
            <button
              key={member.id}
              type="button"
              onClick={() => onSelectMember(member.id)}
              className={`w-full rounded-[1.5rem] border px-4 py-4 text-left transition ${
                isActive
                  ? "border-stone-900 bg-stone-900 text-white shadow-note"
                  : "border-stone-200 bg-white text-stone-800 hover:border-stone-300 hover:bg-stone-50"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-sm font-semibold ${
                    isActive ? "bg-white/15 text-white" : "bg-stone-100 text-stone-700"
                  }`}
                >
                  {member.name
                    .split(" ")
                    .map((token) => token[0])
                    .join("")}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">{member.name}</p>
                      <p className={`text-xs ${isActive ? "text-stone-300" : "text-stone-500"}`}>
                        {member.role}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        isActive ? "bg-white/10 text-white" : "bg-stone-100 text-stone-600"
                      }`}
                    >
                      {noteCounts[member.id]} notes
                    </span>
                  </div>
                  <p className={`mt-2 line-clamp-2 text-xs leading-5 ${isActive ? "text-stone-300" : "text-stone-600"}`}>
                    {member.focus}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-[11px]">
                    <span className={isActive ? "text-stone-300" : "text-stone-500"}>{member.team}</span>
                    <span className={isActive ? "text-amber-200" : "text-amber-700"}>
                      {openFollowUps[member.id]} follow-ups
                    </span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
