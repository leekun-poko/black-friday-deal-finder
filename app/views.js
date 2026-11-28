// views.js — how the board, a deal card and a deal detail page look in HTML.
// All deal text is escaped before it goes into the page, and every card shows the full
// set a shopper needs: product, store, sale price, usual price, % off, verdict, the
// store link, the check time and the source the price was read in.

import { CHECKED_LABEL, categories, stores } from "./data.js";
import { dollarsSaved, money, percentOff, verdictFor } from "./verdict.js";
import { sameProductElsewhere } from "./filters.js";

export function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

function checkedShort(iso) {
  return iso.slice(0, 10) + " " + iso.slice(11, 16) + " UTC";
}

// Category icons, drawn in code as inline SVG (the site may not load any image over
// the network, so every picture on the page is one of these little line drawings).
const ICON_PATHS = {
  "TVs": '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M9 21h6"/>',
  "Audio": '<path d="M4 15v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/>',
  "Laptops": '<rect x="5" y="5" width="14" height="9" rx="1.5"/><path d="M3 19h18l-1.5-3h-15z"/>',
  "Phones": '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
  "Gaming": '<rect x="3" y="8" width="18" height="9" rx="4.5"/><path d="M8 11v3M6.5 12.5h3M16 11.5h.01M18 14h.01"/>',
  "Smart Home": '<path d="M4 11l8-7 8 7"/><path d="M6 10v9h12v-9"/><circle cx="12" cy="14" r="2"/>',
  "Home & Kitchen": '<path d="M5 4h11v6a5.5 5.5 0 0 1-11 0z"/><path d="M16 6h2.5a2.5 2.5 0 0 1 0 5H16M8 21h6"/>',
  "Fashion": '<path d="M6 8h12l-1 12a2 2 0 0 1-2 1.8H9A2 2 0 0 1 7 20z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
};

export function catIcon(category) {
  const paths = ICON_PATHS[category] || '<circle cx="12" cy="12" r="8"/>';
  return '<svg class="cat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + "</svg>";
}

export function catClass(category) {
  return "cat-" + category.toLowerCase().replace(/[^a-z]+/g, "-");
}

export function verdictBadge(deal) {
  const v = verdictFor(deal);
  return '<span class="verdict verdict-' + v.key + '">' + esc(v.label) + "</span>";
}

export function dealCard(deal) {
  const pct = percentOff(deal);
  return (
    '<article class="card ' + catClass(deal.category) + '">' +
    '<div class="card-top"><span class="store">' + catIcon(deal.category) + esc(deal.store) + '</span>' +
    '<span class="pct">-' + pct + "%</span></div>" +
    '<h3><a href="#/deal/' + esc(deal.id) + '">' + esc(deal.title) + "</a></h3>" +
    '<p class="prices"><span class="now">' + money(deal.price) + '</span> ' +
    '<span class="was">' + money(deal.was) + '</span> ' +
    '<span class="save">save ' + money(dollarsSaved(deal)) + "</span></p>" +
    verdictBadge(deal) +
    '<p class="note">' + esc(deal.note) + "</p>" +
    '<p class="meta">Checked ' + checkedShort(deal.checked) + "<br>Source: " + esc(deal.source) + "</p>" +
    '<p class="actions"><a class="buy" href="' + esc(deal.url) + '" target="_blank" rel="noopener">View at ' + esc(deal.store) + " →</a> " +
    '<a class="detail" href="#/deal/' + esc(deal.id) + '">Details</a></p>' +
    "</article>"
  );
}

export function featuredDeal(deals) {
  let best = null;
  for (const d of deals) {
    if (!best || percentOff(d) > percentOff(best)) best = d;
  }
  return best;
}

export function boardView({ shown, total, state, featured, allDeals }) {
  const catOptions = ["All"].concat(categories).map((c) =>
    '<option value="' + esc(c) + '"' + (state.category === c ? " selected" : "") + ">" + esc(c) + "</option>").join("");
  const storeOptions = ["All"].concat(stores).map((s) =>
    '<option value="' + esc(s) + '"' + (state.store === s ? " selected" : "") + ">" + esc(s) + "</option>").join("");
  const offOptions = [[0, "Any discount"], [30, "30% off or more"], [50, "50% off or more"], [60, "60% off or more"]].map(([v, label]) =>
    '<option value="' + v + '"' + (Number(state.minOff) === v ? " selected" : "") + ">" + label + "</option>").join("");
  const sortOptions = [
    ["best", "Best deal first"], ["percent", "Biggest % off"], ["savings", "Biggest $ saved"],
    ["price-low", "Price: low to high"], ["price-high", "Price: high to low"],
  ].map(([v, label]) =>
    '<option value="' + v + '"' + (state.sort === v ? " selected" : "") + ">" + label + "</option>").join("");

  const cards = shown.length
    ? shown.map(dealCard).join("")
    : '<p class="empty">No deals match that search and those filters. Loosen a filter — every deal on this board is real, so a smaller list is still a true one.</p>';

  const heroIcons = categories.map((c) =>
    '<span class="hero-chip ' + catClass(c) + '">' + catIcon(c) + esc(c) + "</span>").join("");
  return (
    '<section class="hero">' +
    '<div class="hero-art" aria-hidden="true"><span class="hero-tag">up to -79%</span></div>' +
    "<h1>Real Black Friday deals, checked — not just labelled.</h1>" +
    '<p class="hero-chips">' + heroIcons + "</p>" +
    "<p class=\"lede\">" + total + " Black Friday &amp; Cyber Monday deals from Amazon, Walmart, Best Buy, Target, Newegg and Kate Spade Outlet, each found in a named deals roundup and re-checked on 28 Nov 2026 — most on the store's own product page, which is where the card's link goes. Every card shows its sale price, usual price and check time, and carries an honest verdict: a thin cut says so.</p>" +
    '<p class="checked">' + esc(CHECKED_LABEL) + " · Sale window: Black Friday 27 Nov – Cyber Monday 30 Nov 2026</p>" +
    '<p class="stats"><strong>' + total + '</strong> deals · <strong>' + stores.length + '</strong> stores · <strong>' + categories.length + '</strong> categories · deepest cut <strong>-' + percentOff(featuredDeal(allDeals)) + '%</strong> · every price checked, none invented</p>' +
    "</section>" +
    ((state.category === "All" && state.store === "All" && Number(state.minOff) === 0 && !(state.query || "").trim())
      ? '<section class="featured ' + catClass(featured.category) + '">' +
    '<p class="featured-kicker">★ Strongest cut on the board</p>' +
    '<div class="featured-body"><div class="featured-main">' +
    '<p class="store">' + catIcon(featured.category) + esc(featured.store) + " · " + esc(featured.category) + "</p>" +
    '<h2><a href="#/deal/' + esc(featured.id) + '">' + esc(featured.title) + "</a></h2>" +
    '<p class="note">' + esc(featured.note) + "</p>" +
    verdictBadge(featured) +
    '</div><div class="featured-side">' +
    '<p class="prices big"><span class="now">' + money(featured.price) + '</span> <span class="was">' + money(featured.was) + '</span></p>' +
    '<p class="save-line">You save ' + money(dollarsSaved(featured)) + " (-" + percentOff(featured) + '%)</p>' +
    '<p class="actions"><a class="buy big-buy" href="' + esc(featured.url) + '" target="_blank" rel="noopener">View at ' + esc(featured.store) + " →</a></p>" +
    '<p class="meta">Checked ' + checkedShort(featured.checked) + "<br>Source: " + esc(featured.source) + "</p>" +
    "</div></div></section>"
      : "") +
    '<form class="controls" id="controls">' +
    '<label class="search">Search deals<input id="q" type="search" placeholder="Try: AirPods, OLED, vacuum…" value="' + esc(state.query || "") + '"></label>' +
    '<label>Category<select id="f-category">' + catOptions + "</select></label>" +
    '<label>Store<select id="f-store">' + storeOptions + "</select></label>" +
    '<label>Discount<select id="f-minoff">' + offOptions + "</select></label>" +
    '<label>Sort<select id="f-sort">' + sortOptions + "</select></label>" +
    "</form>" +
    '<h2 class="grid-head">All checked deals</h2>' +
    '<p class="count" id="count">Showing <strong>' + shown.length + "</strong> of " + total + " checked deals</p>" +
    '<section class="grid" id="grid">' + cards + "</section>" +
    '<section class="how"><h2>How to read the verdicts</h2>' +
    "<p><strong>REAL DEAL — new low</strong>: a roundup calls it a lowest price yet, or the cut is 55%+. <strong>STRONG PRICE</strong>: 40%+ off with a named source. <strong>FAIR SALE</strong>: a real 20–39% cut. <strong>THIN CUT</strong>: under 20% — real, but compare stores first. The Switch 2 bundle and the MacBook Neo are on this board with thin verdicts on purpose: a finder that only shows bargains is advertising, not checking.</p>" +
    "<h2>Sold out, or the sale ends?</h2>" +
    "<p>Cards stay on the board with their check time until the sale window closes on 30 Nov 2026, even if a deal sells out — the record of what the price was, and when it was checked, stays honest that way. Live stock is the store link's job: open it and the store shows today's availability. Nothing on this board is backdated or carried over from before the sale opened.</p>" +
    "<h2>Where the prices were read</h2>" +
    "<p>First found in named roundups — The Shortcut's Black Friday deals 2026 · Benzinga's tech deals report of 27 Nov 2026 via TradingView · PC Guide's live deals page · Yahoo Shopping's roundup · PhoneArena's phone deals · Bob Vila's kitchen deals · DealNews — then re-checked on 28 Nov 2026, most of them on the store's own product page. Each card names its own source, and where a Friday roundup price had already moved (the 98-inch Hisense), the card shows today's store price and says so.</p></section>"
  );
}

export function gridHtml(shown) {
  return shown.length ? shown.map(dealCard).join("") : '<p class="empty">No deals match. Loosen a filter above.</p>';
}

export function dealView(deal, allDeals) {
  const v = verdictFor(deal);
  const pct = percentOff(deal);
  const others = sameProductElsewhere(allDeals, deal);
  const compare = others.length
    ? '<section class="compare"><h2>Same product, other stores</h2>' + others.map((o) =>
        '<p><strong>' + esc(o.store) + "</strong>: " + money(o.price) + " (was " + money(o.was) + ", -" + percentOff(o) + '%) — <a href="' + esc(o.url) + '" target="_blank" rel="noopener">view at ' + esc(o.store) + "</a> · <a href=\"#/deal/" + esc(o.id) + '">its card</a></p>').join("") + "</section>"
    : "";
  return (
    '<p class="back"><a href="#/">← All deals</a></p>' +
    '<article class="detail-page ' + catClass(deal.category) + '">' +
    '<div class="card-top"><span class="store">' + catIcon(deal.category) + esc(deal.store) + '</span><span class="pct">-' + pct + "%</span></div>" +
    "<h1>" + esc(deal.title) + "</h1>" +
    '<p class="prices big"><span class="now">' + money(deal.price) + '</span> <span class="was">' + money(deal.was) + '</span> <span class="save">you save ' + money(dollarsSaved(deal)) + " (" + pct + "%)</span></p>" +
    verdictBadge(deal) +
    '<p class="why">' + esc(v.why) + "</p>" +
    '<p class="note">' + esc(deal.note) + "</p>" +
    '<dl class="facts">' +
    "<div><dt>Store</dt><dd>" + esc(deal.store) + "</dd></div>" +
    "<div><dt>Category</dt><dd>" + esc(deal.category) + "</dd></div>" +
    "<div><dt>Price checked</dt><dd>" + checkedShort(deal.checked) + " (Sat 28 Nov 2026)</dd></div>" +
    "<div><dt>Price read in</dt><dd>" + esc(deal.source) + "</dd></div>" +
    "</dl>" +
    '<p class="actions"><a class="buy big-buy" href="' + esc(deal.url) + '" target="_blank" rel="noopener">View this deal at ' + esc(deal.store) + " →</a></p>" +
    "<p class=\"fineprint\">Prices were read in the source above at the check time and can change or sell out during the sale weekend. Open the store link to confirm the live price before you buy.</p>" +
    compare +
    "</article>"
  );
}

export function missingView() {
  return '<p class="back"><a href="#/">← All deals</a></p><article class="detail-page"><h1>That deal is not on the board</h1><p>It may have sold out, or the link is old. The full checked board is on the home page.</p></article>';
}
