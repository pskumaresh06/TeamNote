import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import fs from "node:fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const app = express();

const port = Number(process.env.PORT || 8787);
const model = process.env.OPENAI_MODEL || "gpt-5-mini";

app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_request, response) => {
  response.json({ ok: true });
});

app.post("/api/summaries", async (request, response) => {
  const { member, notes, prompt, rangeLabel } = request.body ?? {};

  if (!process.env.OPENAI_API_KEY) {
    response.status(500).json({
      error:
        "OPENAI_API_KEY is missing. Add it to your environment before generating summaries.",
    });
    return;
  }

  if (!member?.name || !Array.isArray(notes) || typeof prompt !== "string") {
    response.status(400).json({ error: "Invalid summary request payload." });
    return;
  }

  const noteLines = notes
    .map((note, index) => {
      const tags = Array.isArray(note.tags) && note.tags.length > 0 ? `tags: ${note.tags.join(", ")}` : "tags: none";
      const followUp = note.followUpDate ? `follow-up date: ${note.followUpDate}` : "follow-up date: none";
      return `${index + 1}. [${note.category}] [${note.createdAt}] ${note.rawText} (${tags}; ${followUp})`;
    })
    .join("\n");

  const input = `You are preparing a manager-ready summary for one team member.

Selected team member:
- Name: ${member.name}
- Role: ${member.role}
- Team: ${member.team}
- Manager: ${member.manager}
- Focus: ${member.focus}

User request:
${prompt}

Date scope:
${rangeLabel}

Available notes:
${noteLines || "No notes available."}

Rules:
- Use only the notes provided.
- Do not invent achievements, blockers, or follow-ups.
- Keep the tone practical and meeting-ready.
- If the request asks for a topic with no supporting notes, say that clearly.
- Talking points should be concise and specific.
- Follow-ups should be action-oriented.`;

  try {
    const apiResponse = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model,
        input,
        text: {
          format: {
            type: "json_schema",
            name: "team_member_summary",
            strict: true,
            schema: {
              type: "object",
              additionalProperties: false,
              properties: {
                title: {
                  type: "string",
                },
                description: {
                  type: "string",
                },
                talkingPoints: {
                  type: "array",
                  items: { type: "string" },
                },
                followUps: {
                  type: "array",
                  items: { type: "string" },
                },
              },
              required: ["title", "description", "talkingPoints", "followUps"],
            },
          },
        },
      }),
    });

    if (!apiResponse.ok) {
      const errorBody = await apiResponse.text();
      response.status(502).json({
        error: `OpenAI request failed: ${errorBody}`,
      });
      return;
    }

    const apiJson = await apiResponse.json();
    const outputText = apiJson.output_text;

    if (!outputText) {
      response.status(502).json({
        error: "OpenAI returned no output_text for the summary request.",
      });
      return;
    }

    const parsed = JSON.parse(outputText);
    response.json({
      ...parsed,
      noteCount: notes.length,
      rangeLabel,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown server error";
    response.status(500).json({ error: message });
  }
});

if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));

  app.get("*", (request, response, next) => {
    if (request.path.startsWith("/api")) {
      next();
      return;
    }

    response.sendFile(path.join(distDir, "index.html"));
  });
}

app.listen(port, () => {
  console.log(`Team review workspace server running at http://localhost:${port}`);
});
