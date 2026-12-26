// Booking rules. Change a value here, push to main, and it is live in about a minute.
const slots = (from, to) => {
  const out = [];
  for (let m = from; m <= to; m += 30) out.push(String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"));
  return out;
};

export const C = {
  SITE: "https://bahbahrestaurant.com",
  FROM: "Bah Bah Persian Garden <reservations@bahbahrestaurant.com>",
  REPLY_TO: "info@bahbahrestaurant.com",
  WHATSAPP: "https://wa.me/51914674782",
  PHONE: "+51 914 674 782",
  OWNER_TO: ["jj@iroon.com"],
  OWNER_CC: ["hamedasadi1990@gmail.com"],

  UTC_OFFSET_MIN: -300,                  // Peru time, no daylight saving
  SLOTS: [...slots(8 * 60, 14 * 60), ...slots(17 * 60, 21 * 60)], // open 8-15 and 17-22, last booking 1 hour before closing
  CAPACITY: 12,                          // seats
  STAY_MINUTES: 30,                      // 30 = capacity applies per time slot. Use 90 to count a 90-minute stay across neighbouring slots.
  AUTO_MAX_PARTY: 4,                     // 1 to 4 guests: confirmed instantly
  MAX_PARTY: 12,                         // 5 to 12 guests: the owner confirms by email
  LEAD_MINUTES: 120,                     // same-day bookings need this much notice
  MAX_DAYS_AHEAD: 60,
  OWNER_REPLY_MINUTES: 120,              // after this the guest is told to use WhatsApp
  CLOSED_DATES: [],                      // "YYYY-MM-DD": no online bookings that day
  OWNER_APPROVAL_DATES: [],              // "YYYY-MM-DD": every booking that day needs the owner's OK

  MAX_ACTIVE_PER_EMAIL: 3,
  MAX_SUBMITS_PER_IP_HOUR: 6,
};
