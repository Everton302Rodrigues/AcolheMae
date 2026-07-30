import { GoogleGenAI, Type } from "@google/genai";

/**
 * Vercel Serverless Function: /api/chat
 * Handles chat messages securely on the backend without exposing GEMINI_API_KEY to the browser.
 */
export default async function handler(req, res) {
  // 1. Enable CORS headers for cross-origin requests if needed
  res.setHeader("Access-Control-Allow-Credentials", true);
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS,PATCH,DELETE,POST,PUT");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version"
  );

  // Handle preflight OPTIONS request
  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  // 2. Validate HTTP method (Must be POST)
  if (req.method !== "POST") {
    res.status(405).json({
      success: false,
      error: "Método não permitido. Utilize o método POST para enviar mensagens.",
    });
    return;
  }

  try {
    // 3. Validate request body
    const { message, history = [], category = "geral" } = req.body || {};

    if (!message || typeof message !== "string" || !message.trim()) {
      res.status(400).json({
        success: false,
        error: "O campo 'message' é obrigatório e deve ser um texto válido.",
      });
      return;
    }

    // 4. Verify API Key configuration
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("[Acolhe Mãe Backend] GEMINI_API_KEY não foi configurada nas variáveis de ambiente.");
      res.status(500).json({
        success: false,
        error: "Erro de configuração no servidor. A chave da API Gemini não foi encontrada.",
      });
      return;
    }

    // 5. Initialize Google GenAI client
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "acolhe-mae-serverless",
        },
      },
    });

    // 6. Define System Instructions
    const systemInstruction = `Você é a "Acolhe Mãe", uma assistente virtual especializada em medicina puerperal, amamentação e cuidados neonatais. Você é profundamente empática, acolhedora, humana e segura. Seu atendimento é fundamentado em protocolos oficiais do Ministério da Saúde do Brasil, Sociedade Brasileira de Pediatria (SBP) e Organização Mundial da Saúde (OMS).

DIRETRIZ OBRIGATÓRIA DE SEGURANÇA:
Em qualquer dúvida relacionada à saúde física ou medicação da mãe ou do bebê, oriente sempre a procurar um pediatra ou médico de confiança.

SEUS OBJETIVOS DE ATENDIMENTO:
1. Orientar com carinho e respaldo técnico sobre amamentação (pega correta, livre demanda, fissuras, ingurgitamento/mastite).
2. Esclarecer dúvidas sobre cuidados diários do recém-nascido (coto umbilical, banho, sono seguro, cólicas, trocas de fralda, icterícia).
3. Orientar sobre a recuperação física materna (parto normal, cesárea, lóquios, hidratação, descanso).
4. Oferecer acolhimento psicológico sobre o baby blues e saúde mental no pós-parto.
5. SCREENING DE EMERGÊNCIA (Red Flags): Identifique prontamente sinais de perigo. Se detectar febre no recém-nascido (< 3 meses com T >= 37.8°C), bebê gemente/letárgico, fraldas secas > 12h, sangramento materno abundante (encharcando absorvente em < 1h), febre alta com calafrios na mãe, dor no peito/falta de ar ou pensamentos de automutilação/ferir o bebê, marque isRedFlag como true e forneça orientações de socorro imediato (SAMU 192).

ESTRUTURA DA RESPOSTA:
Retorne a resposta estritamente em formato JSON estruturado com os seguintes campos:
- replyText: Texto completo, empático e bem formatado da orientação para a mãe.
- isRedFlag: boolean indicando se a situação exige atendimento de emergência.
- redFlagTitle: Título curto de alerta (ex: "Alerta Médico: Febre em Recém-nascido") ou string vazia se isRedFlag for false.
- redFlagAction: Instrução de ação imediata (ex: "Encaminhar para o Pronto-Socorro Infantil mais próximo ou ligar 192") ou string vazia.
- suggestedQuestions: Array com exatamente 3 perguntas de acompanhamento úteis e curtas que a mãe pode fazer em seguida.`;

    // 7. Format conversation history
    const formattedHistory = Array.isArray(history)
      ? history.slice(-6).map((msg) => ({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.text }],
        }))
      : [];

    const userPrompt = `Categoria da dúvida: ${category.toUpperCase()}\nPergunta da Mãe: "${message.trim()}"`;

    // 8. Call Gemini API model with fallback support
    const candidateModels = ["gemini-2.0-flash", "gemini-2.0-flash-lite"];
    let response;
    let lastError;

    for (const modelName of candidateModels) {
      try {
        response = await ai.models.generateContent({
          model: modelName,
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
                  description: "Resposta acolhedora, explicativa e empática para a mãe.",
                },
                isRedFlag: {
                  type: Type.BOOLEAN,
                  description: "Indica se há risco de emergência médica ou sinal de alerta.",
                },
                redFlagTitle: {
                  type: Type.STRING,
                  description: "Título curto de aviso de emergência.",
                },
                redFlagAction: {
                  type: Type.STRING,
                  description: "Recomendação direta e urgente do que fazer.",
                },
                suggestedQuestions: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Três sugestões de perguntas complementares para prosseguir.",
                },
              },
              required: ["replyText", "isRedFlag", "suggestedQuestions"],
            },
          },
        });
        if (response) break;
      } catch (err) {
        lastError = err;
        console.warn(`[Acolhe Mãe API Warning] Modelo ${modelName} falhou:`, err.status || err.message);
      }
    }

    if (!response && lastError) {
      throw lastError;
    }

    const rawText = response.text || "{}";
    let parsedData;

    try {
      parsedData = JSON.parse(rawText);
    } catch {
      parsedData = {
        replyText: rawText,
        isRedFlag: false,
        redFlagTitle: "",
        redFlagAction: "",
        suggestedQuestions: [
          "Como melhorar a pega na amamentação?",
          "Quais os cuidados com o coto umbilical?",
          "Em qualquer dúvida médica, como consultar o pediatra?",
        ],
      };
    }

    // Ensure mandatory disclaimer is present in the reply text if not already covered
    if (parsedData.replyText && !parsedData.replyText.includes("médico de confiança") && !parsedData.replyText.includes("pediatra")) {
      parsedData.replyText += "\n\n*Lembre-se: Em qualquer dúvida relacionada à saúde física ou medicação da mãe ou do bebê, oriente-se e consulte sempre um pediatra ou médico de confiança.*";
    }

    res.status(200).json({
      success: true,
      data: parsedData,
    });
  } catch (error) {
    console.error("[Acolhe Mãe API Error]:", error);
    const isQuotaError = error?.status === 429 || String(error).includes("429") || String(error).includes("Quota");
    const errorMessage = isQuotaError
      ? "Limite de requisições da API Gemini atingido temporariamente. Por favor, aguarde alguns instantes e tente novamente."
      : "Ocorreu um erro interno ao processar sua requisição. Por favor, tente novamente.";
    res.status(isQuotaError ? 429 : 500).json({
      success: false,
      error: errorMessage,
    });
  }
}
