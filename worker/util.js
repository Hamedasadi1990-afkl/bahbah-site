import { C } from "./config.js";

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
export const isDate = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && new Date(s + "T00:00:00Z").toISOString().slice(0, 10) === s;
export const addDays = (date, n) => { const [y, m, d] = date.split("-").map(Number); return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10); };
export const slotMs = (date, time) => {
  const [y, m, d] = date.split("-").map(Number); const [h, mi] = time.split(":").map(Number);
  return Date.UTC(y, m - 1, d, h, mi) - C.UTC_OFFSET_MIN * 60000;
};
export const limaToday = (now = Date.now()) => new Date(now + C.UTC_OFFSET_MIN * 60000).toISOString().slice(0, 10);
export const randHex = (bytes) => [...crypto.getRandomValues(new Uint8Array(bytes))].map((b) => b.toString(16).padStart(2, "0")).join("");
export const newId = () => { const a = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; const r = crypto.getRandomValues(new Uint8Array(5)); return "BB-" + [...r].map((b) => a[b % a.length]).join(""); };
export const hashIp = async (ip) => {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("bahbah|" + ip));
  return [...new Uint8Array(d)].slice(0, 8).map((b) => b.toString(16).padStart(2, "0")).join("");
};
export function fmtDate(date, lang) {
  const [y, m, d] = date.split("-").map(Number);
  const loc = { en: "en-GB", es: "es-PE", fa: "fa-u-ca-gregory-nu-latn" }[lang] || "en-GB";
  return new Intl.DateTimeFormat(loc, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(y, m - 1, d, 12)));
}
