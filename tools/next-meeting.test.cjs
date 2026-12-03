// Run: node tools/next-meeting.test.cjs
const assert = require("assert");
const { nextWednesday } = require("../docs/assets/next-meeting.js");
const iso = (d) => d.toISOString().slice(0, 10);
// Eastern is UTC-5 in December (EST), so 19:00 ET = 00:00 UTC next day.
assert.strictEqual(iso(nextWednesday(new Date("2026-12-03T17:00:00Z"))), "2026-12-09"); // Thu 12:00 ET
assert.strictEqual(iso(nextWednesday(new Date("2026-12-09T23:30:00Z"))), "2026-12-09"); // Wed 18:30 ET, still before 8 p.m.
assert.strictEqual(iso(nextWednesday(new Date("2026-12-10T01:30:00Z"))), "2026-12-16"); // Wed 20:30 ET, after the meeting ends
console.log("ok");
assert.strictEqual(iso(nextWednesday(new Date("2026-12-09T00:59:00Z"))), "2026-12-09"); // Tue 19:59 ET
assert.strictEqual(iso(nextWednesday(new Date("2026-12-12T12:00:00Z"))), "2026-12-16"); // Sat -> next Wed
console.log("all date-roll checks passed");
