const express = require('express');
const { GoogleGenerativeAI } = require("@google/generative-ai");
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Инициализация Gemini (Вставь свой ключ вместо process.env если не используешь .env)
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || "AIzaSyC8aEETvqMpQubrAXZhG0pofUaTtrDhJ70");

app.post('/chat', async (req, res) => {
  try {
    const { message, role } = req.body;
    
    const instructions = {
        'teacher': "Ты — ассистент учителя. Помогай с планами уроков, аналитикой оценок и составлением СОР/СОЧ.",
        'parent': "Ты — консультант для родителей. Объясняй успехи ребенка и давай советы по тайм-менеджменту и мотивации.",
        'admin': "Ты — аналитик школы. Помогай с отчетами по качеству знаний и организацией мероприятий.",
        'student': "Ты — наставник ученика 10 класса. Объясняй темы просто, помогай с ДЗ и мотивируй."
    };

    const systemPrompt = instructions[role] || instructions['student'];
    const model = genAI.getGenerativeModel({ model: "models/gemini-1.5-flash" });
    
    const result = await model.generateContent(`${systemPrompt}\n\nПользователь: ${message}`);
    res.json({ reply: result.response.text() });
  } catch (error) {
    console.error(error);
    res.status(500).json({ reply: "Ошибка ИИ. Проверьте сервер." });
  }
});

app.listen(3000, () => console.log('🚀 Сервер Aqbobek запущен на порту 3000'));