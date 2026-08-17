import Groq from "groq-sdk";

/**
 * Vercel Serverless Function: /api/chat
 * Handles chat messages securely on the backend without exposing GROQ_API_KEY to the browser.
 */
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Credentials", true);
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS,PATCH,DELETE,POST,PUT");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version"
  );

  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({
      success: false,
      error: "Método não permitido. Utilize o método POST para enviar mensagens.",
    });
    return;
  }

  try {
    const { message, history = [], category = "geral" } = req.body || {};

    if (!message || typeof message !== "string" || !message.trim()) {
      res.status(400).json({
        success: false,
        error: "O campo 'message' é obrigatório e deve ser um texto válido.",
      });
      return;
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      console.error("[Acolhe Mãe Backend] GROQ_API_KEY não foi configurada nas variáveis de ambiente.");
      res.status(500).json({
        success: false,
        error: "Erro de configuração no servidor. A chave da API Groq não foi encontrada.",
      });
      return;
    }

    const groq = new Groq({ apiKey });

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
Retorne a resposta estritamente em JSON com os campos:
- replyText: string
- isRedFlag: boolean
- redFlagTitle: string
- redFlagAction: string
- suggestedQuestions: array com exatamente 3 strings curtas.`;

    const formattedHistory = Array.isArray(history)
      ? history.slice(-6).map((msg) => ({
          role: msg.sender === "user" ? "user" : "assistant",
          content: typeof msg.text === "string" ? msg.text : "",
        }))
      : [];

    const messages = [
      { role: "system", content: systemInstruction },
      ...formattedHistory,
      {
        role: "user",
        content: `Categoria da dúvida: ${category.toUpperCase()}\nPergunta da Mãe: "${message.trim()}"`,
      },
    ];

    // Llama 3.1/3.3 were discontinued by Groq on 2026-08-16 for free and
    // developer plans. Allow an explicit override while keeping current,
    // production models as fallbacks.
    const candidateModels = [
      process.env.GROQ_MODEL,
      "openai/gpt-oss-20b",
      "openai/gpt-oss-120b",
      "qwen/qwen3.6-27b",
    ].filter((modelName, index, models) => (
      typeof modelName === "string" &&
      modelName.trim() &&
      models.indexOf(modelName) === index
    ));

    let completion;
    let lastError;

    for (const modelName of candidateModels) {
      try {
        completion = await groq.chat.completions.create({
          model: modelName,
          temperature: 0.4,
          response_format: { type: "json_object" },
          messages,
        });
        if (completion) break;
      } catch (err) {
        lastError = err;
        console.warn(`[Acolhe Mãe API Warning] Modelo Groq ${modelName} falhou:`, err?.status || err?.message || err);
      }
    }

    if (!completion && lastError) {
      throw lastError;
    }

    const rawText = completion?.choices?.[0]?.message?.content || "{}";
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

    parsedData.replyText = typeof parsedData.replyText === "string" ? parsedData.replyText : "";
    parsedData.isRedFlag = Boolean(parsedData.isRedFlag);
    parsedData.redFlagTitle = typeof parsedData.redFlagTitle === "string" ? parsedData.redFlagTitle : "";
    parsedData.redFlagAction = typeof parsedData.redFlagAction === "string" ? parsedData.redFlagAction : "";
    parsedData.suggestedQuestions = Array.isArray(parsedData.suggestedQuestions)
      ? parsedData.suggestedQuestions.slice(0, 3).map((item) => String(item))
      : [];

    while (parsedData.suggestedQuestions.length < 3) {
      parsedData.suggestedQuestions.push([
        "Como melhorar a pega na amamentação?",
        "Quais os cuidados com o coto umbilical?",
        "Em qualquer dúvida médica, como consultar o pediatra?",
      ][parsedData.suggestedQuestions.length]);
    }

    if (
      parsedData.replyText &&
      !parsedData.replyText.includes("médico de confiança") &&
      !parsedData.replyText.includes("pediatra")
    ) {
      parsedData.replyText += "\n\n*Lembre-se: Em qualquer dúvida relacionada à saúde física ou medicação da mãe ou do bebê, oriente-se e consulte sempre um pediatra ou médico de confiança.*";
    }

    res.status(200).json({
      success: true,
      data: parsedData,
    });
  } catch (error) {
    console.error("[Acolhe Mãe API Error]:", error);
    const status = error?.status || error?.code;
    const errorText = String(error?.message || error).toLowerCase();
    const isQuotaError = status === 429 || errorText.includes("429") || errorText.includes("quota") || errorText.includes("rate limit");
    const isAuthError = status === 401 || status === 403 || errorText.includes("api key") || errorText.includes("authentication") || errorText.includes("unauthorized");
    const isModelError = errorText.includes("model") || errorText.includes("not found") || errorText.includes("unsupported") || errorText.includes("invalid_request_error");

    const errorMessage = isQuotaError
      ? "Limite de requisições da API Groq atingido temporariamente. Por favor, aguarde alguns instantes e tente novamente."
      : isAuthError
        ? "A chave da API Groq parece inválida ou sem permissão. Verifique a configuração e tente novamente."
        : isModelError
          ? "O modelo configurado da Groq não está disponível para esta chave ou conta. Tente outro modelo ou verifique sua conta Groq."
          : `Ocorreu um erro interno ao processar sua requisição. Detalhe: ${error?.message || error}`;

    res.status(isQuotaError ? 429 : isAuthError ? 401 : isModelError ? 400 : 500).json({
      success: false,
      error: errorMessage,
    });
  }
}
