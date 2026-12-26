import { DurableObject } from "cloudflare:workers";
import { C } from "./config.js";
import { ERR, OK, PG, pickLang } from "./i18n.js";
import { esc, toMin, isDate, addDays, slotMs, limaToday, randHex, newId, hashIp, fmtDate } from "./util.js";
import { onCreated, onDecided, onExpired, sendSummary, mailReady, guestUrl } from "./email.js";

const ACTIVE = "('auto_confirmed','confirmed','pending')";

// ---------------------------------------------------------------------------
// Durable Object: one instance holds every booking. Its methods run one at a
// time, so two guests can never take the same last seats.
// ---------------------------------------------------------------------------
export class Bookings extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS bookings(id TEXT PRIMARY KEY, created_at INTEGER, status TEXT, date TEXT, time TEXT, slot_min INTEGER, party INTEGER,
      name TEXT, email TEXT, phone TEXT, notes TEXT, lang TEXT, guest_token TEXT, owner_token TEXT, expires_at INTEGER, decided_at INTEGER, cancelled_by TEXT)`);
    this.sql.exec("CREATE INDEX IF NOT EXISTS b_date ON bookings(date,status)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS hits(k TEXT, t INTEGER)");
    this.sql.exec("CREATE INDEX IF NOT EXISTS h_k ON hits(k,t)");
  }

  occupancy(date, slotMin) {
    return this.sql.exec(`SELECT COALESCE(SUM(party),0) AS n FROM bookings WHERE date=? AND status IN ${ACTIVE} AND ABS(slot_min-?)<?`, date, slotMin, C.STAY_MINUTES).one().n;
  }

  hit(key, limit, windowMs) {
    const now = Date.now();
    this.sql.exec("DELETE FROM hits WHERE t<?", now - 86400000);
    if (this.sql.exec("SELECT COUNT(*) AS c FROM hits WHERE k=? AND t>?", key, now - windowMs).one().c >= limit) return false;
    this.sql.exec("INSERT INTO hits VALUES(?,?)", key, now);
    return true;
  }

  rules() {
    const today = limaToday();
    return { today, last_date: addDays(today, C.MAX_DAYS_AHEAD), capacity: C.CAPACITY, auto_confirm_up_to: C.AUTO_MAX_PARTY, max_party: C.MAX_PARTY, owner_reply_minutes: C.OWNER_REPLY_MINUTES, lead_minutes: C.LEAD_MINUTES };
  }

  availability(date, party) {
    const r = this.rules();
    if (!isDate(date)) return { ...r, error: "bad_date" };
    if (date < r.today) return { ...r, error: "past" };
    if (date > r.last_date) return { ...r, error: "too_far" };
    if (C.CLOSED_DATES.includes(date)) return { ...r, error: "closed" };
    const approvalDay = C.OWNER_APPROVAL_DATES.includes(date);
    const slots = C.SLOTS.filter((t) => slotMs(date, t) >= Date.now() + C.LEAD_MINUTES * 60000).map((time) => {
      const left = Math.max(0, C.CAPACITY - this.occupancy(date, toMin(time)));
      const instant = party <= C.AUTO_MAX_PARTY && left >= party && !approvalDay;
      return { time, mode: instant ? "instant" : "owner_confirms", seats_left: left };
    });
    return { ...r, date, party, slots };
  }

  async create(d, ipKey) {
    const fail = (error) => ({ ok: false, error });
    if (!this.hit("ip:" + ipKey, C.MAX_SUBMITS_PER_IP_HOUR, 3600000)) return fail("rate_limited");
    const a = this.availability(d.date, d.party);
    if (a.error) return fail(a.error);
    if (!C.SLOTS.includes(d.time)) return fail("bad_time");
    if (slotMs(d.date, d.time) < Date.now() + C.LEAD_MINUTES * 60000) return fail("past");
    const email = d.email.toLowerCase();
    if (this.sql.exec(`SELECT 1 FROM bookings WHERE email=? AND date=? AND time=? AND status IN ${ACTIVE}`, email, d.date, d.time).toArray().length) return fail("duplicate");
    const nowMin = limaToday();
    if (this.sql.exec(`SELECT COUNT(*) AS c FROM bookings WHERE email=? AND date>=? AND status IN ${ACTIVE}`, email, nowMin).one().c >= C.MAX_ACTIVE_PER_EMAIL) return fail("too_many_active");

    const slotMin = toMin(d.time);
    const before = this.occupancy(d.date, slotMin);
    const instant = d.party <= C.AUTO_MAX_PARTY && before + d.party <= C.CAPACITY && !C.OWNER_APPROVAL_DATES.includes(d.date);
    let id; do { id = newId(); } while (this.sql.exec("SELECT 1 FROM bookings WHERE id=?", id).toArray().length);
    const now = Date.now();
    const b = {
      id, created_at: now, status: instant ? "auto_confirmed" : "pending", date: d.date, time: d.time, slot_min: slotMin, party: d.party,
      name: d.name, email, phone: d.phone, notes: d.notes, lang: d.lang, guest_token: randHex(16), owner_token: randHex(16),
      expires_at: instant ? null : Math.min(now + (this.env.PENDING_SECONDS ? Number(this.env.PENDING_SECONDS) * 1000 : C.OWNER_REPLY_MINUTES * 60000), slotMs(d.date, d.time)), decided_at: instant ? now : null, cancelled_by: null,
    };
    this.sql.exec("INSERT INTO bookings VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)", ...Object.values(b));
    if (!instant) await this.scheduleAlarm();
    return { ok: true, booking: b, info: { before, over: before + d.party > C.CAPACITY } };
  }

  get(id) {
    const rows = this.sql.exec("SELECT * FROM bookings WHERE id=?", id).toArray();
    return rows[0] || null;
  }

  // action: confirm | decline | cancel.   by: "owner" | "guest".   Returns the booking and whether anything changed.
  decide(id, token, action, by) {
    const b = this.get(id);
    if (!b) return { ok: false, error: "not_found" };
    if (token !== (by === "owner" ? b.owner_token : b.guest_token)) return { ok: false, error: "bad_token" };
    const now = Date.now();
    const done = (status) => { this.sql.exec("UPDATE bookings SET status=?, decided_at=?, cancelled_by=? WHERE id=?", status, now, status === "cancelled" ? by : b.cancelled_by, id); return { ok: true, changed: true, booking: this.get(id) }; };
    if (action === "confirm" || action === "decline") {
      if (by !== "owner") return { ok: false, error: "bad_token" };
      const target = action === "confirm" ? "confirmed" : "declined";
      if (b.status === target) return { ok: true, changed: false, booking: b };
      if (b.status === "expired") return { ok: false, error: "expired" };
      if (b.status !== "pending") return { ok: false, error: "finished" };
      return done(target);
    }
    if (action === "cancel") {
      if (b.status === "cancelled") return { ok: true, changed: false, booking: b };
      if (!["auto_confirmed", "confirmed", "pending"].includes(b.status)) return { ok: false, error: "finished" };
      if (slotMs(b.date, b.time) < now) return { ok: false, error: "finished" };
      return done("cancelled");
    }
    return { ok: false, error: "bad_input" };
  }

  listForDate(date) {
    return this.sql.exec(`SELECT * FROM bookings WHERE date=? AND status IN ${ACTIVE} ORDER BY slot_min, created_at`, date).toArray();
  }

  async scheduleAlarm() {
    const next = this.sql.exec("SELECT MIN(expires_at) AS t FROM bookings WHERE status='pending'").one().t;
    if (next) await this.ctx.storage.setAlarm(Math.max(next, Date.now() + 1000));
  }

  async alarm() {
    const due = this.sql.exec("SELECT * FROM bookings WHERE status='pending' AND expires_at<=?", Date.now()).toArray();
    for (const b of due) this.sql.exec("UPDATE bookings SET status='expired', decided_at=? WHERE id=?", Date.now(), b.id);
    await this.scheduleAlarm();
    for (const b of due) await onExpired(this.env, { ...b, status: "expired" });
  }
}

// ---------------------------------------------------------------------------
// HTTP routes
// ---------------------------------------------------------------------------
const stub = (env) => env.BOOKINGS.get(env.BOOKINGS.idFromName("main"));
const HEAD = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer" };
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...HEAD, "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" } });
const wantsJson = (req) => /json/.test(req.headers.get("accept") || "") || /json/.test(req.headers.get("content-type") || "");

function shell(lang, title, inner) {
  const rtl = lang === "fa";
  return new Response(`<!doctype html><html lang="${lang}" dir="${rtl ? "rtl" : "ltr"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${esc(title)} | Bah Bah Persian Garden</title><link rel="stylesheet" href="/style.css">
<style>.card{background:#fff;border:2px solid var(--green);border-radius:10px;padding:24px;margin:28px 0}.card dl{display:grid;grid-template-columns:auto 1fr;gap:6px 18px;margin:16px 0}.card dt{color:#47625f}.card dd{margin:0;font-weight:700}.tag{display:inline-block;padding:4px 14px;border-radius:99px;background:var(--mist);font-weight:700}.err{color:var(--anar)}.card .btn{color:#fff;background:var(--green);border-color:var(--green)}.card .btn.bad{background:var(--anar);border-color:var(--anar)}.card .btn.line{background:transparent;color:var(--green)}</style></head>
<body><header class="top"><div class="bar"><a class="brand" href="${C.SITE}/"><img src="/assets/img/mark-white.webp" alt="" width="52" height="36"><span>Bah Bah</span></a></div></header>
<main class="wrap narrow" style="padding:20px 20px 60px"><h1 style="font-size:2rem;margin-top:28px">${esc(title)}</h1>${inner}</main></body></html>`, { headers: { ...HEAD, "Content-Type": "text/html; charset=utf-8" } });
}

const details = (b, lang) => {
  const p = PG[lang];
  return `<dl><dt>${p.date}</dt><dd>${esc(fmtDate(b.date, lang))}</dd><dt>${p.time}</dt><dd>${esc(b.time)}</dd><dt>${p.guests}</dt><dd>${b.party}</dd><dt>${p.ref}</dt><dd>${esc(b.id)}</dd></dl>`;
};
const errPage = (lang, code, status = 400) => { const r = shell(lang, PG[lang].error, `<div class="card"><p class="err">${esc((ERR[lang] || ERR.en)[code] || ERR.en.bad_input)}</p><p><a class="btn line" href="${C.SITE}/">${PG[lang].home}</a></p></div>`); return new Response(r.body, { status, headers: r.headers }); };

function clean(d) {
  const s = (v, n) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, n);
  const party = Number(d.party);
  return { name: s(d.name, 80), email: s(d.email, 120).toLowerCase(), phone: s(d.phone, 30), notes: s(d.notes, 500), lang: pickLang(d.lang), date: s(d.date, 10), time: s(d.time, 5), party: Number.isFinite(party) ? Math.trunc(party) : NaN, website: s(d.website, 50) };
}

async function reserve(req, env, ctx) {
  const ct = req.headers.get("content-type") || "";
  let raw = {};
  try { raw = ct.includes("json") ? await req.json() : Object.fromEntries(await req.formData()); } catch { raw = {}; }
  const d = clean(raw || {}); const lang = d.lang; const asJson = wantsJson(req);
  const fail = (error, status = 400) => (asJson ? json({ ok: false, error, message: ERR[lang][error] }, status) : errPage(lang, error, status));
  if (d.website) return asJson ? json({ ok: true, status: "pending", message: OK[lang].pending }) : shell(lang, PG[lang].result, `<div class="card"><p>${esc(OK[lang].pending)}</p></div>`); // honeypot: pretend success, store nothing
  if (!mailReady(env)) return fail("unavailable", 503);
  if (d.name.length < 2) return fail("bad_name");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(d.email)) return fail("bad_email");
  if (d.phone && !/^[\d+\-() ]{6,30}$/.test(d.phone)) return fail("bad_phone");
  if (!Number.isInteger(d.party) || d.party < 1) return fail("bad_party");
  if (d.party > C.MAX_PARTY) return fail("party_too_large");
  if (!isDate(d.date)) return fail("bad_date");
  const ip = req.headers.get("CF-Connecting-IP") || "local";
  const res = await stub(env).create(d, await hashIp(ip));
  if (!res.ok) return fail(res.error, res.error === "rate_limited" ? 429 : res.error === "duplicate" ? 409 : 400);
  const b = res.booking;
  const sent = await onCreated(env, b, res.info);
  const message = OK[lang][b.status === "auto_confirmed" ? "auto_confirmed" : "pending"];
  if (asJson) return json({ ok: true, status: b.status, id: b.id, date: b.date, time: b.time, party: b.party, email_sent: sent, message, manage_url: guestUrl(b) });
  return shell(lang, PG[lang].result, `<div class="card"><p><span class="tag">${esc(PG[lang].status[b.status === "auto_confirmed" ? "confirmed" : "pending"])}</span></p>${details(b, lang)}<p>${esc(message)}</p><p><a class="btn line" href="${C.SITE}/">${PG[lang].home}</a></p></div>`);
}

async function guestPage(req, env, id, url) {
  const t = url.searchParams.get("t") || "";
  const s = stub(env);
  let b = await s.get(id);
  const lang = b ? pickLang(b.lang) : "en";
  if (!b || b.guest_token !== t) return wantsJson(req) ? json({ ok: false, error: b ? "bad_token" : "not_found" }, 404) : errPage(lang, b ? "bad_token" : "not_found", 404);
  const p = PG[lang];
  let note = "";
  if (req.method === "POST") {
    const r = await s.decide(id, t, "cancel", "guest");
    if (!r.ok) return wantsJson(req) ? json({ ok: false, error: r.error, message: ERR[lang][r.error] }, 400) : errPage(lang, r.error);
    if (r.changed) await onDecided(env, r.booking, "cancel", "guest");
    b = r.booking; note = `<p>${esc(p.cancelled)}</p>`;
  }
  const publicB = { id: b.id, status: b.status, date: b.date, time: b.time, party: b.party };
  if (wantsJson(req)) return json({ ok: true, booking: publicB });
  const canCancel = ["auto_confirmed", "confirmed", "pending"].includes(b.status) && slotMs(b.date, b.time) > Date.now();
  const form = canCancel ? `<form method="post" action="${C.SITE}/api/b/${b.id}/guest?t=${esc(t)}"><p>${esc(p.cancelHelp)}</p><p><button class="btn bad" type="submit">${esc(p.cancel)}</button></p></form>` : "";
  return shell(lang, p.booking, `<div class="card"><p><span class="tag">${esc(p.status[b.status] || b.status)}</span></p>${details(b, lang)}${note}${form}<p><a class="btn line" href="${C.WHATSAPP}">${esc(p.wa)}</a></p></div>`);
}

async function ownerPage(req, env, id, url) {
  const s = stub(env);
  let t = url.searchParams.get("t") || "", a = url.searchParams.get("a") || "";
  if (req.method === "POST") { const f = await req.formData(); t = String(f.get("t") || t); a = String(f.get("a") || a); }
  const b = await s.get(id);
  if (!b || b.owner_token !== t || !["confirm", "decline", "cancel"].includes(a)) return errPage("en", b ? "bad_token" : "not_found", 404);
  const label = { confirm: "Confirm this booking", decline: "Decline this request", cancel: "Cancel this booking" }[a];
  const who = `${esc(b.name)}, ${b.party} guest${b.party > 1 ? "s" : ""}`;
  if (req.method === "POST") {
    const r = await s.decide(id, t, a, "owner");
    if (!r.ok) return errPage("en", r.error);
    if (r.changed) await onDecided(env, r.booking, a, "owner");
    const msg = { confirm: "Confirmed. The guest has their confirmation email.", decline: "Declined. The guest was told.", cancel: "Cancelled. The guest was told." }[a];
    return shell("en", "Done", `<div class="card"><p>${msg}</p>${details(r.booking, "en")}</div>`);
  }
  const bad = a !== "confirm" ? " bad" : "";
  return shell("en", label, `<div class="card"><p><span class="tag">Now: ${esc(PG.en.status[b.status] || b.status)}</span></p><p>${who}</p>${details(b, "en")}<form method="post" action="${C.SITE}/api/b/${b.id}/owner"><input type="hidden" name="t" value="${esc(t)}"><input type="hidden" name="a" value="${a}"><p><button class="btn${bad}" type="submit">${label}</button></p></form></div>`);
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const p = url.pathname.replace(/\/+$/, "");
    if (req.method === "OPTIONS") return new Response(null, { headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Content-Type,Accept" } });
    if (p === "/api/availability" && req.method === "GET") {
      const party = Math.trunc(Number(url.searchParams.get("party") || 2)) || 2;
      const date = url.searchParams.get("date");
      const s = stub(env);
      if (!date) return json({ ok: true, ...(await s.rules()) });
      const a = await s.availability(date, party);
      const lang = pickLang(url.searchParams.get("lang"));
      return a.error ? json({ ok: false, ...a, message: ERR[lang][a.error] }, 200) : json({ ok: true, ...a });
    }
    if (p === "/api/reserve" && req.method === "POST") return reserve(req, env, ctx);
    const m = p.match(/^\/api\/b\/([A-Z0-9-]{4,12})\/(guest|owner)$/);
    if (m && (req.method === "GET" || req.method === "POST")) return m[2] === "guest" ? guestPage(req, env, m[1], url) : ownerPage(req, env, m[1], url);
    return json({ ok: false, error: "not_found" }, 404);
  },

  // 07:00 Peru time: email the owner today's bookings.
  async scheduled(event, env, ctx) {
    const date = limaToday();
    const list = await stub(env).listForDate(date);
    if (list.length) await sendSummary(env, date, list);
  },
};
