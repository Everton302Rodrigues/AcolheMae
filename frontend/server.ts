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
const projectRoot = process.cwd();

const app = express();
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "0.0.0.0";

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
      configFile: path.join(projectRoot, "frontend", "vite.config.ts"),
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "frontend", "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, HOST, () => {
    const displayHost = HOST === "0.0.0.0" ? "localhost" : HOST;
    console.log(`[Acolhe Mãe] Servidor rodando localmente em http://${displayHost}:${PORT}`);
  });
}

setupServer();
