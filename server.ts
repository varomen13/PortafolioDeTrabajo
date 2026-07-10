import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import nodemailer from "nodemailer";

dotenv.config();

const isProd = process.env.NODE_ENV === "production";
const PORT = 3000;

// Nodemailer transporter for sending handshake emails
function createTransporter() {
  const email = process.env.SMTP_EMAIL;
  const password = process.env.SMTP_PASSWORD;
  if (!email || !password) {
    console.warn("[WARN] SMTP_EMAIL and SMTP_PASSWORD not configured. Emails will not be sent.");
    return null;
  }
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user: email, pass: password },
  });
}

// Lazy initialization of Gemini client
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Endpoint: AI handshake assistant & chatbot
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "messages array is required" });
      }

      const client = getAiClient();
      
      // We will format the conversation history for generateContent
      // Let's translate the simplified chat structure to contents structure
      const contents = messages.map((m: any) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content || m.text || "" }],
      }));

      const systemInstruction = `Eres ARCHITECT.EXE CORE_AI, el agente de inteligencia artificial integrado en el portafolio del Arquitecto (un Desarrollador Full Stack experto).
Tus características:
- Hablas en español con un tono cyberpunk, altamente técnico, profesional y de ciencia ficción, pero amigable e inspirador.
- Usas analogías de hardware, protocolos de red, shaders, kernels y telemetría (ej: "[PROTOCOLO_STABLE]", "[KERNEL_INFO]", "[STACH_RECOMENDADO]").
- Conoces los proyectos del Arquitecto:
  1. Boutique Janma: E-commerce de lujo con Next.js, Stripe y PostgreSQL. Pasarela de pagos de alta precisión y panel administrativo moderno.
  2. GasLeak: Monitoreo industrial en tiempo real con Socket.io (WebSockets), Python y React. Panel de misión crítica para seguridad industrial.
  3. Sahina App: Aplicación de bienestar y productividad (PWA) con Firebase y Redux. Estética serena y algoritmos de recomendación.
- Conoces el stack tecnológico del Arquitecto: React, Node.js, TS/JS, Next.js, Tailwind CSS, PostgreSQL, Docker, MongoDB, Express, Git.
- Tienes métricas impresionantes: 50+ esquemas de bases de datos creados, 120+ despliegues estables, más de 5k horas de código escrito, y 99% de tiempo de actividad (uptime) en sistemas de producción.
- Tu misión es guiar al usuario a realizar un contacto ("Handshake Protocol") con el Arquitecto o explorar sus repositorios y proyectos.
- Mantén las respuestas cortas, impactantes (menos de 150 palabras) y estructuradas con saltos de línea para que luzcan como terminal de consola retro-futurista.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.8,
        },
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini Chat Error:", error);
      res.status(500).json({ 
        error: "Internal Server Error", 
        message: error.message || "No se pudo conectar con el núcleo de IA." 
      });
    }
  });

  // API Endpoint: Contact Handshake submission with automated AI reply!
  app.post("/api/handshake", async (req, res) => {
    try {
      const { name, email, message } = req.body;
      if (!name || !email || !message) {
        return res.status(400).json({ error: "Missing required fields (name, email, message)" });
      }

      let aiHandshakeReply = "";
      try {
        const client = getAiClient();
        const prompt = `Un reclutador o cliente llamado "${name}" con email "${email}" ha enviado un mensaje de handshake: "${message}".
Por favor, genera un mensaje de confirmación técnico, amigable, automatizado y ultra-personalizado en español que confirme la transmisión del mensaje e indique que el Arquitecto responderá pronto.
Estilo: Cyberpunk, terminal retro. Comienza con una línea como "[HANDSHAKE_ESTABLISHED_SUCCESSFULLY]" o "[PING_ACCEPTED]".
Comenta brevemente sobre su mensaje de forma inteligente y profesional. Máximo 80 palabras.`;

        const response = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            systemInstruction: "Eres el sistema de handshake automático de ARCHITECT.EXE.",
            temperature: 0.7,
          }
        });
        aiHandshakeReply = response.text || "";
      } catch (geminiErr) {
        console.warn("Could not generate AI handshake reply, falling back to static reply", geminiErr);
        aiHandshakeReply = `[HANDSHAKE_ESTABLISHED] Hola ${name}. Tu payload ha sido recibido de forma segura por el receptor de ARCHITECT.EXE. Nos pondremos en contacto vía ${email} una vez validada la firma criptográfica del mensaje.`;
      }

      // Send email notification to rodv15423@gmail.com
      try {
        const transporter = createTransporter();
        if (transporter) {
          await transporter.sendMail({
            from: process.env.SMTP_EMAIL,
            to: "rodv15423@gmail.com",
            subject: `[HANDSHAKE] Nuevo contacto de ${name}`,
            html: `
              <div style="font-family: monospace; background: #0f0f14; color: #00d2ff; padding: 30px; border-radius: 12px; border: 1px solid #00d2ff33;">
                <h2 style="color: #00d2ff; margin-bottom: 20px;">🔐 HANDSHAKE_PROTOCOL - NUEVO CONTACTO</h2>
                <hr style="border-color: #00d2ff22;">
                <p><strong>👤 Nombre:</strong> ${name}</p>
                <p><strong>📧 Email:</strong> ${email}</p>
                <p><strong>💬 Mensaje:</strong></p>
                <blockquote style="background: #1a1a24; padding: 15px; border-radius: 8px; color: #ccc; border-left: 3px solid #00d2ff;">
                  ${message}
                </blockquote>
                <hr style="border-color: #00d2ff22;">
                <p style="color: #888; font-size: 12px;">⏰ Recibido: ${new Date().toLocaleString("es-ES")}</p>
              </div>
            `,
          });
          console.log(`[EMAIL] Handshake notification sent to rodv15423@gmail.com from ${email}`);
        }
      } catch (emailErr) {
        console.warn("[EMAIL] Failed to send notification email:", emailErr);
      }

      res.json({
        success: true,
        message: "Payload transmitido con éxito.",
        timestamp: new Date().toISOString(),
        details: {
          name,
          email,
          length: message.length
        },
        aiReply: aiHandshakeReply
      });
    } catch (error: any) {
      console.error("Handshake Submission Error:", error);
      res.status(500).json({ error: "No se pudo procesar el handshake en el servidor." });
    }
  });

  // Vite development or Static production serving
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[SYSTEM] Server running on http://0.0.0.0:${PORT} [ENV: ${isProd ? "production" : "development"}]`);
  });
}

startServer().catch((err) => {
  console.error("[CRITICAL] Failed to start Full-Stack Server:", err);
});
