/*
 * data.js — the ONLY place numbers & plans live.
 * Swap this out for real ON-server data / a backend API later and the rest of
 * the app keeps working unchanged.
 */

/* ---- Plans -------------------------------------------------------------- */
const PLANS = [
  {
    id: "plan1",
    name: "Plan 1 — Starter",
    price: 500,
    tagline: "Outbound calling only",
    features: [
      { label: "Outbound calls", included: true },
      { label: "Inbound calls", included: false },
      { label: "Call recording", included: false },
    ],
  },
  {
    id: "plan2",
    name: "Plan 2 — Business",
    price: 900,
    tagline: "Inbound + Outbound",
    features: [
      { label: "Outbound calls", included: true },
      { label: "Inbound calls", included: true },
      { label: "Call recording", included: false },
    ],
  },
  {
    id: "plan3",
    name: "Plan 3 — Pro",
    price: 1500,
    tagline: "Inbound + Outbound + Recording",
    features: [
      { label: "Outbound calls", included: true },
      { label: "Inbound calls", included: true },
      { label: "Call recording", included: true },
    ],
  },
];

/* ---- Numbers ------------------------------------------------------------ */
/*
 * Generate ~100 numbers deterministically so "sold" flags stay stable across
 * page loads (no Math.random on every render). Replace `NUMBERS` with real
 * numbers pulled from your ON server when you wire up a backend.
 */
const NUMBERS = (function buildNumbers() {
  const list = [];
  // Pretend these come from a couple of prefixes on the ON server.
  const prefixes = ["01311", "01755", "01988", "01622"];
  let seed = 100; // deterministic pseudo-random for the "sold" flag
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  for (let i = 0; i < 100; i++) {
    const prefix = prefixes[i % prefixes.length];
    // last 6 digits, zero-padded, spread across the range
    const tail = String(100000 + i * 811).slice(-6);
    const number = prefix + tail;
    list.push({
      number,
      sold: rand() < 0.15, // ~15% shown as already sold
    });
  }
  return list;
})();
