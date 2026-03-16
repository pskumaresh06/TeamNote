export default function TeamKeepPrototype() {
  const members = [
    {
      id: 1,
      name: "Arun",
      role: "Developer",
      lastUpdated: "Today, 9:30 AM",
      notes: [
        "Working on API integration",
        "Blocked by test environment access",
        "Needs follow-up before Friday review",
      ],
      tags: ["Blocker", "Sprint 12"],
    },
    {
      id: 2,
      name: "Divya",
      role: "QA",
      lastUpdated: "Yesterday, 6:00 PM",
      notes: [
        "Regression testing completed for module A",
        "Found 2 medium priority bugs",
      ],
      tags: ["QA", "Ready for review"],
    },
    {
      id: 3,
      name: "Karthik",
      role: "Designer",
      lastUpdated: "Today, 8:15 AM",
      notes: [
        "Shared revised dashboard mockups",
        "Waiting for stakeholder comments",
      ],
      tags: ["Design", "Pending feedback"],
    },
  ];

  return (
    <div className="min-h-screen bg-stone-50 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-stone-900">
              Team Notes Hub
            </h1>
            <p className="mt-1 text-sm text-stone-600">
              A Google Keep style workspace for capturing and retrieving team updates.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              placeholder="Search by team member, tag, blocker..."
              className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:ring-2 focus:ring-stone-300 sm:w-80"
            />
            <button className="rounded-2xl bg-stone-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:opacity-90">
              New Note
            </button>
          </div>
        </div>

        <div className="mb-6 grid gap-4 md:grid-cols-4">
          <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
            <p className="text-sm text-stone-500">Team Members</p>
            <p className="mt-2 text-3xl font-semibold text-stone-900">12</p>
          </div>
          <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
            <p className="text-sm text-stone-500">Open Blockers</p>
            <p className="mt-2 text-3xl font-semibold text-stone-900">4</p>
          </div>
          <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
            <p className="text-sm text-stone-500">Updated Today</p>
            <p className="mt-2 text-3xl font-semibold text-stone-900">7</p>
          </div>
          <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
            <p className="text-sm text-stone-500">Upcoming Discussions</p>
            <p className="mt-2 text-3xl font-semibold text-stone-900">3</p>
          </div>
        </div>

        <div className="mb-6 grid gap-6 lg:grid-cols-[1.2fr_2fr]">
          <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
            <h2 className="text-lg font-semibold text-stone-900">Quick Prompt Entry</h2>
            <p className="mt-1 text-sm text-stone-600">
              Enter updates in natural language and let the system structure them.
            </p>

            <div className="mt-4 rounded-2xl border border-dashed border-stone-300 bg-stone-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
                Example prompt
              </p>
              <p className="mt-2 text-sm text-stone-700">
                “Update Arun: API integration is 80% complete, blocked by staging access,
                needs help from DevOps, follow up on Thursday.”
              </p>
            </div>

            <textarea
              rows={8}
              placeholder="Type your update here..."
              className="mt-4 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:ring-2 focus:ring-stone-300"
            />

            <div className="mt-4 flex flex-wrap gap-3">
              <button className="rounded-2xl bg-stone-900 px-4 py-2.5 text-sm font-medium text-white">
                Save Note
              </button>
              <button className="rounded-2xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-medium text-stone-700">
                Convert to Summary
              </button>
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-stone-900">Recent Team Notes</h2>
              <select className="rounded-2xl border border-stone-200 bg-white px-4 py-2 text-sm text-stone-700 shadow-sm outline-none">
                <option>All notes</option>
                <option>Blockers</option>
                <option>Needs attention</option>
                <option>Ready for discussion</option>
              </select>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {members.map((member) => (
                <div
                  key={member.id}
                  className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold text-stone-900">{member.name}</h3>
                      <p className="text-sm text-stone-500">{member.role}</p>
                    </div>
                    <span className="rounded-full bg-stone-100 px-3 py-1 text-xs text-stone-600">
                      {member.lastUpdated}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2">
                    {member.notes.map((note, index) => (
                      <div key={index} className="rounded-2xl bg-stone-50 p-3 text-sm text-stone-700">
                        {note}
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {member.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-stone-200 bg-white px-3 py-1 text-xs text-stone-600"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
            <h2 className="text-lg font-semibold text-stone-900">Discussion Prep</h2>
            <p className="mt-1 text-sm text-stone-600">
              Pull key points before meeting with a team member or your manager.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
              <input
                placeholder="Ask: What are Arun’s blockers this week?"
                className="rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:ring-2 focus:ring-stone-300"
              />
              <button className="rounded-2xl bg-stone-900 px-5 py-3 text-sm font-medium text-white">
                Get Summary
              </button>
            </div>
            <div className="mt-4 rounded-2xl bg-stone-50 p-4 text-sm text-stone-700">
              Example output: Arun is progressing on API integration, but staging access is blocking completion. He needs DevOps support and should be reviewed again on Thursday.
            </div>
          </div>

          <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
            <h2 className="text-lg font-semibold text-stone-900">Suggested Data Model</h2>
            <div className="mt-4 space-y-3 text-sm text-stone-700">
              <div className="rounded-2xl bg-stone-50 p-4">
                <strong>Team Member:</strong> name, role, manager, project, status
              </div>
              <div className="rounded-2xl bg-stone-50 p-4">
                <strong>Update Note:</strong> date, progress, blockers, risks, next action, priority
              </div>
              <div className="rounded-2xl bg-stone-50 p-4">
                <strong>Query Layer:</strong> weekly summary, blockers by member, discussion prep, historical trends
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
