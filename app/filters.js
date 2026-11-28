// filters.js — search, filter and sort for the deal board.
// Pure functions over the deals array, so the board, the counts and the detail page's
// "same product at other stores" list all use exactly the same rules.

import { dealScore, percentOff } from "./verdict.js";

export function searchDeals(deals, query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return deals.slice();
  return deals.filter((d) =>
    (d.title + " " + d.store + " " + d.category).toLowerCase().includes(q),
  );
}

export function filterDeals(deals, { category = "All", store = "All", minOff = 0 } = {}) {
  return deals.filter((d) => {
    if (category !== "All" && d.category !== category) return false;
    if (store !== "All" && d.store !== store) return false;
    if (percentOff(d) < Number(minOff)) return false;
    return true;
  });
}

export function sortDeals(deals, mode) {
  const list = deals.slice();
  if (mode === "percent") list.sort((a, b) => percentOff(b) - percentOff(a) || a.price - b.price);
  else if (mode === "price-low") list.sort((a, b) => a.price - b.price);
  else if (mode === "price-high") list.sort((a, b) => b.price - a.price);
  else if (mode === "savings") list.sort((a, b) => (b.was - b.price) - (a.was - a.price));
  else list.sort((a, b) => dealScore(b) - dealScore(a) || percentOff(b) - percentOff(a));
  return list;
}

export function applyBoard(deals, state) {
  const searched = searchDeals(deals, state.query);
  const filtered = filterDeals(searched, state);
  return sortDeals(filtered, state.sort);
}

export function sameProductElsewhere(deals, deal) {
  // The same product name at a different store: the comparison a shopper actually wants.
  return deals.filter((d) => d.id !== deal.id && d.title === deal.title);
}
