# Task: Replace mock summary logic with a real OpenAI-backed prompt flow

## Plan
- [x] Add a server-side summary endpoint so the OpenAI API key is never exposed in the browser.
- [x] Connect the summary panel to the backend and add loading/error handling.
- [x] Add project files needed for safe GitHub publishing: `.gitignore`, `.env.example`, and setup docs.
- [x] Verify install, type-check, and build after the OpenAI integration.

## Progress Notes
- The current UI uses local mock summary logic only.
- The next change will keep note capture local and move consolidated summary generation to the OpenAI Responses API.
- The server integration will use an environment variable for `OPENAI_API_KEY` and a configurable model.

## Review
- OpenAI integration added:
  - [`server/index.mjs`](/app/opencode/GoogleKeep-like-UI/server/index.mjs)
  - OpenAI Responses API request moved to the server side
  - summary endpoint: `POST /api/summaries`
  - health endpoint: `GET /api/health`
- Frontend changes:
  - [`src/App.tsx`](/app/opencode/GoogleKeep-like-UI/src/App.tsx)
  - [`src/components/SummaryPanel.tsx`](/app/opencode/GoogleKeep-like-UI/src/components/SummaryPanel.tsx)
  - summary flow now calls the backend and shows loading/error states
- Project/publish support:
  - [`.gitignore`](/app/opencode/GoogleKeep-like-UI/.gitignore)
  - [`.env.example`](/app/opencode/GoogleKeep-like-UI/.env.example)
  - [`README.md`](/app/opencode/GoogleKeep-like-UI/README.md)
- Dependency/runtime updates:
  - [`package.json`](/app/opencode/GoogleKeep-like-UI/package.json)
  - [`vite.config.ts`](/app/opencode/GoogleKeep-like-UI/vite.config.ts)
- Verification:
  - `npm install` passed
  - `npx tsc --noEmit -p tsconfig.app.json` passed
  - `npm run build` passed
  - `node server/index.mjs` started successfully
  - `curl -s http://localhost:8787/api/health` returned `{"ok":true}`

---

# Task: Build the team-member review workspace from `PROMPT.md`

## Plan
- [x] Scaffold a minimal React + TypeScript + Vite + Tailwind frontend in this folder.
- [x] Replace the dashboard-style prototype with a person-centric review workspace UI.
- [x] Add realistic local data, structured note cards, selected-person views, and mock consolidated summary behavior.
- [x] Run the available verification steps and document any gaps.

## Progress Notes
- Working folder is now `/app/opencode/GoogleKeep-like-UI/`.
- The target currently contains only the prompt, the old JSX prototype, and local task files.
- Implementation goal is the actual UI, not another prompt or review note.

## Review
- App scaffold added:
  - [`package.json`](/app/opencode/GoogleKeep-like-UI/package.json)
  - [`vite.config.ts`](/app/opencode/GoogleKeep-like-UI/vite.config.ts)
  - [`tailwind.config.js`](/app/opencode/GoogleKeep-like-UI/tailwind.config.js)
  - [`src/main.tsx`](/app/opencode/GoogleKeep-like-UI/src/main.tsx)
  - [`src/index.css`](/app/opencode/GoogleKeep-like-UI/src/index.css)
- Main UI implementation:
  - [`src/App.tsx`](/app/opencode/GoogleKeep-like-UI/src/App.tsx)
  - [`src/components/TopBar.tsx`](/app/opencode/GoogleKeep-like-UI/src/components/TopBar.tsx)
  - [`src/components/Sidebar.tsx`](/app/opencode/GoogleKeep-like-UI/src/components/Sidebar.tsx)
  - [`src/components/MemberOverview.tsx`](/app/opencode/GoogleKeep-like-UI/src/components/MemberOverview.tsx)
  - [`src/components/QuickCaptureCard.tsx`](/app/opencode/GoogleKeep-like-UI/src/components/QuickCaptureCard.tsx)
  - [`src/components/NoteCard.tsx`](/app/opencode/GoogleKeep-like-UI/src/components/NoteCard.tsx)
  - [`src/components/SummaryPanel.tsx`](/app/opencode/GoogleKeep-like-UI/src/components/SummaryPanel.tsx)
- Supporting logic:
  - [`src/data/seed.ts`](/app/opencode/GoogleKeep-like-UI/src/data/seed.ts)
  - [`src/lib/notes.ts`](/app/opencode/GoogleKeep-like-UI/src/lib/notes.ts)
  - [`src/types.ts`](/app/opencode/GoogleKeep-like-UI/src/types.ts)
- Product behavior delivered:
  - global quick-capture prompt that files notes by detecting a team member name
  - separate selected-person views via sidebar selection and URL hash
  - structured note capture with category, tags, and follow-up date
  - filterable note history for the selected team member
  - mock consolidated summary generation for one selected person at a time
- Verification:
  - `npm install` completed successfully
  - `npx tsc --noEmit -p tsconfig.app.json` passed
  - `npm run build` passed
  - production build output generated under `dist/`

---

# Task: Rewrite Google Keep-like prompt for team-member review workspace

## Plan
- [x] Review the existing prompt artifact and restate the clarified product shape.
- [x] Update the prompt so it targets separate team-member pages, structured note capture, and person-specific consolidated retrieval.
- [x] Verify the updated prompt file and document the result.

## Progress Notes
- User clarified the goal is a person-centric review workspace:
  - separate page per team member
  - regular raw note entry
  - structured categories such as good work, concerns, and improvement points
  - prompt-based consolidated output for one specific person when needed
- Existing prompt is too generic and reads like a general Keep clone.

## Review
- File updated:
  - [`PROMPT.md`](/app/opencode/GoogleKeep-like-UI/PROMPT.md)
- Rewrite scope:
  - repositioned the app as a person-centric review workspace instead of a generic Keep clone
  - specified separate team-member pages/views
  - added structured note categories and person-specific summary queries
  - added implementation guardrails to avoid dashboard/CRM drift
- Verification:
  - read back the full file after rewrite
  - final artifact length: 140 lines

---

# Task: Add reusable Google Keep-like UI prompt in `/app/opencode/GoogleKeep-like-UI/`

## Plan
- [x] Inspect the target directory and choose a single artifact for the prompt content.
- [x] Write a reusable prompt document for Codex/ChatGPT focused on a Google Keep-inspired UI.
- [x] Verify the file content in place and document the result.

## Progress Notes
- User wants the earlier Google Keep-like UI prompt/details written into `/app/opencode/GoogleKeep-like-UI/`.
- Target directory exists and is currently empty.

## Review
- File added:
  - [`PROMPT.md`](/app/opencode/GoogleKeep-like-UI/PROMPT.md)
- Content written:
  - main build prompt for a Google Keep-inspired notes UI
  - optional visual-direction block
  - follow-up refinement prompt
  - short usage notes
- Verification:
  - confirmed the target directory existed before writing
  - read back the file after creation
  - final artifact length: 73 lines
