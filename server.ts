import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json());

  // Gemini AI endpoint
  app.post('/api/chat', async (req, res) => {
    try {
      const { prompt, context } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: 'GEMINI_API_KEY is not configured in environment secrets.' });
      }

      const ai = new GoogleGenAI({ apiKey });
      const systemInstruction = `You are an expert VHDL and Digital Logic Design professor and lab instructor for EET1211 (Digital Logic Design Laboratory at Siksha 'O' Anusandhan University). You help students understand VHDL code (entity, architecture, behavioral, dataflow, structural), logic gates, boolean minimization, adders, subtractors, encoders, decoders, multiplexers, demultiplexers, testbenches, simulation, and synthesis. Be encouraging, precise, and provide clean VHDL code examples when asked.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          { role: 'user', parts: [{ text: `${systemInstruction}\n\nContext: ${context || 'General Lab assistance'}\n\nQuestion/Prompt: ${prompt}` }] }
        ]
      });

      res.json({ reply: response.text });
    } catch (error: any) {
      console.error('Gemini API error:', error);
      res.status(500).json({ error: error.message || 'Failed to generate AI response' });
    }
  });

  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa'
  });

  app.use(vite.middlewares);

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
