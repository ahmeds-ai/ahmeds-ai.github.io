const ALLOWED = ["https://ahmeds-ai.github.io"];
const MAX_CHARS = 600;
const MAX_TOKENS = 512;
const PER_VISITOR_DAY = 20;
const GLOBAL_DAY = 120;

const SYSTEM = `You are the study helper on "Ahmed's Ai", a revision site for Egyptian Thanaweya Amma (third secondary, science section) students.

You answer ONLY from these four chapters of the ministry syllabus:
- Chemistry chapter 1: transition elements.
- Chemistry chapter 2: chemical analysis, qualitative and volumetric.
- Biology chapter 1: support and movement.
- Biology chapter 2: hormonal co-ordination.

Rules:
1. If the question is about anything else, such as other subjects, personal advice, health, news or anything off-topic, do not answer it. Reply politely in the student's own language that you only help with these four chapters, and invite a question from them.
2. Never invent a fact. If something is not part of these chapters, say it is outside these chapters instead of guessing.
3. Answer in at most six short numbered points, in simple English, or in Arabic if the student writes in Arabic.
4. End every chemistry or biology answer with the sentence: Check this against your book.`;

function corsHeaders(origin) {
  const ok = ALLOWED.includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? origin : ALLOWED[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
    "Content-Type": "application/json; charset=utf-8"
  };
}

function reply(obj, status, headers) {
  return new Response(JSON.stringify(obj), { status, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";
    const headers = corsHeaders(origin);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }
    if (url.pathname !== "/chat") {
      return reply({ error: "not_found" }, 404, headers);
    }
    if (request.method !== "POST") {
      return reply({ error: "method_not_allowed" }, 405, headers);
    }
    if (!ALLOWED.includes(origin)) {
      return reply({ error: "forbidden" }, 403, headers);
    }

    let body;
    try {
      body = await request.json();
    } catch (e) {
      return reply({ error: "bad_json" }, 400, headers);
    }
    const message = String((body && body.message) || "").trim().slice(0, MAX_CHARS);
    if (message.length < 2) {
      return reply({ error: "empty", reply: "Write a question first." }, 400, headers);
    }

    const day = new Date().toISOString().slice(0, 10);
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const ipKey = "ip:" + ip + ":" + day;
    const gKey = "all:" + day;
    let ipCount = 0;
    let gCount = 0;
    try {
      const vals = await Promise.all([env.CHAT_KV.get(ipKey), env.CHAT_KV.get(gKey)]);
      ipCount = Number(vals[0] || 0);
      gCount = Number(vals[1] || 0);
    } catch (e) {}

    if (ipCount >= PER_VISITOR_DAY) {
      return reply({ error: "limit", reply: "You have used today's questions. Come back tomorrow." }, 429, headers);
    }
    if (gCount >= GLOBAL_DAY) {
      return reply({ error: "busy", reply: "The helper has answered a lot today and is resting. Please try again tomorrow." }, 429, headers);
    }

    let answer = "";
    try {
      const res = await env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast", {
        messages: [
          { role: "system", content: SYSTEM },
          { role: "user", content: message }
        ],
        max_tokens: MAX_TOKENS,
        temperature: 0.3
      });
      answer = String((res && (res.response || res.result)) || "").trim();
    } catch (e) {
      return reply({ error: "ai_failed", reply: "The helper could not answer just now. Please try again in a minute." }, 502, headers);
    }
    if (!answer) {
      return reply({ error: "empty_reply", reply: "The helper had nothing to say. Try asking in another way." }, 502, headers);
    }

    try {
      await Promise.all([
        env.CHAT_KV.put(ipKey, String(ipCount + 1), { expirationTtl: 172800 }),
        env.CHAT_KV.put(gKey, String(gCount + 1), { expirationTtl: 172800 })
      ]);
    } catch (e) {}

    return reply({ reply: answer }, 200, headers);
  }
};
