import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import handler from "../api/chat.js";

dotenv.config();

const currentDir = typeof __dirname !== "undefined" 
  ? __dirname 
  : path.dirname(fileURLToPath(import.meta.url));

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health Check API
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "Acolhe Mãe API", timestamp: new Date().toISOString() });
});

// Delegate /api/chat directly to Vercel Serverless Handler in api/chat.js
app.post("/api/chat", (req, res) => {
  return handler(req, res);
});

// Support preflight OPTIONS
app.options("/api/chat", (req, res) => {
  return handler(req, res);
});

// Vite Middleware / Static Server setup
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
      configFile: path.join(currentDir, "vite.config.ts"),
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "frontend", "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, () => {
    console.log(`[Acolhe Mãe] Servidor rodando localmente em http://localhost:${PORT}`);
  });
}

setupServer();
