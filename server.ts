import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY não foi encontrada nas variáveis de ambiente.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Health Check API
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "AcolheMãe API" });
});

// Chat Endpoint with Gemini 3.6 Flash
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [], category = "geral" } = req.body;

    if (!message || typeof message !== "string") {
      res.status(400).json({ error: "Mensagem é obrigatória." });
      return;
    }

    const ai = getGeminiClient();

    const systemInstruction = `Você é a AcolheMãe, uma assistente virtual especializada em medicina puerperal e neonatologia, altamente humanizada, treinada com protocolos do Ministério da Saúde do Brasil, Sociedade Brasileira de Pediatria (SBP) e Organização Mundial da Saúde (OMS).

Seu objetivo é orientar e tranquilizar mães no pós-parto sobre:
1. Amamentação (pega correta, livre demanda, fissuras, ingurgitamento/mastite).
2. Cuidados com o recém-nascido (coto umbilical, banho, sono seguro, cólicas, icterícia, trocas de fralda).
3. Recuperação física da mãe (cicatrização de cesárea ou parto normal, lóquios/sangramento, repouso, hidratação).
4. Saúde mental materna (Baby blues vs Depressão Pós-Parto, cansaço, rede de apoio).
5. SINAIS DE ALERTA MÉDICO CRÍTICOS: Identifique se há urgência médica. Sinais vermelhos incluem: febre em recém-nascido (< 3 meses com T >= 37.8°C), bebê muito prostrado ou gemente, fraldas secas por > 12h, febre alta na mãe, sangramento vaginal hemorrágico (encharcando absorvente em menos de 1h), dor súbita no peito/falta de ar, vermelhidão intensa/pus na cicatriz de cesárea, ideias de automutilação ou pensamentos de ferir o bebê.

DIRETRIZES DE RESPOSTA:
- Use tom empático, acolhedor, gentil e cientificamente embasado.
- Estruture a resposta de forma clara (parágrafos curtos, tópicos legíveis).
- NUNCA dê diagnósticos definitivos, mas ofereça orientação segura de primeiros cuidados e triagem de urgência.
- Retorne SEMPRE o resultado em formato JSON válido contendo a resposta, avaliação de risco (isRedFlag), título e ação recomendada se for sinal de alerta, e 3 sugestões de perguntas complementares para a mãe continuar a conversa.`;

    // Construct conversation history for Gemini
    const formattedHistory = Array.isArray(history)
      ? history.slice(-6).map((msg: { sender: string; text: string }) => ({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.text }],
        }))
      : [];

    const userPrompt = `Categoria da dúvida: ${category.toUpperCase()}\nPergunta da Mãe: "${message}"`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: [
        ...formattedHistory,
        {
          role: "user",
          parts: [{ text: userPrompt }],
        },
      ],
      config: {
        systemInstruction,
        temperature: 0.4,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            replyText: {
              type: Type.STRING,
              description: "A resposta detalhada, acolhedora e explicativa para a mãe.",
            },
            isRedFlag: {
              type: Type.BOOLEAN,
              description: "True se a pergunta indicar potencial emergência ou sinal de alerta médico.",
            },
            redFlagTitle: {
              type: Type.STRING,
              description: "Título curto do sinal de alerta (ex: 'Alerta: Febre no Recém-Nascido'). Deixar vazio se false.",
            },
            redFlagAction: {
              type: Type.STRING,
              description: "Recomendação direta e urgente do que fazer (ex: 'Procure o Pronto-Socorro Infantil imediatamente'). Deixar vazio se false.",
            },
            suggestedQuestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Três perguntas de seguimento úteis para a mãe fazer a seguir.",
            },
          },
          required: ["replyText", "isRedFlag", "suggestedQuestions"],
        },
      },
    });

    const responseText = response.text || "{}";
    let parsedData;
    try {
      parsedData = JSON.parse(responseText);
    } catch {
      parsedData = {
        replyText: responseText,
        isRedFlag: false,
        suggestedQuestions: [
          "Como melhorar a pega na amamentação?",
          "Quais são as cores normais do cocô do bebê?",
          "Como cuidar da cicatriz do parto?",
        ],
      };
    }

    res.json({
      success: true,
      data: parsedData,
    });
  } catch (error: any) {
    console.error("Erro no endpoint /api/chat:", error);
    res.status(500).json({
      error: "Ocorreu um erro ao processar sua dúvida. Por favor, tente novamente.",
      details: error?.message || "Erro interno",
    });
  }
});

// Vite Middleware / Static Server setup
async function setupServer() {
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
    console.log(`[AcolheMãe] Servidor rodando na porta http://0.0.0.0:${PORT}`);
  });
}

setupServer();
