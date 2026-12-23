import { reasons } from "@/data/contact";

const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;
/** Best effort only: each server instance keeps its own list. */
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  for (const [key, times] of recent) if (now - times[times.length - 1] > WINDOW) recent.delete(key);
  const times = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW);
  if (times.length >= LIMIT) return true;
  recent.set(ip, [...times, now]);
  return false;
}

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");
const reply = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return reply("That message came through blank. Try again?", 400);

  // Hidden field that only bots fill in. Pretend it worked.
  if (text(body.website, 200)) return Response.json({ ok: true });

  const name = text(body.name, 100).replace(/[\r\n]+/g, " ");
  const email = text(body.email, 200);
  const message = text(body.message, 4000);
  const reason = reasons.find((item) => item.id === body.reason)?.label ?? "Hello";

  if (!name || !message) return reply("I need your name and a message.", 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply("That email doesn’t look right. Check it once?", 400);

  const { RESEND_API_KEY: key, CONTACT_TO: to, CONTACT_FROM: from } = process.env;
  if (!key || !to) return reply("The form isn’t plugged in yet. Message me on LinkedIn instead.", 503);

  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown"))
    return reply("That’s a lot of messages. Give it ten minutes.", 429);

  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: from || "Portfolio <onboarding@resend.dev>",
      to,
      reply_to: email,
      subject: `${reason}: ${name}`,
      text: `From: ${name} <${email}>\nAbout: ${reason}\n\n${message}`,
    }),
  }).catch(() => null);

  if (!sent?.ok) {
    console.error("Contact email failed", sent?.status);
    return reply("That one got lost backstage. Try again, or message me on LinkedIn.", 502);
  }
  return Response.json({ ok: true });
}
