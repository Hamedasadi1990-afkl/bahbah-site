import { C } from "./config.js";
import { GM, PG, pickLang } from "./i18n.js";
import { esc, fmtDate } from "./util.js";

const GREEN = "#0b383f", SAFFRON = "#e3a52f";

export const guestUrl = (b) => `${C.SITE}/api/b/${b.id}/guest?t=${b.guest_token}`;
export const ownerUrl = (b, a) => `${C.SITE}/api/b/${b.id}/owner?t=${b.owner_token}&a=${a}`;

function render({ lang, subject, intro, hello, rows, buttons = [], notes = [], sign }) {
  const rtl = lang === "fa";
  const dir = rtl ? "rtl" : "ltr", align = rtl ? "right" : "left";
  const rowsHtml = rows.map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#47625f;white-space:nowrap;vertical-align:top">${esc(k)}</td><td style="padding:6px 0;font-weight:700">${v}</td></tr>`).join("");
  const btnHtml = buttons.map((b) => `<a href="${esc(b.url)}" style="display:inline-block;margin:6px 8px 6px 0;padding:11px 22px;border-radius:99px;background:${b.bg || GREEN};color:${b.fg || "#fff"};text-decoration:none;font-weight:700">${esc(b.label)}</a>`).join("");
  const html = `<!doctype html><html lang="${lang}" dir="${dir}"><body style="margin:0;background:#eef3f1;font-family:system-ui,Segoe UI,Arial,sans-serif;color:#16302f">
<div style="max-width:560px;margin:0 auto;background:#fff"><div style="background:${GREEN};color:#fff;padding:18px 24px;border-bottom:4px solid ${SAFFRON};font-size:20px;font-weight:700">Bah Bah Persian Garden</div>
<div style="padding:24px;text-align:${align};line-height:1.55">${hello ? `<p style="margin-top:0">${esc(hello)}</p>` : ""}<p style="margin-top:0">${esc(intro)}</p>
<table style="border-collapse:collapse;margin:14px 0;text-align:${align}">${rowsHtml}</table>${notes.map((n) => `<p>${n}</p>`).join("")}<p>${btnHtml}</p><p style="color:#47625f;margin-bottom:0">${esc(sign)}</p></div></div></body></html>`;
  const text = [hello, intro, "", ...rows.map(([k, v]) => `${k}: ${String(v).replace(/<[^>]+>/g, "")}`), "", ...notes.map((n) => n.replace(/<[^>]+>/g, "")), ...buttons.map((b) => `${b.label}: ${b.url}`), "", sign].filter((x) => x !== undefined && x !== null).join("\n");
  return { subject, html, text };
}

export function guestMail(kind, b) {
  const lang = pickLang(b.lang), g = GM[lang], k = g.kinds[kind];
  const d = fmtDate(b.date, lang);
  const rows = [[g.labels.date, esc(d)], [g.labels.time, esc(b.time)], [g.labels.guests, String(b.party)], [g.labels.ref, esc(b.id)]];
  if (b.notes) rows.push([g.labels.notes, esc(b.notes)]);
  const notes = [], buttons = [];
  if (kind === "confirmed" || kind === "received") {
    rows.push([g.labels.address, esc(g.address)], [g.labels.hours, esc(g.hours)]);
    notes.push(esc(g.late));
    buttons.push({ label: g.manage, url: guestUrl(b) });
  }
  const m = render({ lang, subject: k.subject(b, d, b.time), intro: k.intro, hello: g.hello(b.name), rows, buttons, notes, sign: g.sign });
  return { to: [b.email], replyTo: C.REPLY_TO, ...m };
}

const phoneLink = (p) => (p ? `<a href="https://wa.me/${esc(p.replace(/[^\d]/g, ""))}">${esc(p)}</a>` : "not given");

function ownerRows(b, extra = []) {
  const d = fmtDate(b.date, "en");
  return [["Guest", esc(b.name)], ["Date", esc(d)], ["Time", esc(b.time)], ["Guests", String(b.party)], ["Email", `<a href="mailto:${esc(b.email)}">${esc(b.email)}</a>`],
    ["Phone", phoneLink(b.phone)], ["Notes", b.notes ? esc(b.notes) : "none"], ["Guest language", esc(b.lang)], ["Reference", esc(b.id)], ...extra];
}

export function ownerMail(kind, b, info = {}) {
  const d = fmtDate(b.date, "en");
  const base = { to: C.OWNER_TO, cc: C.OWNER_CC, replyTo: b.email };
  const sign = "Bah Bah booking system";
  const who = `${b.party} guest${b.party > 1 ? "s" : ""}, ${d}, ${b.time}`;
  if (kind === "pending") {
    const warn = info.over ? [`<strong>Check:</strong> this slot already has ${info.before} of ${C.CAPACITY} seats booked or pending.`] : [];
    const why = b.party > C.AUTO_MAX_PARTY ? `Groups of ${C.AUTO_MAX_PARTY + 1} to ${C.MAX_PARTY} need your confirmation.` : "This slot is full or needs your approval.";
    return { ...base, ...render({ lang: "en", subject: `[Bah Bah] Please confirm: ${who} - ${b.name}`, intro: `${why} If you do nothing, the guest is told after ${C.OWNER_REPLY_MINUTES / 60} hours to message you on WhatsApp.`, rows: ownerRows(b), notes: warn,
      buttons: [{ label: "Confirm", url: ownerUrl(b, "confirm"), bg: "#1b7a43" }, { label: "Decline", url: ownerUrl(b, "decline"), bg: "#8c2536" }], sign }) };
  }
  if (kind === "auto") {
    return { ...base, ...render({ lang: "en", subject: `[Bah Bah] New booking: ${who} - ${b.name}`, intro: "Confirmed automatically. The guest has their confirmation.", rows: ownerRows(b),
      buttons: [{ label: "Cancel this booking", url: ownerUrl(b, "cancel"), bg: "#8c2536" }], sign }) };
  }
  if (kind === "cancelled_guest") return { ...base, ...render({ lang: "en", subject: `[Bah Bah] Cancelled by guest: ${who} - ${b.name}`, intro: "The guest cancelled. The seats are free again.", rows: ownerRows(b), sign }) };
  if (kind === "expired") return { ...base, ...render({ lang: "en", subject: `[Bah Bah] Request expired: ${who} - ${b.name}`, intro: "You did not answer in time. The guest was told to message you on WhatsApp. The seats are free again.", rows: ownerRows(b), sign }) };
  throw new Error("unknown owner mail " + kind);
}

export function summaryMail(date, list) {
  const d = fmtDate(date, "en");
  const lines = list.map((b) => `<tr><td style="padding:6px 12px 6px 0;font-weight:700;vertical-align:top">${esc(b.time)}</td><td style="padding:6px 0">${b.party} - ${esc(b.name)}${b.status === "pending" ? " <strong>(waiting for your answer)</strong>" : ""}<br><span style="color:#47625f">${esc(b.email)}${b.phone ? " · " + esc(b.phone) : ""}${b.notes ? " · " + esc(b.notes) : ""}</span></td></tr>`).join("");
  const total = list.filter((b) => b.status !== "pending").reduce((s, b) => s + b.party, 0);
  const text = list.map((b) => `${b.time}  ${b.party}  ${b.name}  ${b.email}${b.status === "pending" ? "  (waiting)" : ""}`).join("\n");
  const html = `<!doctype html><html><body style="margin:0;background:#eef3f1;font-family:system-ui,Segoe UI,Arial,sans-serif;color:#16302f"><div style="max-width:560px;margin:0 auto;background:#fff"><div style="background:${GREEN};color:#fff;padding:18px 24px;border-bottom:4px solid ${SAFFRON};font-size:20px;font-weight:700">Today's bookings</div><div style="padding:24px"><p style="margin-top:0">${esc(d)}: ${total} confirmed guests.</p><table style="border-collapse:collapse">${lines}</table></div></div></body></html>`;
  return { to: C.OWNER_TO, cc: C.OWNER_CC, subject: `[Bah Bah] Bookings today: ${total} guests`, html, text: `${d}: ${total} confirmed guests\n\n${text}` };
}

export async function sendMail(env, m) {
  if (env.EMAIL_DRY_RUN) { console.log("MAIL>" + JSON.stringify({ to: m.to, cc: m.cc, subject: m.subject, text: m.text })); return; }
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: C.FROM, to: m.to, cc: m.cc, reply_to: m.replyTo, subject: m.subject, html: m.html, text: m.text }),
  });
  if (!r.ok) throw new Error(`Resend ${r.status}: ${(await r.text()).slice(0, 300)}`);
}

export const mailReady = (env) => Boolean(env.EMAIL_DRY_RUN || env.RESEND_API_KEY);

async function sendAll(env, mails) {
  let ok = true;
  for (const m of mails) { try { await sendMail(env, m); } catch (e) { ok = false; console.error("mail failed:", e.message); } }
  return ok;
}

export const onCreated = (env, b, info) => sendAll(env, b.status === "auto_confirmed"
  ? [guestMail("confirmed", b), ownerMail("auto", b, info)]
  : [guestMail("received", b), ownerMail("pending", b, info)]);

export const onDecided = (env, b, action, by) => {
  if (action === "confirm") return sendAll(env, [guestMail("confirmed", b)]);
  if (action === "decline") return sendAll(env, [guestMail("declined", b)]);
  if (by === "guest") return sendAll(env, [guestMail("cancelled_guest", b), ownerMail("cancelled_guest", b)]);
  return sendAll(env, [guestMail("cancelled_owner", b)]);
};

export const onExpired = (env, b) => sendAll(env, [guestMail("expired", b), ownerMail("expired", b)]);
export const sendSummary = (env, date, list) => sendAll(env, [summaryMail(date, list)]);
