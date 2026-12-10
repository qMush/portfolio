import { NextResponse } from "next/server";
import { parseBrief, type Brief } from "@/lib/brief";

// Секреты читаются только здесь, на сервере. В браузер они не попадают.
const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, SUPABASE_URL, SUPABASE_ANON_KEY } = process.env;

// Простая защита от спама: не больше 5 брифов с одного IP за 10 минут.
// Живёт в памяти одного серверного инстанса, поэтому это «лежачий полицейский», а не стена.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function toTelegram(b: Brief) {
  const line = (label: string, value: string | string[]) => {
    const v = Array.isArray(value) ? value.join(", ") : value;
    return v ? `<b>${label}:</b> ${esc(v)}` : null;
  };
  return [
    "📝 <b>Новый бриф с сайта</b>",
    "",
    line("Имя", b.name),
    line("Контакт", b.contact),
    "",
    line("Бизнес", b.business),
    line("Город", b.city),
    line("Главное действие", b.goals),
    line("Клиенты", b.clients),
    line("Почему выбирают их", b.advantage),
    line("Что уже есть", b.assets),
    line("Разделы", b.sections),
    line("Нравятся сайты", b.references),
    line("Домен", b.domain),
    line("Срок", b.deadline),
    line("Бюджет", b.budget),
    line("Комментарий", b.comment),
  ]
    .filter((l) => l !== null)
    .join("\n")
    .slice(0, 4000); // лимит Telegram на сообщение — 4096 символов
}

async function sendTelegram(b: Brief) {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return false;
  const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: toTelegram(b),
      parse_mode: "HTML",
      disable_web_page_preview: true,
    }),
  });
  if (!res.ok) console.error("Telegram error", res.status, await res.text());
  return res.ok;
}

async function saveSupabase(b: Brief) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return false;
  // Пишем через REST API Supabase с anon-ключом. RLS разрешает anon только insert.
  const res = await fetch(`${SUPABASE_URL}/rest/v1/briefs`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      name: b.name,
      contact: b.contact,
      business: b.business,
      city: b.city || null,
      goals: b.goals,
      clients: b.clients || null,
      advantage: b.advantage || null,
      assets: b.assets,
      sections: b.sections,
      references_: b.references || null,
      domain: b.domain || null,
      deadline: b.deadline || null,
      budget: b.budget || null,
      comment: b.comment || null,
    }),
  });
  if (!res.ok) console.error("Supabase error", res.status, await res.text());
  return res.ok;
}

export async function POST(req: Request) {
  let data: unknown;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Не получилось прочитать форму" }, { status: 400 });
  }

  // Honeypot: скрытое поле, которое заполняют только боты. Делаем вид, что всё ок.
  if (data && typeof data === "object" && (data as Record<string, unknown>).website) {
    return NextResponse.json({ ok: true });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(ip)) {
    return NextResponse.json(
      { error: "Слишком много отправок. Попробуйте через несколько минут." },
      { status: 429 },
    );
  }

  const parsed = parseBrief(data);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  if (!TELEGRAM_BOT_TOKEN && !SUPABASE_URL) {
    console.error("Brief: не заданы переменные окружения TELEGRAM_* и SUPABASE_*");
    return NextResponse.json({ error: "Форма временно не работает" }, { status: 500 });
  }

  const [tg, db] = await Promise.all([
    sendTelegram(parsed.brief).catch((e) => (console.error(e), false)),
    saveSupabase(parsed.brief).catch((e) => (console.error(e), false)),
  ]);

  // Достаточно, чтобы бриф дошёл хотя бы куда-то одно
  if (!tg && !db) {
    return NextResponse.json({ error: "Не получилось отправить. Напишите мне в WhatsApp." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
