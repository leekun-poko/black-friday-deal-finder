// verdict.js — the honest "is it really a deal?" signal for one deal.
// The score is built only from numbers on the card itself, so a shopper can re-do the
// maths: the percentage off the usual price, the dollars saved, and the maker's tag
// (a roundup calling it a lowest price yet, or a doorbuster, counts as evidence).
// A small cut stays a small cut however good the product is: that is the point of the signal.

export function percentOff(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function dollarsSaved(deal) {
  return Math.max(0, Math.round((deal.was - deal.price) * 100) / 100);
}

export function verdictFor(deal) {
  const pct = percentOff(deal);
  if (deal.tag === "Lowest yet" || pct >= 55) {
    return {
      key: "new-low",
      label: "REAL DEAL — new low",
      why: deal.tag === "Lowest yet"
        ? "The lowest price for it among the roundups checked, and a " + pct + "% cut."
        : "A " + pct + "% cut — deep enough that routine sales rarely reach it.",
    };
  }
  if (pct >= 40 || deal.tag === "Doorbuster") {
    return {
      key: "strong",
      label: "STRONG PRICE",
      why: "A " + pct + "% cut ($" + dollarsSaved(deal).toFixed(2).replace(/\.00$/, "") + " off) with a named source behind it.",
    };
  }
  if (pct >= 20) {
    return {
      key: "fair",
      label: "FAIR SALE",
      why: "A real " + pct + "% cut — worth it if you wanted it anyway, not a rush.",
    };
  }
  return {
    key: "thin",
    label: "THIN CUT — check first",
    why: "Only " + pct + "% off. Real, but compare stores before you buy.",
  };
}

export function dealScore(deal) {
  // One sortable number: mostly the percentage, with a small bonus for dollars saved
  // (a 40% cut on a TV saves more than a 40% cut on a cable) and for a maker's tag.
  const pct = percentOff(deal);
  const savedBonus = Math.min(15, dollarsSaved(deal) / 40);
  const tagBonus = deal.tag === "Lowest yet" ? 8 : deal.tag === "Doorbuster" ? 5 : 0;
  return Math.round((pct + savedBonus + tagBonus) * 10) / 10;
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}
