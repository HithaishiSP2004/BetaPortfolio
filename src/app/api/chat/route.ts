import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

import { buildPortfolioKnowledgePack } from "@/lib/ai/knowledge-pack";

export const runtime = "nodejs";

type ChatMessage = { role: "user" | "assistant"; content: string };

const MAX_MESSAGES = 24;
const MAX_CHARS = 6000;

function toGeminiHistory(messages: ChatMessage[]) {
  const history: { role: "user" | "model"; parts: { text: string }[] }[] = [];
  for (const m of messages) {
    if (!m.content?.trim()) continue;
    history.push({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content.slice(0, MAX_CHARS) }],
    });
  }
  return history;
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const messages = (body as { messages?: ChatMessage[] }).messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json({ ok: false, error: "messages_required" }, { status: 400 });
  }
  if (messages.length > MAX_MESSAGES) {
    return NextResponse.json({ ok: false, error: "too_many_messages" }, { status: 400 });
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      { ok: false, code: "NO_API_KEY" as const },
      { status: 200 }
    );
  }

  const history = toGeminiHistory(messages.slice(0, -1));
  const last = messages[messages.length - 1];
  if (!last || last.role !== "user") {
    return NextResponse.json({ ok: false, error: "last_must_be_user" }, { status: 400 });
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      systemInstruction: buildPortfolioKnowledgePack(),
    });

    const chat = model.startChat({ history });
    const result = await chat.sendMessage(last.content.slice(0, MAX_CHARS));
    const text = result.response.text();
    if (!text?.trim()) {
      return NextResponse.json({ ok: false, error: "empty_model" }, { status: 502 });
    }
    return NextResponse.json({ ok: true, reply: text.trim() });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "gemini_error";
    return NextResponse.json({ ok: false, error: msg }, { status: 502 });
  }
}
