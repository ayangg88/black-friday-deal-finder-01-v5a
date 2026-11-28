// Pure deal filtering and sorting — no DOM, no imports.
// state: { q, cat, shop, min, sort }
// sort: "discount" | "saving" | "price" | "newlow"

import { discountPct, savedUsd } from "./deals.js";

export const SORTS = [
  ["discount", "Best discount"],
  ["saving", "Biggest saving"],
  ["price", "Lowest price"],
  ["newlow", "New lows first"],
];

const VERDICT_RANK = { low: 0, strong: 1, good: 2, wait: 3, fake: 4 };

export function applyFilters(deals, state) {
  const q = (state.q || "").trim().toLowerCase();
  let out = deals.filter((d) => {
    if (state.cat && state.cat !== "All" && d.cat !== state.cat) return false;
    if (state.shop && state.shop !== "All" && d.shop !== state.shop) return false;
    if (state.min && discountPct(d) < Number(state.min)) return false;
    if (q && !(d.name + " " + d.shop + " " + d.cat).toLowerCase().includes(q)) return false;
    return true;
  });
  const key = state.sort || "discount";
  if (key === "discount") out.sort((a, b) => discountPct(b) - discountPct(a) || savedUsd(b) - savedUsd(a));
  else if (key === "saving") out.sort((a, b) => savedUsd(b) - savedUsd(a));
  else if (key === "price") out.sort((a, b) => a.sale - b.sale);
  else if (key === "newlow") out.sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountPct(b) - discountPct(a));
  return out;
}

export function verdictCounts(deals) {
  const c = { low: 0, strong: 0, good: 0, wait: 0, fake: 0 };
  for (const d of deals) c[d.verdict]++;
  return c;
}

export function totalSaved(deals) {
  return deals.reduce((s, d) => s + savedUsd(d), 0);
}
