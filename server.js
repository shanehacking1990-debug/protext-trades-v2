// server.js

import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import OpenAI from "openai";

// Initialize Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenAI (only once)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,//
});

// API endpoint
app.post("/api/chatgpt", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || prompt.trim() === "") {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a professional assistant that improves service descriptions for tradespeople."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
    });

    const text = completion.choices?.[0]?.message?.content || "";

    res.json({ text });

  } catch (error) {
    console.error("OpenAI Error:", error.response?.data || error.message);
    res.status(500).json({ error: "OpenAI request failed" });
  }
});

// Serve frontend (make sure index.html is in /public)
app.use(express.static("public"));

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});