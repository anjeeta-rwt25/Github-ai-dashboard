// src/routes/ai.js
import express from "express";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();
const router = express.Router();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// Simple in-memory cache (reset when server restarts)
const cache = {};

// --- helper: retry with backoff ---
async function safeGenerate(prompt, retries = 2) {
  try {
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (err) {
    const msg = err.message || "";
    if (retries > 0 && msg.includes("429")) {
      // try to extract retry time from error text
      const match = msg.match(/retry in (\d+(\.\d+)?)s/);
      const waitMs = match ? parseFloat(match[1]) * 1000 : 5000;

      console.warn(`Rate limit hit, retrying in ${waitMs / 1000}s...`);
      await new Promise((res) => setTimeout(res, waitMs));
      return safeGenerate(prompt, retries - 1);
    }
    throw err;
  }
}

// --- main AI route ---
router.post("/", async (req, res) => {
  try {
    const { prompt, stats, languages, repos } = req.body;

    let finalPrompt;
    let cacheKey;

    if (repos || stats || languages) {
      // GitHub profile analysis
      finalPrompt = `
        You are an expert software reviewer.
        Analyze this GitHub profile and give **clear, actionable suggestions** 
        under these categories:
        1. Code Quality
        2. Repository Visibility
        3. Collaboration Potential
        4. Overall GitHub Profile

        Stats: ${JSON.stringify(stats)}
        Languages: ${JSON.stringify(languages)}
        Repos: ${JSON.stringify(repos)}
      `;

      cacheKey = "profile:" + JSON.stringify({ stats, languages, repos });
    } else if (prompt) {
      // General chatbot
      finalPrompt = prompt;
      cacheKey = "chat:" + prompt;
    } else {
      return res.status(400).json({ error: "Invalid request body" });
    }

    // return cached if available
    if (cache[cacheKey]) {
      return res.json(cache[cacheKey]);
    }

    const text = await safeGenerate(finalPrompt);

    const responseData =
      repos || stats || languages ? { suggestions: text } : { reply: text };

    // cache response
    cache[cacheKey] = responseData;

    res.json(responseData);
  } catch (err) {
    console.error("AI error:", err);
    res
      .status(500)
      .json({ error: "AI response failed", details: err.message });
  }
});

// --- summary route ---
router.post("/summarise", async (req, res) => {
  try {
    const { suggestions } = req.body;

    const prompt = `Summarise these GitHub improvement suggestions into 5 key actionable bullet points:\n${suggestions}`;

    const cacheKey = "summary:" + suggestions;
    if (cache[cacheKey]) {
      return res.json({ summary: cache[cacheKey] });
    }

    const text = await safeGenerate(prompt);
    cache[cacheKey] = text;

    res.json({ summary: text });
  } catch (error) {
    console.error("Error summarising:", error);
    res.status(500).json({ error: "Summarisation failed" });
  }
});

export default router;
