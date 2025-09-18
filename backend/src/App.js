// src/routes/ai.js
import dotenv from 'dotenv';
dotenv.config();

import { Router } from "express";
import OpenAI from "openai";

const router = Router();

import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});


router.post("/suggest", async (req, res) => {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "system", content: "Analyze GitHub profile and give suggestions." }],
    });

    res.json({ suggestions: completion.choices[0].message.content });
  } catch (error) {
    console.error("AI route error:", error);
    res.status(500).json({ error: "AI response failed", details: error });
  }
});

export default router;
