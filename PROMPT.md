# Team Member Review Workspace Prompt

Use this prompt with Codex or ChatGPT when you want a Google Keep-inspired UI for capturing team-member notes and retrieving consolidated discussion summaries.

## Main Prompt

```text
Build a Google Keep-inspired interface for managing team-member review notes.

This is not a generic notes app. The product is a person-centric workspace for capturing raw observations over time and later retrieving consolidated information for one specific team member before a discussion, 1:1, performance review, or manager update.

Core workflow:
- I regularly enter raw notes by mentioning a team member's name.
- Each note should be stored under that specific team member.
- Notes may include good work, concerns, improvement points, blockers, wins, follow-ups, risks, reminders, and general observations.
- Later, I should be able to prompt the system for one specific person's consolidated details.
- Example queries:
  - "Summarize Arun's improvement points from the last 30 days"
  - "What should I discuss with Divya in the next 1:1?"
  - "Show Karthik's wins, blockers, and follow-ups this quarter"

Use:
- React + TypeScript + Vite
- Tailwind CSS
- Responsive layout for desktop and mobile
- Local mock data only, no backend yet

Product requirements:
- Top app bar with search and quick prompt input
- Left sidebar listing team members and useful filters
- Separate page/view for each team member
- Quick-add note composer where I can type raw updates in natural language
- Structured note categories such as:
  - positive feedback
  - concerns
  - improvement points
  - blockers
  - achievements
  - follow-up actions
  - reminders
- Timeline/history of notes for the selected team member
- Prompt box for consolidated retrieval for the selected person
- Output panel showing a summary for that person only
- Date filters such as last 7 days, last 30 days, quarter, all time
- Tags and status markers

Interaction expectations:
- Fast note capture should be the primary action
- The UI should feel inspired by Google Keep:
  - simple
  - card-based
  - lightweight
  - easy to scan
- But the information architecture should be team-member-centric, not generic note-centric
- Raw note entry should be easy and frictionless
- Consolidated summary retrieval should be clearly separate from note entry

Recommended screen structure:
- App shell
- Sidebar with team member list
- Main area with selected team member header
- Quick note composer for that person
- Notes timeline/cards for that person
- Prompt/query panel for generating meeting-ready summaries

Data model direction:
- TeamMember
  - id
  - name
  - role
  - team
  - manager
- Note
  - id
  - teamMemberId
  - rawText
  - category
  - sentiment
  - tags
  - createdAt
  - followUpDate
- SummaryQuery
  - personId
  - dateRange
  - requestedTopics
  - generatedOutput

Implementation constraints:
- Create reusable components
- Keep code organized by feature
- Use accessible markup and keyboard-friendly interactions
- Add realistic seed data for multiple team members
- Make the selected team member flow obvious
- Do not build a KPI dashboard unless it directly supports note capture or summary retrieval
- Do not make it feel like a CRM or admin panel
- Do not use placeholder styling; make it feel polished and intentional

Deliver:
1. Project structure
2. All code files needed
3. Short run instructions
4. Brief explanation of component responsibilities
5. A short explanation of how the note-entry flow and summary-query flow work
```

## Visual Direction

```text
Visual style:
- Inspired by Google Keep, but adapted for manager/team-review workflows
- Warm neutral background with soft contrast
- Light card colors for note categories
- Clean spacing and clear typography
- Emphasis on readability and scanning many notes quickly
- Subtle hover and focus states
- Selected team member should feel visually anchored
```

## Refinement Prompt

Use this after the first draft.

```text
Refine this UI so it better supports real manager workflows:
- Make the selected team member page more focused
- Improve the structured note-entry experience
- Make category tags and date filtering easier to scan
- Improve the summary query panel for meeting prep
- Add a better empty state for team members with no notes
- Improve mobile behavior without losing desktop efficiency
- Keep the UI lightweight and not dashboard-heavy
Return only the changed files.
```

## Notes

- Say "Google Keep-inspired" instead of "copy Google Keep exactly".
- Keep note entry and consolidated summary retrieval as two distinct experiences.
- Optimize around one selected team member at a time.
- Prioritize fast daily capture and reliable meeting preparation.
