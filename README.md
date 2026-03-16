# Team Review Workspace

A Google Keep-inspired UI for capturing team-member notes and generating consolidated discussion summaries.

## What it does

- Keeps one focused page per team member
- Lets you capture raw notes quickly and tag them with structure
- Generates a consolidated summary for the selected person using OpenAI

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy the environment template and add your OpenAI API key:

```bash
cp .env.example .env
```

3. Edit `.env` and set:

```bash
OPENAI_API_KEY=your_real_key
OPENAI_MODEL=gpt-5-mini
PORT=8787
```

## Run locally

Use one command to start both the API server and the Vite frontend:

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- API server: `http://localhost:8787`

## Production build

```bash
npm run build
npm run start
```

## GitHub

If this folder is not a Git repo yet:

```bash
git init
git add .
git commit -m "Initial team review workspace"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

If it is already a Git repo:

```bash
git status
git add .
git commit -m "Add OpenAI-backed team review workspace"
git push
```

## Notes

- `.env` is ignored and should not be committed.
- `node_modules` and `dist` are ignored.
- The summary flow uses the OpenAI Responses API from the server, not from the browser.
