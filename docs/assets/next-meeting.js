// Rolls the "next meeting" date forward every Wednesday.
// Meetings run 6–8 p.m. Eastern; after 8 p.m. on a Wednesday the date moves to the following week.
// Without JavaScript the page keeps the date written in the HTML.
(function () {
  var ZONE = "America/New_York";
  var MEETING_END_HOUR = 20;

  function easternNow(now) {
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: ZONE, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", hourCycle: "h23"
    }).formatToParts(now);
    var out = {};
    parts.forEach(function (p) { out[p.type] = parseInt(p.value, 10); });
    return out;
  }

  function nextWednesday(now) {
    var et = easternNow(now);
    var dayOfWeek = new Date(Date.UTC(et.year, et.month - 1, et.day)).getUTCDay(); // 0 = Sunday, 3 = Wednesday
    var delta = (3 - dayOfWeek + 7) % 7;
    if (delta === 0 && et.hour >= MEETING_END_HOUR) delta = 7;
    return new Date(Date.UTC(et.year, et.month - 1, et.day + delta));
  }

  function render() {
    var target = nextWednesday(new Date());
    var label = target.toLocaleDateString("en-US", {
      timeZone: "UTC", weekday: "long", month: "long", day: "numeric", year: "numeric"
    });
    document.querySelectorAll(".next-date").forEach(function (el) { el.textContent = label; });
  }

  if (typeof window !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
    else render();
  }
  if (typeof module !== "undefined") module.exports = { nextWednesday: nextWednesday };
})();
