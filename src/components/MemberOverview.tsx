import { TeamMember } from "../types";

interface MemberOverviewProps {
  member: TeamMember;
  noteCount: number;
  openFollowUps: number;
  latestActivity: string;
}

export function MemberOverview({
  member,
  noteCount,
  openFollowUps,
  latestActivity,
}: MemberOverviewProps) {
  return (
    <section className="rounded-[2rem] border border-white/70 bg-white/85 p-5 shadow-note">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-stone-500">
            {member.team}
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink">{member.name}</h2>
          <p className="mt-1 text-sm text-stone-600">
            {member.role} · Manager: {member.manager}
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-stone-700">{member.focus}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-[1.4rem] bg-[#fff7df] px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Notes</p>
            <p className="mt-2 text-2xl font-semibold text-ink">{noteCount}</p>
          </div>
          <div className="rounded-[1.4rem] bg-[#fde8dd] px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Follow-ups</p>
            <p className="mt-2 text-2xl font-semibold text-ink">{openFollowUps}</p>
          </div>
          <div className="rounded-[1.4rem] bg-[#e8f4ff] px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Latest note</p>
            <p className="mt-2 text-sm font-medium text-ink">{latestActivity}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
