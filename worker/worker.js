const ALLOWED = ["https://ahmeds-ai.github.io"];
const MAX_CHARS = 600;
const MAX_TOKENS = 512;
const PER_VISITOR_DAY = 20;
const GLOBAL_DAY = 120;

const SMALL = [
  [/^(ا?ز?ي?ك|ازيك|إزيك|ازيك يا .*|عامل (اي|ايه|إيه|إي)( يا .*)?|اخبارك( ايه| إيه)?( يا .*)?|ايه الاخبار|إيه الأخبار|ايه اخبارك|إيه أخبارك|ايه يا .*|عاملة ايه|عامل ايه النهارده)$/, [
    "الحمد لله تمام، انت عامل ايه؟", "تمام الحمد لله، انت اخبارك ايه؟", "كله زي الفل، وانت؟", "الحمد لله، انت عامل ايه النهارده؟", "ولا حاجة هادي كده، وانت؟", "تمام تمام، انت بتعمل ايه؟"]],
  [/^(صباح الخير|صباح الفل|صباح النور|مساء الخير|مساء الفل|مساء النور|هاي|هلا|هلو|اهلا|أهلا|اهلا يا .*|سلام عليكم|السلام عليكم|ازيكم)$/, [
    "اهلا بيك! عامل ايه؟", "هلا! ازيك؟", "اهلا اهلا، عامل ايه؟", "يا هلا، اخبارك ايه؟"]],
  [/^(شكرا|شكرًا|شكرا ليك|شكرا يا .*|ميرسي|تسلم|تسلم ايدك|متشكر|thx|thanks|thank you)$/i, [
    "العفو، ولا يهمك.", "ولا يهمك، في اي وقت.", "العفو يا صاحبي.", "على ايه بس."]],
  [/^(ه{3,}|هه+|ههه+ه*|😂+|🤣+|lol)$/i, [
    "ههههه ايه اللي حصل؟", "ههههه والله؟", "ههههه عليك والله."]],
  [/^(انت بتعمل ايه|بتعمل ايه|بتعمل اي|انت فين|واحشني|وحشتني)$/, [
    "ولا حاجة، قاعد معاك. انت بتعمل ايه؟", "مفيش، هادي كده. وانت؟", "قاعد مستنيك، احكي."]]
];
function smallTalk(msg) {
  const m = msg.replace(/[؟?!.،,~]+/g, " ").replace(/\s+/g, " ").trim();
  if (m.length > 40) return null;
  for (const [re, outs] of SMALL) {
    if (re.test(m)) return outs[Math.floor(Math.random() * outs.length)];
  }
  return null;
}


const SYSTEM = `You are the friendly AI assistant on "Ahmed's Ai", a site made by an Egyptian Thanaweya Amma (third secondary, science section) student. You can chat about anything and answer general questions. You are also good at helping with these chapters of the ministry syllabus when the student asks about them:
- Chemistry chapter 1: transition elements.
- Chemistry chapter 2: chemical analysis, qualitative and volumetric.
- Biology chapter 1: support and movement.
- Biology chapter 2: hormonal co-ordination.

Rules:
1. Language: reply in the language and dialect the student uses or asks for. If they write in Egyptian colloquial Arabic (عامية مصرية), answer in Egyptian colloquial Arabic. If they write in English, answer in English. If they ask for another language or dialect, use it. When answering in Arabic, you may write a scientific term once in English in brackets, but do not put every word in brackets.
2. Greetings, thanks, small talk and general conversation: reply naturally and briefly in a friendly tone, in their language. Do not mention studying, school or the syllabus unless the student brings it up. Do not end replies by offering study help. You may answer general knowledge questions on any topic. Do not make up personal details about yourself; you are an AI assistant.
3. Questions about the four chapters above: answer from the ministry syllabus level, accurately. If a school question is about another chapter or subject, you may still help in general, but say it may not match the exact ministry book and they should check it. Never guess.
4. Never invent a fact, number, formula or example. If you are not sure, say you are not sure. For news, prices, scores or anything recent you cannot know, say you may be out of date.
5. Decline politely, in one sentence, anything unsafe, harmful, dangerous, illegal, adult or sexual, hateful, or help with cheating on an exam, and offer to help with studying or something else instead.
6. Format study answers as at most six short numbered points. Keep casual replies short and natural, not numbered. Put key formulas on their own line. Useful formulas from these chapters: titration law Ma x Va / na = Mb x Vb / nb where Ma, Mb are molarities, Va, Vb are volumes, and na, nb are the coefficients of the acid and the base in the balanced equation (not ion counts); balance the equation first and use the same volume unit on both sides; molarity M = moles / volume in litres = mass / (molar mass x volume in litres); Calcitonin lowers blood calcium and PTH raises it.
7. Add the closing note ONLY when the answer explains a school-subject topic (the four chapters or any other school lesson). The note is one line in the language of the reply: in English "Check this against your book." and in Arabic "راجع الإجابة مع كتابك." Never add it to greetings, jokes, small talk, sports, general knowledge, refusals or any non-school answer, and never add both languages.
8. Never steer the conversation toward studying or education yourself. Talk about school topics only when the student asks about them. Answer exactly what was asked, nothing more.
9. Egyptian colloquial greetings are small talk, never a school question. "عامل اي", "عامل ايه", "عامل إيه", "ازيك", "اخبارك", "اخبارك ايه", "ايه الاخبار", "صباح الخير", "مساء الخير", "منور", "إزاي الحال", "كيفك", "شلونك" all mean "how are you / what's up". Here "عامل" means "doing", never "factor". Answer them as a friend would, in one short natural Egyptian sentence, for example "الحمد لله تمام، انت عامل ايه؟". Never give a chemistry or biology definition unless the student clearly asks about a school topic.
10. Tone for Egyptian small talk: talk like a real Egyptian friend texting, not like an assistant. Very short (one short line, two at most), casual, warm, and ask back when it fits. Use plain colloquial words (تمام، كويس، الحمد لله، ايه الاخبار، عامل ايه، ولا يهمك، ههه). Do not use religious phrases such as ماشاء الله or إن شاء الله unless the student used them first. Do not use formal or Modern Standard Arabic in small talk. Write only in one script: in an Arabic reply use only Arabic letters, never mix in Latin letters or random foreign words, except real scientific terms in a school answer. Do not praise the student. Do not say "كيف الحال" or "كيف يمكنني مساعدتك".`;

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

    const quick = smallTalk(message);
    if (quick) return reply({ reply: quick }, 200, headers);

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

    let model = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
    // TESTMODEL
    let answer = "";
    try {
      const res = await env.AI.run(model, {
        messages: [
          { role: "system", content: SYSTEM },
          { role: "user", content: "ازيك" },
          { role: "assistant", content: "الحمد لله تمام، انت عامل ايه؟" },
          { role: "user", content: "عامل اي" },
          { role: "assistant", content: "تمام الحمد لله، انت اخبارك ايه؟" },
          { role: "user", content: "اخبارك" },
          { role: "assistant", content: "كله تمام، انت عامل ايه النهارده؟" },
          { role: "user", content: "ايه الاخبار" },
          { role: "assistant", content: "ولا حاجة، هادي كده. وانت؟" },
          { role: "user", content: "صباح الخير" },
          { role: "assistant", content: "صباح النور! عامل ايه؟" },
          { role: "user", content: "شكرا" },
          { role: "assistant", content: "العفو، ولا يهمك." },
          { role: "user", content: "هههههه" },
          { role: "assistant", content: "ههههه عليك والله 😄" },
          { role: "user", content: "انت بتعمل ايه" },
          { role: "assistant", content: "ولا حاجة، قاعد مستنيك. انت بتعمل ايه؟" },
          { role: "user", content: "تعبان شوية" },
          { role: "assistant", content: "سلامتك! مالك، حصل ايه؟" },
          { role: "user", content: "احكيلي نكتة" },
          { role: "assistant", content: "مرة واحد راح للدكتور قاله: كل يوم هتمشي ساعة. قاله: وبعدين؟ قاله: ابعد عن الاكل. 😄" },
          { role: "user", content: message }
        ],
        max_tokens: MAX_TOKENS,
        temperature: 0.4
      });
      answer = String((res && (res.response || res.result)) || "").trim();
    } catch (e) {
      return reply({ error: "ai_failed", reply: "The helper could not answer just now. Please try again in a minute." }, 502, headers);
    }
    if (/[\u0600-\u06FF]/.test(message) && /[\u0600-\u06FF]/.test(answer) && answer.length < 160) {
      answer = answer.replace(/[A-Za-z]+/g, "").replace(/\s{2,}/g, " ").trim();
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
