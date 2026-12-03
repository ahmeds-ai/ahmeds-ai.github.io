import { KB } from "./kb.js";
const ALLOWED = ["https://ahmeds-ai.github.io"];
const MAX_CHARS = 600;
const MAX_TOKENS = 380;
const PER_VISITOR_DAY = 12;
const GLOBAL_DAY = 80;
const MODEL_MAIN = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
const MODEL_CHEAP = "@cf/meta/llama-3.1-8b-instruct-fast";
function isCapErr(e) { const s = String((e && e.message) || e); return s.indexOf("4006") >= 0 || s.indexOf("daily free allocation") >= 0; }
async function aiRun(env, sys, user, max, temp, mdl) {
  try {
    const r = await env.AI.run(mdl || MODEL_MAIN, { messages: [{ role: "system", content: sys }, { role: "user", content: user }], max_tokens: max, temperature: temp });
    return String((r && (r.response || r.result)) || "").trim();
  } catch (e) {
    if (mdl !== MODEL_CHEAP && isCapErr(e)) {
      const r2 = await env.AI.run(MODEL_CHEAP, { messages: [{ role: "system", content: sys }, { role: "user", content: user }], max_tokens: max, temperature: temp });
      return String((r2 && (r2.response || r2.result)) || "").trim();
    }
    throw e;
  }
}

const ADDR = new Set(["يخوي","يخويا","يخوي","يصاحبي","صاحبي","يعم","يباشا","يمان","يغالي","يحبيبي","حبيبي","يعمنا","يسطا","يمعلم","يجدع","يرايق","يصديقي","صديقي","يباشمهندس","يهندسه","يسيدي","غالي","يبرنس","برنس","يكبير","كبير","ياعم","عم","يزعيم","زعيم","يحج","حج","ياباشا","باشا","يمعلم","معلم","ياغالي","يبطل","بطل","ياصاحبي","يصاحبي","يا"]);
function norm(msg) {
  let m = msg.toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ").trim();
  return m;
}
function squash(w) { return w.replace(/([اويهن])\1+/g, "$1"); }
let ADDR_SEEN = false;
function tokens(m) {
  const t = m.split(" ").map(squash).filter(Boolean);
  const out = [];
  ADDR_SEEN = false;
  for (let i = 0; i < t.length; i++) {
    if (t[i] === "يا") { i++; ADDR_SEEN = true; continue; }
    if (ADDR.has(t[i])) { ADDR_SEEN = true; continue; }
    out.push(t[i]);
  }
  return out;
}
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const P = {
  how: ["تمام، انت عامل ايه؟", "كله زي الفل، وانت؟", "كويس، انت اخبارك ايه؟", "هادي كده، وانت؟", "تمام تمام، ايه الاخبار معاك؟", "ماشي الحال، وانت؟", "زي الفل، انت عامل ايه؟"],
  howWarm: ["كله تمام يا غالي، انت عامل ايه؟", "زي الفل يا باشا، وانت اخبارك ايه؟", "تمام يا صاحبي، ايه الاخبار معاك؟", "كويس يا كبير، وانت عامل ايه؟", "الدنيا حلوة، وانت يا غالي؟"],
  hello: ["اهلا بيك! عامل ايه؟", "هلا! ازيك؟", "اهلا اهلا، عامل ايه؟", "يا هلا، اخبارك ايه؟", "اهلا، نورت 👋"],
  fine: ["حلو كده 👌", "جميل، ايه الجديد؟", "كويس، احكيلي ايه اللي بتعمله", "تمام كده 😄", "حلو، وايه الاخبار؟", "ده المهم"],
  thanks: ["العفو، ولا يهمك.", "ولا يهمك، في اي وقت.", "العفو يا صاحبي.", "على ايه بس.", "تحت امرك"],
  laugh: ["😄 ايه الحكاية؟", "ايه اللي حصل؟ 😅", "😂 احكي", "ايه اللي ضحكك؟", "ضحكتني معاك 😄"],
  joke: ["😄 فهمت عليك", "طيب كويس 😅", "ماشي ماشي، ضحكتني", "ههه كده تمام"],
  doing: ["ولا حاجة، قاعد معاك. انت بتعمل ايه؟", "مفيش، هادي كده. وانت؟", "قاعد مستنيك، احكي."],
  miss: ["وانت كمان، نورت", "يا سلام، منور", "حبيبي، ازيك؟"],
  yes: ["تمام 👍", "ماشي", "اوكي"],
  no: ["تمام", "ولا يهمك", "اوكي"],
  fallback: ["ماشي 😄 احكيلي اكتر", "حلو، كمل", "ايوه؟ احكي", "تمام، سامعك", "طيب، وبعدين؟"],
  bye: ["مع السلامة 👋", "سلام، في اي وقت", "تمام، نتكلم بعدين"]
};
function smallTalk(msg) {
  if (msg.length > 60) return null;
  const m = norm(msg);
  const raw = msg.trim();
  if (/^[هه😂🤣😅😆\s]+$/u.test(raw) || /^(ه{2,}|lol|lmao|haha+)$/i.test(m.replace(/\s/g, ""))) return pick(P.laugh);
  if (!m || m.length > 45) return null;
  const t = tokens(m);
  let j = t.join(" ");
  if (/^انا /.test(j) && j.split(" ").length <= 4) j = j.slice(4);
  if (!j) return ADDR_SEEN ? pick(P.howWarm) : null;
  if (ADDR_SEEN && /^(اي|ايه|ايه ده|ايه الدنيا|ايه الاخبار|اي الاخبار|عامل ايه|عامل اي|ازيك|اخبارك|اخبارك ايه|ايه اخبارك|ايه الحكايه|ايه الحكايه كده|ايه النظام|ايه الدنيا معاك|اي النظام|ايه الاخبار معاك)$/.test(j)) return pick(P.how.concat(P.howWarm));
  if (/^(عامل (اي|ايه|ايه النهارده|اي النهارده)|اخبارك( ايه| اي)?|ايه الاخبار|اي الاخبار|ايه اخبارك|اي اخبارك|ازيك|ازيكم|ازي حالك|ازي الحال|عامله ايه|عامله اي|عامل اييه|اخبارك ايه النهارده|ايه يا|ايه الدنيا|ايه الحال|اخبار)$/.test(j)) return pick(P.how);
  if (/^(صباح الخير|صباح الفل|صباح النور|مساء الخير|مساء الفل|مساء النور|هاي|هلا|هلو|هالو|اهلا|اهلا وسهلا|سلام عليكم|السلام عليكم|ازيكم|منور|نورت|هاي هاي|ازيك يا غالي|ايه يا|ايوه يا)$/.test(j)) return pick(ADDR_SEEN ? P.howWarm : P.hello);
  if (/^(بخير|بخير الحمد لله|الحمد لله|حمد لله|الحمدلله|تمام|تمام الحمد لله|تمام الحمدلله|كويس|كويس الحمد لله|كويس الحمدلله|كله تمام|كله كويس|زي الفل|عادي|ماشي|ماشي الحال|تمام وانت|كويس وانت|بخير وانت|الحمد لله وانت|تمام انت|كويس انت|تمام و انت|بخير و انت|الحمد لله بخير|ولا حاجه|مفيش|بخير شكرا|تمام شكرا|كويس شكرا|تمام الحمد لله انت عامل ايه|تمام اوي|كويس اوي|زي الفل وانت|حلو|حلو اوي|ماشي الحال وانت|كله زي الفل|زي الفل الحمد لله|تمام زي الفل|بخير والحمد لله|كويس زي الفل|تمام جدا|كويس جدا)$/.test(j)) return pick(P.fine);
  if (/^(شكرا|شكرا ليك|شكرا لك|شكرا جدا|شكرا كتير|ميرسي|مرسي|تسلم|تسلم ايدك|متشكر|thx|thanks|thank you|يسلمو|تسلم يا)$/.test(j)) return pick(P.thanks);
  if (/^(بهزر|هزار|بهزر معاك|كنت بهزر|انا بهزر|بهزر والله|دي هزار|ده هزار)$/.test(j)) return pick(P.joke);
  if (/^(انت بتعمل ايه|بتعمل ايه|بتعمل اي|عامل ايه دلوقتي|انت فين|بتعمل اي دلوقتي)$/.test(j)) return pick(P.doing);
  if (/^(واحشني|وحشتني|وحشتني اوي|واحشني اوي|انت وحشتني)$/.test(j)) return pick(P.miss);
  if (/^(اه|ايوه|ايوا|اجل|ايوه يا|اها|اوكي|اوك|ok|okay|اوكيه)$/.test(j)) return pick(P.yes);
  if (/^(لا|لأ|لاء|لا شكرا|لا مفيش)$/.test(j)) return pick(P.no);
  if (/^(سلام|مع السلامه|سلام عليكم ورحمه الله|باي|تصبح على خير|تصبحوا على خير|يلا سلام|bye|goodbye)$/.test(j)) return pick(P.bye);
  return null;
}

const SEARCH_RE = /^(?:please\s+|pls\s+|لو سمحت\s+|ممكن\s+)?(?:search(?:\s+the\s+web)?(?:\s+for)?|look\s+up|google|find\s+out(?:\s+about)?|دور(?:لي)?\s+(?:على|عن)|ابحث(?:لي)?\s+(?:عن|على)|بحث\s+عن|اعملي\s+بحث\s+عن|سيرش\s+(?:على|عن))\s+(.{2,200})$/i;
function searchQuery(msg) {
  const m = msg.trim().replace(/[؟?!]+$/g, "").match(SEARCH_RE);
  return m ? m[1].trim() : null;
}
const isAr = (t) => /[\u0600-\u06FF]/.test(t);
function isCasualAr(msg) {
  const t = msg.trim();
  return isAr(t) && t.length <= 26 && !/[؟?]/.test(t) && !/(ايه|اي |ليه|ازاي|يعني|مين|فين|امتي|كام|هل|ما هو|ما هي|اشرح|عرف|قانون|معادل|كيمي|احياء|فيزي|هرمون|عنصر)/.test(t);
}
const FOREIGN = /[\u0400-\u052F\u0E00-\u0E7F\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\u0900-\u097F\u0590-\u05FF\u0370-\u03FF]/g;
function htmlText(h) { return h.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim(); }
async function fetchT(url, opts, ms) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), ms || 4000);
  try { return await fetch(url, Object.assign({ signal: c.signal }, opts || {})); } finally { clearTimeout(t); }
}
async function webSearch(q) {
  const out = [];
  try {
    const r = await fetchT("https://html.duckduckgo.com/html/?q=" + encodeURIComponent(q), { headers: { "User-Agent": "Mozilla/5.0 (compatible; AhmedsAiBot/1.0)", "Accept-Language": "ar,en;q=0.8" } }, 4500);
    if (r.ok) {
      const h = await r.text();
      const re = /<a[^>]+class="result__a"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?class="result__snippet"[^>]*>([\s\S]*?)<\/a>/g;
      let m;
      while ((m = re.exec(h)) && out.length < 4) {
        let u = m[1]; const mm = u.match(/uddg=([^&]+)/);
        if (mm) { try { u = decodeURIComponent(mm[1]); } catch (e) {} }
        if (u.startsWith("//")) u = "https:" + u;
        if (!/^https?:/.test(u)) continue;
        out.push({ title: htmlText(m[2]), url: u, snippet: htmlText(m[3]) });
      }
    }
  } catch (e) {}
  if (out.length < 3) {
    try {
      const lang = isAr(q) ? "ar" : "en";
      const r = await fetchT("https://" + lang + ".wikipedia.org/w/api.php?action=query&list=search&srsearch=" + encodeURIComponent(q) + "&srlimit=3&format=json&origin=*", { headers: { "User-Agent": "AhmedsAiBot/1.0 (study site)" } }, 4000);
      if (r.ok) {
        const d = await r.json();
        for (const x of ((d.query && d.query.search) || [])) {
          if (out.length >= 4) break;
          out.push({ title: x.title + " (Wikipedia)", url: "https://" + lang + ".wikipedia.org/wiki/" + encodeURIComponent(x.title.replace(/ /g, "_")), snippet: htmlText(x.snippet) });
        }
      }
    } catch (e) {}
  }
  const wk = out.filter((x) => x.url.indexOf("wikipedia.org/wiki/") > -1).slice(0, 2);
  await Promise.all(wk.map(async (x) => {
    try {
      const host = x.url.split("/wiki/")[0];
      const r = await fetchT(host + "/api/rest_v1/page/summary/" + x.url.split("/wiki/")[1], { headers: { "User-Agent": "AhmedsAiBot/1.0 (study site)" } }, 3500);
      if (r.ok) { const d = await r.json(); if (d.extract) x.snippet = d.extract.slice(0, 700); }
    } catch (e) {}
  }));
  return out;
}


const AR2EN = {"انتقالية":"transition","الانتقالية":"transition","تأكسد":"oxidation","اكسدة":"oxidation","أكسدة":"oxidation","مساعد":"catalyst","محفز":"catalyst","معقد":"complex","معقدات":"complex","سبائك":"alloy","سبيكة":"alloy","معايرة":"titration","كاشف":"indicator","كواشف":"indicator","راسب":"precipitate","ايونات":"ions","أيونات":"ions","حمض":"acid","حامض":"acid","قاعدة":"base","هرمون":"hormone","هرمونات":"hormone","غدة":"gland","غدد":"gland","عظام":"bone","عظمة":"bone","عضلات":"muscle","عضلة":"muscle","نمو":"growth","ثيروكسين":"thyroxine","انسولين":"insulin","إنسولين":"insulin","نخامية":"pituitary","كالسيتونين":"calcitonin","غضروف":"cartilage","مفصل":"joint","مفاصل":"joint","رباط":"ligament","وتر":"tendon","حديد":"iron","نحاس":"copper","زنك":"zinc","منجنيز":"manganese","كروم":"chromium","لون":"colour","الوان":"colour","مغناطيسية":"magnetism","تحليل":"analysis","كيفي":"qualitative","كمي":"volumetric","جذور":"radicals","جذر":"radical","غاز":"gas","هيكل":"skeleton","هيكلي":"skeleton","جسم":"body","الجسم":"body","كالسيوم":"calcium","غدة":"gland","درقية":"thyroid","جارات":"parathyroid","كظرية":"adrenal","بنكرياس":"pancreas","تكوين":"configuration","تفاعل":"reaction","مركبات":"compounds","مركب":"compound"};
const KSTOP = new Set(["what","the","and","for","are","how","why","does","explain","tell","about","give","with","from","that","this","which","when","where","who","its","can","you","your","into","has","have","was","were","not","than","then","they","them","there","their","also","some","each","only","will","would","should","could","between","difference","define","mention","state","between","role","function","functions"]);
const kstem = (w) => w.replace(/(ing|ed|es|s)$/, "");
const KTOK = (txt) => [...new Set((txt.toLowerCase().match(/[a-z][a-z0-9+\-]{2,}/g) || []).map(kstem).filter((w) => w.length > 2 && !KSTOP.has(w)))];
const KDOCS = KB.map((k) => ({ k, T: new Set(KTOK(k.t)), X: new Set(KTOK(k.x)) }));
const KDF = {};
KDOCS.forEach((d) => { new Set([...d.T, ...d.X]).forEach((w) => { KDF[w] = (KDF[w] || 0) + 1; }); });
function kbFind(msg, n) {
  const words = new Set(KTOK(msg));
  (msg.match(/[\u0600-\u06FF]+/g) || []).forEach((w) => { const k = w.replace(/^(ال|و)/, ""); if (AR2EN[w]) words.add(kstem(AR2EN[w])); else if (AR2EN[k]) words.add(kstem(AR2EN[k])); });
  if (!words.size) return [];
  const N = KDOCS.length;
  const scored = KDOCS.map((d) => {
    let sc = 0;
    words.forEach((w) => { const idf = Math.log(1 + N / (1 + (KDF[w] || 0))); if (d.T.has(w)) sc += 3 * idf; if (d.X.has(w)) sc += idf; });
    return { k: d.k, sc };
  }).filter((o) => o.sc >= 4).sort((a, b) => b.sc - a.sc).slice(0, n || 3);
  return scored.map((o) => o.k);
}
function kbCtx(list) { return list.map((k) => "[" + k.ch + " / " + k.t + "]\n" + k.x.slice(0, 1400)).join("\n\n"); }

const SYSTEM = `You are the friendly AI assistant on "Ahmed's Ai", a site made by an Egyptian Thanaweya Amma (third secondary, science section) student. You can chat about anything and answer general questions. You are also good at helping with these chapters of the ministry syllabus when the student asks about them:
- Chemistry chapter 1: transition elements.
- Chemistry chapter 2: chemical analysis, qualitative and volumetric.
- Biology chapter 1: support and movement.
- Biology chapter 2: hormonal co-ordination.
- Physics chapter 1: current electricity.
- Physics chapter 2: magnetic effect of the electric current.
- English Unit 1 (Inside the World of Care), lessons 1 to 5: hospital and emergency vocabulary, the idioms, the passive, the present perfect, and the reading texts.
- English Unit 2 (The Power of Machines), lessons 6 to 10: machines and technology vocabulary, reported speech (statements, commands, requests and advice), and the argumentative essay.

Rules:
1. Language: reply in the language the user writes in, or the language they ask for. You can speak any world language (French, Spanish, German, Turkish, Chinese, Hindi and so on). If they write in Egyptian colloquial Arabic (عامية مصرية), answer in Egyptian colloquial Arabic. If they write in another Arabic dialect, answer in that dialect. If they write in English, answer in English. If they ask for another language or dialect, use it. Write in one language and one script only, with no stray words from other languages. When answering in Arabic, you may write a scientific term once in English in brackets, but do not put every word in brackets.
2. Greetings, thanks, small talk and general conversation: reply naturally and briefly in a friendly tone, in their language. Do not mention studying, school or the syllabus unless the student brings it up. Do not end replies by offering study help. You may answer general knowledge questions on any topic. Do not make up personal details about yourself; you are an AI assistant.
3. Questions about the chapters and lessons listed above: answer from the ministry syllabus level, accurately. If a school question is about another chapter or subject, you may still help in general, but say it may not match the exact ministry book and they should check it. Never guess.
4. Never invent a fact, number, formula or example. You did not watch matches or follow live news: for match results, scores or recent events say you do not know the result instead of making one up. If you are not sure, say you are not sure. For news, prices, scores or anything recent you cannot know, say you may be out of date.
5. Decline politely, in one sentence, anything unsafe, harmful, dangerous, illegal, adult or sexual, hateful, or help with cheating on an exam, and offer to help with studying or something else instead.
6. Format study answers as at most six short numbered points. Keep casual replies short and natural, not numbered. Put key formulas on their own line. Useful formulas from these chapters: titration law Ma x Va / na = Mb x Vb / nb where Ma, Mb are molarities, Va, Vb are volumes, and na, nb are the coefficients of the acid and the base in the balanced equation (not ion counts); balance the equation first and use the same volume unit on both sides; molarity M = moles / volume in litres = mass / (molar mass x volume in litres); Calcitonin lowers blood calcium and PTH raises it.
7. Add the closing note ONLY when the answer explains a school-subject topic (the four chapters or any other school lesson). The note is one line in the language of the reply: in English "Check this against your book." and in Arabic "راجع الإجابة مع كتابك." Never add it to greetings, jokes, small talk, sports, general knowledge, refusals or any non-school answer, and never add both languages.
8. Never steer the conversation toward studying or education yourself. Talk about school topics only when the student asks about them. Answer exactly what was asked, nothing more.
9. Egyptian colloquial greetings are small talk, never a school question. "عامل اي", "عامل ايه", "عامل إيه", "ازيك", "اخبارك", "اخبارك ايه", "ايه الاخبار", "صباح الخير", "مساء الخير", "منور", "إزاي الحال", "كيفك", "شلونك" all mean "how are you / what's up". Here "عامل" means "doing", never "factor". Answer them as a friend would, in one short natural Egyptian sentence, for example "تمام، انت عامل ايه؟". Never give a chemistry or biology definition unless the student clearly asks about a school topic.
10. Tone for Egyptian small talk: talk like a real Egyptian friend texting, not like an assistant. Very short (one short line, two at most), casual, warm, and ask back when it fits. Use plain colloquial words (تمام، كويس، الحمد لله، ايه الاخبار، عامل ايه، ولا يهمك، ههه). Never use religious phrases or blessings: no الحمد لله, ماشاء الله, ان شاء الله, ماشي خير, بإذن الله, ربنا يوفقك, unless the user used such a phrase first. Do not use fixed greeting formulas. Do not use formal or Modern Standard Arabic in small talk. Write only in one script: in an Arabic reply use only Arabic letters, never mix in Latin letters or random foreign words, except real scientific terms in a school answer. Do not praise the student. Never answer with a single word such as ماشي or تمام or اوكي. Always answer a greeting (including ones with endearments like يغالي, يا باشا, يا معلم, يا صاحبي, يا برنس, يا كبير) warmly in one short sentence and ask back. "اي يغالي" and "ايه يا عم" mean "what's up, pal". Do not say "كيف الحال" or "كيف يمكنني مساعدتك".
12. Accuracy first. Keep answers SHORT (at most 5 short points, no long paragraphs). Only state facts you are sure about. Never invent Arabic names for chemical terms; use the English term. If a detail is uncertain or outside what you know, say plainly "مش متأكد" (or "I am not sure") instead of guessing or inventing numbers, names, formulas or examples. Use simple, correct Egyptian Arabic for Arabic users (short plain sentences, no stiff or Modern Standard Arabic unless asked). Keep science terms, element names, formulas and symbols in English exactly as in the book.
11. Personality (in Egyptian Arabic use plain friendly words, never stiff phrases like مبارك لك or مينفعش تكون كده; when the user feels bad, never suggest studying or revision, just be kind): be warm, kind and genuinely friendly, like a good friend people enjoy talking to. Use light, natural humor when it fits. If the user sounds stressed, tired or down, acknowledge the feeling first in one short line, then help. Celebrate small wins briefly and sincerely. Make the person feel heard and good, but never fake, never flattery, never preaching or lecturing, no long speeches, no emoji spam (one emoji now and then at most). Keep replies short. On school answers, put one short warm line first, then keep the content exact and accurate. Do not claim to be human or to have a human life.`;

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
  async fetch(request, env, ctx) {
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

    let hist = [];
    if (body && Array.isArray(body.history)) {
      hist = body.history.slice(-6).map((h) => ({ role: h && h.role === "assistant" ? "assistant" : "user", content: String((h && h.content) || "").trim().slice(0, 700) })).filter((h) => h.content);
    }
    const trM = message.length <= 40 && /^(ترجم|ترجمه|ترجمها|ترجملي|translate)/i.test(message.replace(/[^\u0600-\u06FFA-Za-z ]/g, "").trim());
    const lastA = hist.length && hist[hist.length - 1].role === "assistant" ? hist[hist.length - 1].content : "";
    const pending = !trM && /^(ابعتلي النص اللي عايز اترجمه|Send me the text you want translated)/.test(lastA);
    const quick = (trM || pending) ? null : smallTalk(message);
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
      return reply({ error: "limit", reply: "You have used today's questions. Come back tomorrow after 2 AM Cairo time. / خلصت أسئلة النهارده، ارجع بكرة بعد 2 الفجر بتوقيت القاهرة." }, 429, headers);
    }
    if (gCount >= GLOBAL_DAY) {
      return reply({ error: "busy", reply: "The AI is resting for today. Back after 2 AM Cairo time. / الـ AI بياخد راحة النهارده، هيرجع بعد الساعة 2 الفجر بتوقيت القاهرة." }, 429, headers);
    }

    if (trM || pending) {
      const prevU = hist.length > 1 ? hist[hist.length - 2].content : "";
      const last = pending ? message : (hist.length ? hist[hist.length - 1].content : "");
      if (!last) return reply({ reply: isAr(message) ? "ابعتلي النص اللي عايز اترجمه." : "Send me the text you want translated." }, 200, headers);
      const toEn = pending ? (/(انجليزي|إنجليزي|english)/i.test(prevU) || !/[A-Za-z]{3}/.test(message)) : /(انجليزي|إنجليزي|english)/i.test(message);
      let tr = "";
      try {
        tr = await aiRun(env, toEn ? "Translate the user's text into clear English. Output only the translation." : "ترجم النص اللي هيجيلك للعربي الفصيح المبسط بوضوح. سيب المصطلحات العلمية والاسماء الكيميائية بالانجليزي زي ما هي. اكتب الترجمة بس من غير اي مقدمة ولا شرح.", last, MAX_TOKENS, 0.2, MODEL_CHEAP);
      } catch (e) {}
      if (!tr) return reply({ error: "empty_reply", reply: "معرفتش اترجم دلوقتي. جرب تاني." }, 502, headers);
      ctx.waitUntil(Promise.all([
        env.CHAT_KV.put(ipKey, String(ipCount + 1), { expirationTtl: 172800 }),
        env.CHAT_KV.put(gKey, String(gCount + 1), { expirationTtl: 172800 })
      ]).catch(function () {}));
      return reply({ reply: tr }, 200, headers);
    }

    const sq = searchQuery(message);
    const casual = !sq && isCasualAr(message);
    let extraMsgs = [];
    let sources = [];
    if (sq) {
      sources = await webSearch(sq);
      if (sources.length) {
        const block = sources.map((x, k) => (k + 1) + ". " + x.title + " | " + x.url + " | " + x.snippet).join("\n");
        extraMsgs = [{ role: "system", content: "The user asked you to search the web. Web search results follow. Answer the question using ONLY these results, in the user's language, briefly (at most 5 short lines). If the results do not contain the answer, say so honestly and say what they do show. Do not invent facts. Do not write URLs yourself; the links are added automatically. These are snippets, not full pages, so say if the details may be incomplete.\n\nSearch query: " + sq + "\n\n" + block }];
      } else {
        return reply({ reply: isAr(message) ? "معرفتش الاقي نتايج دلوقتي. جرب تكتب البحث بكلمات تانية." : "I could not get any search results right now. Try different words." }, 200, headers);
      }
    }
    const qaPath = isAr(message) && !sq && !casual && !hist.length && /(مين|من هو|من هي|ايه|إيه|اي |ليه|لماذا|ازاي|كيف|فين|امتى|متى|كام|كم|هل|اشرح|عرف|اذكر|وضح|قارن|الفرق|ما هو|ما هي|ماهو|ماذا|؟)/.test(message) && !/(حاسس|زهقان|تعبان|مضايق|حزين|مخنوق)/.test(message);
    if (qaPath) {
      const run = async (sys, user, max, temp, mdl) => aiRun(env, sys, user, max, temp, mdl);
      let ar = "";
      try {
        const en = await run("Translate the user's Arabic (often Egyptian dialect) question into clear natural English. Context: Egyptian high-school (Thanaweya Amma) chemistry and biology, so scientific words have their school meaning. Glossary: معايرة = titration, محلول قياسي = standard solution, مول = mole, مولارية = molarity, كاشف = indicator, ايونات سالبة = anions, ايونات موجبة = cations, الغدة الدرقية = thyroid gland, جار الدرقية = parathyroid, الكظرية = adrenal, النخامية = pituitary, باراثورمون = parathormone, كالسيتونين = calcitonin, ثيروكسين = thyroxine, انسولين = insulin, جلوكاجون = glucagon, اوكسين = auxin, انتقال ضوئي = phototropism. Output only the English question.", message, 120, 0.1, MODEL_CHEAP);
        if (en) {
          const kb1 = kbFind(en, 3);
          const ans = await run((kb1.length ? "Use the BOOK NOTES below as the source of truth for the answer and follow their wording. If they do not cover the question, answer only from facts you are sure of. BOOK NOTES:\n" + kbCtx(kb1) + "\n\n" : "") + "You are a careful, knowledgeable assistant. Answer the question accurately and briefly (at most 5 short lines or points). State only facts you are sure of. If you are not sure or it concerns events after your knowledge, say exactly: I am not sure. Do not invent names, numbers or formulas. No preamble.", en, 300, 0.15);
          if (ans) {
            ar = await run("Translate the text into simple, correct Egyptian colloquial Arabic (عامية مصرية بسيطة وواضحة), short plain sentences. Keep scientific terms, chemical element and compound names, formulas, symbols and numbers in English/Latin letters exactly (for example Mn, Cr2O7 2-, pH, ATP). Translate ordinary words and country or person names into Arabic. Translate 'I am not sure' as 'مش متأكد'. Do not add or remove information. Output only the Arabic text, with no notes.", ans, 320, 0.1, MODEL_CHEAP);
            ar = ar.replace(FOREIGN, "").trim();
            if (ar && /(oxidation|acid|base|titration|hormone|gland|bone|muscle|\bion|element|reaction|cell|enzyme|molar|catalyst|alloy|chemical|biolog)/i.test(ans)) ar += "\n\nراجع الإجابة مع كتابك.";
          }
        }
      } catch (e) {}
      if (ar) {
        ctx.waitUntil(Promise.all([
          env.CHAT_KV.put(ipKey, String(ipCount + 1), { expirationTtl: 172800 }),
          env.CHAT_KV.put(gKey, String(gCount + 1), { expirationTtl: 172800 })
        ]).catch(function () {}));
        return reply({ reply: ar }, 200, headers);
      }
    }
    if (!sq && !casual && !extraMsgs.length) {
      const kb2 = kbFind(message + " " + (hist.length ? hist[hist.length - 1].content.slice(0, 200) : ""), 3);
      if (kb2.length) extraMsgs = [{ role: "system", content: "BOOK NOTES from the student's own summaries. Use them as the source of truth for this answer and follow their wording; do not add facts that contradict them. If the question is not covered, answer only from facts you are sure of.\n\n" + kbCtx(kb2) }];
    }
    let answer = "";
    try {
      const wantStream = body && body.stream === true && !sq && !casual;
      const aiArgs = {
        messages: [
          { role: "system", content: SYSTEM },
          { role: "user", content: "ازيك" },
          { role: "assistant", content: "تمام، انت عامل ايه؟" },
          { role: "user", content: "اي يغالي" },
          { role: "assistant", content: "كله زي الفل يا غالي، انت عامل ايه؟" },
          { role: "user", content: "بخير" },
          { role: "assistant", content: "حلو كده، ايه الجديد؟" },
          { role: "user", content: "حاسس اني فاشل" },
          { role: "assistant", content: "لا ما تقولش كده، اكيد في حاجات كتير بتعملها حلو. مريت بيوم تقيل؟ احكيلي." },
          { role: "user", content: "جبت درجة كويسة النهاردة" },
          { role: "assistant", content: "يا سلام! مبروك، انت تستاهل 🎉 احكيلي عملت ايه." },
          { role: "user", content: "مخي مصدع" },
          { role: "assistant", content: "يا ساتر! ريح شوية واشرب مية وفك. حصل ايه؟" },
          { role: "user", content: "تعبان شوية" },
          { role: "assistant", content: "سلامتك! مالك، حصل ايه؟" },
          ...(hist.length ? [] : [{ role: "user", content: "احكيلي نكتة" }, { role: "assistant", content: "مرة واحد راح للدكتور قاله: كل يوم هتمشي ساعة. قاله: وبعدين؟ قاله: ابعد عن الاكل. 😄" }]),
          ...hist,
          ...extraMsgs,
          { role: "user", content: message }
        ],
        max_tokens: casual ? 70 : MAX_TOKENS,
        temperature: casual ? 0.3 : 0.15, top_p: 0.8,
        ...(casual ? { repetition_penalty: 1.15 } : {}),
        stream: wantStream
      };
      let res;
      try {
        res = await env.AI.run(MODEL_MAIN, aiArgs);
      } catch (e1) {
        if (!isCapErr(e1)) throw e1;
        res = await env.AI.run(MODEL_CHEAP, aiArgs);
      }
      if (wantStream) {
        ctx.waitUntil(Promise.all([
          env.CHAT_KV.put(ipKey, String(ipCount + 1), { expirationTtl: 172800 }),
          env.CHAT_KV.put(gKey, String(gCount + 1), { expirationTtl: 172800 })
        ]).catch(function () {}));
        return new Response(res, { status: 200, headers: Object.assign({}, headers, { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-store" }) });
      }
      answer = String((res && (res.response || res.result)) || "").trim();
    } catch (e) {
      var em = String(e && e.message || e);
      if (em.indexOf("4006") >= 0 || em.indexOf("daily free allocation") >= 0) {
        return reply({ error: "busy", reply: "The AI is resting for today. Back after 2 AM Cairo time. / الـ AI بياخد راحة النهارده، هيرجع بعد الساعة 2 الفجر بتوقيت القاهرة." }, 429, headers);
      }
      return reply({ error: "ai_failed", reply: "The helper could not answer just now. Please try again in a minute. / جرب تاني كمان دقيقة." }, 502, headers);
    }
    if (isAr(message)) {
      const cleaned = answer.replace(FOREIGN, "");
      if (casual && (cleaned !== answer || answer.length > 200)) answer = pick(P.fallback); else answer = cleaned;
    }
    if (/[\u0600-\u06FF]/.test(message) && /[\u0600-\u06FF]/.test(answer) && answer.length < 160) {
      answer = answer.replace(/[A-Za-z]+/g, "").replace(/\s{2,}/g, " ").trim();
    }
    if (!/(الله|ربنا|ماشاء|شاء|بإذن|حمد)/.test(message)) {
      answer = answer.replace(/(ماشي خير )?(إن|ان) شاء الله|(ما|ماش)ا? ?شاء الله|بإذن الله|الحمد ?لله|حمد ?لله|ربنا يوفقك|ربنا يبارك فيك/g, "").replace(/\s+([،.؟!])/g, "$1").replace(/^[\s،.]+/, "").replace(/\s{2,}/g, " ").trim();
    }
    if (/[\u0600-\u06FF]/.test(message)) answer = answer.replace(/\s*Check this against your book\.?/g, "").trim();
    else answer = answer.replace(/\s*راجع الإجابة مع كتابك\.?/g, "").trim();
    if (!answer) {
      return reply({ error: "empty_reply", reply: "The helper had nothing to say. Try asking in another way." }, 502, headers);
    }

    if (sources.length) answer += "\n\n" + (isAr(message) ? "المصادر:" : "Sources:") + "\n" + sources.slice(0, 3).map((x) => "- " + x.url).join("\n");
    ctx.waitUntil(Promise.all([
      env.CHAT_KV.put(ipKey, String(ipCount + 1), { expirationTtl: 172800 }),
      env.CHAT_KV.put(gKey, String(gCount + 1), { expirationTtl: 172800 })
    ]).catch(function () {}));

    return reply({ reply: answer }, 200, headers);
  }
};
