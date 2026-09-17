import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Increase JSON body payload size to accommodate audio base64 data
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Initialize Gemini SDK with telemetry header
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", hasApiKey: Boolean(process.env.GEMINI_API_KEY) });
});

// API endpoint to analyze sales call audio
app.post("/api/analyze-call", async (req, res) => {
  try {
    const { audioBase64, mimeType, callTitle, durationSeconds: clientDuration } = req.body;

    if (!audioBase64) {
      return res.status(400).json({ error: "Missing audioBase64 payload" });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(500).json({
        error: "GEMINI_API_KEY environment variable is not configured.",
      });
    }

    const prompt = `You are a world-class Executive Sales Intelligence & Coaching Platform (like Gong or Chorus).
Analyze this uploaded sales call audio carefully.

Perform comprehensive audio analysis:
1. Diarize the conversation between Speaker A (the salesperson / account executive) and Speaker B (the prospect / buyer).
2. Generate timestamped transcript segments with sentiment and engagement scores.
3. Generate a sentiment and engagement timeline graph spanning across the call.
4. Generate an AI Coaching Card featuring:
   - An overall score (0-100) and verdict.
   - Talk-to-listen ratio analysis.
   - EXACTLY 3 distinct things the salesperson did well (with direct quotes, timestamps, and why it was effective).
   - EXACTLY 3 distinct missed opportunities (with direct quotes, timestamps, what was missed, and verbatim suggested alternative script).
   - Actionable practice drill.

Return your response strictly as valid JSON matching this schema:
{
  "callTitle": "Descriptive title for the call",
  "callDate": "Today's date or call date",
  "durationFormatted": "MM:SS",
  "durationSeconds": number,
  "speakerNames": {
    "Speaker A": "Sales Rep (or recognized name)",
    "Speaker B": "Prospect (or recognized name)"
  },
  "transcript": [
    {
      "id": "seg-1",
      "speaker": "Speaker A" | "Speaker B",
      "speakerRole": "Sales Rep" | "Prospect",
      "startTime": "00:05",
      "endTime": "00:18",
      "startSeconds": 5,
      "endSeconds": 18,
      "text": "Exact words spoken",
      "sentiment": "positive" | "neutral" | "negative" | "hesitant",
      "engagementScore": 85,
      "keyTag": "objection" | "value_pitch" | "discovery_question" | "pricing" | "closing" | "rapport"
    }
  ],
  "sentimentTimeline": [
    {
      "timestamp": "00:30",
      "timeSeconds": 30,
      "overallEngagement": 75,
      "prospectEngagement": 70,
      "repEngagement": 80,
      "prospectSentiment": 40,
      "keyMoment": {
        "type": "peak_interest" | "objection_raised" | "price_concern" | "breakthrough" | "cooling_off",
        "label": "Short label",
        "description": "Explanation of what happened",
        "quote": "Key quote if applicable"
      }
    }
  ],
  "coachingCard": {
    "overallScore": 82,
    "overallVerdict": "Strong Discovery with Upsell Potential",
    "executiveSummary": "Concise 2-3 sentence overview of the sales rep's performance.",
    "talkListenRatio": {
      "repPercent": 48,
      "prospectPercent": 52,
      "status": "optimal" | "rep_talking_too_much" | "prospect_passive",
      "feedback": "Specific feedback on pacing and conversational dominance."
    },
    "keyMetrics": {
      "questionsAsked": 7,
      "objectionsHandled": 2,
      "longestMonologueSeconds": 38,
      "paceWordsPerMinute": 142
    },
    "threeThingsDoneWell": [
      {
        "id": "win-1",
        "title": "Title of first strength",
        "timestamp": "01:15",
        "timeSeconds": 75,
        "quote": "Quote demonstrating skill",
        "analysis": "In-depth breakdown of why this worked so well.",
        "category": "discovery" | "objection_handling" | "rapport" | "closing" | "value_proposition" | "pacing"
      },
      {
        "id": "win-2",
        "title": "Title of second strength",
        "timestamp": "03:40",
        "timeSeconds": 220,
        "quote": "Quote demonstrating skill",
        "analysis": "In-depth breakdown of why this worked so well.",
        "category": "discovery" | "objection_handling" | "rapport" | "closing" | "value_proposition" | "pacing"
      },
      {
        "id": "win-3",
        "title": "Title of third strength",
        "timestamp": "06:10",
        "timeSeconds": 370,
        "quote": "Quote demonstrating skill",
        "analysis": "In-depth breakdown of why this worked so well.",
        "category": "discovery" | "objection_handling" | "rapport" | "closing" | "value_proposition" | "pacing"
      }
    ],
    "threeMissedOpportunities": [
      {
        "id": "opp-1",
        "title": "Title of first missed opportunity",
        "timestamp": "02:10",
        "timeSeconds": 130,
        "quote": "Quote showing where rep faltered",
        "analysis": "What the rep missed or where value was lost.",
        "suggestedScript": "Verbatim recommended script the rep should have delivered instead.",
        "category": "discovery" | "objection_handling" | "rapport" | "closing" | "value_proposition" | "pacing"
      },
      {
        "id": "opp-2",
        "title": "Title of second missed opportunity",
        "timestamp": "04:55",
        "timeSeconds": 295,
        "quote": "Quote showing where rep faltered",
        "analysis": "What the rep missed or where value was lost.",
        "suggestedScript": "Verbatim recommended script the rep should have delivered instead.",
        "category": "discovery" | "objection_handling" | "rapport" | "closing" | "value_proposition" | "pacing"
      },
      {
        "id": "opp-3",
        "title": "Title of third missed opportunity",
        "timestamp": "07:20",
        "timeSeconds": 440,
        "quote": "Quote showing where rep faltered",
        "analysis": "What the rep missed or where value was lost.",
        "suggestedScript": "Verbatim recommended script the rep should have delivered instead.",
        "category": "discovery" | "objection_handling" | "rapport" | "closing" | "value_proposition" | "pacing"
      }
    ],
    "actionableDrill": {
      "title": "Drill name (e.g., The 3-Second Pause Before Objection Counter)",
      "description": "How the rep can practice this skill before their next call.",
      "practicePrompt": "A mock prospect objection for the rep to practice responding to."
    }
  }
}

Ensure there are exactly 3 items in threeThingsDoneWell and exactly 3 items in threeMissedOpportunities.`;

    const normalizedMime = mimeType || "audio/mp3";
    const audioPart = {
      inlineData: {
        mimeType: normalizedMime,
        data: audioBase64,
      },
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: {
        parts: [audioPart, { text: prompt }],
      },
      config: {
        responseMimeType: "application/json",
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("No response received from Gemini model.");
    }

    let parsedResult;
    try {
      parsedResult = JSON.parse(responseText.trim());
    } catch (parseErr) {
      // Clean possible markdown code fences
      const cleaned = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
      parsedResult = JSON.parse(cleaned);
    }

    // Ensure required top-level IDs and defaults
    parsedResult.id = "call-" + Date.now();
    if (callTitle && !parsedResult.callTitle) {
      parsedResult.callTitle = callTitle;
    }
    if (clientDuration && (!parsedResult.durationSeconds || parsedResult.durationSeconds <= 0)) {
      parsedResult.durationSeconds = clientDuration;
      const mins = Math.floor(clientDuration / 60).toString().padStart(2, "0");
      const secs = Math.floor(clientDuration % 60).toString().padStart(2, "0");
      parsedResult.durationFormatted = `${mins}:${secs}`;
    }

    res.json({ success: true, analysis: parsedResult });
  } catch (error: any) {
    console.error("Call analysis failed:", error);
    res.status(500).json({
      error: error?.message || "Failed to analyze sales call audio",
    });
  }
});

// Interactive AI Sales Coach Chat endpoint (for follow-up questions & drill sparring)
app.post("/api/coach-chat", async (req, res) => {
  try {
    const { message, callContext } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Missing message" });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(500).json({ error: "GEMINI_API_KEY not configured" });
    }

    const systemInstruction = `You are an elite Sales Performance Coach analyzing a sales call.
Context of the analyzed call:
Call Title: ${callContext?.callTitle || "Sales Discovery Call"}
Score: ${callContext?.coachingCard?.overallScore || 80}/100
Talk Ratio: ${callContext?.coachingCard?.talkListenRatio?.repPercent || 50}% Rep vs ${callContext?.coachingCard?.talkListenRatio?.prospectPercent || 50}% Prospect
Key Wins: ${JSON.stringify(callContext?.coachingCard?.threeThingsDoneWell?.map((w: any) => w.title) || [])}
Missed Opportunities: ${JSON.stringify(callContext?.coachingCard?.threeMissedOpportunities?.map((m: any) => m.title) || [])}

Provide direct, actionable, practical advice. Use real sales frameworks (MEDDPICC, Challenger, SPICED, Sandler) where appropriate. Keep answers structured, inspiring, and concise.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: message,
      config: {
        systemInstruction,
      },
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Coach chat error:", error);
    res.status(500).json({ error: error?.message || "Coach chat failed" });
  }
});

// Vite middleware & Static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Sales Coaching Intelligence platform running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
