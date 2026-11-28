// main.js — routes and wiring for the deal finder.
//   #/            the board: search, category / store / discount filters, five sorts
//   #/deal/<id>   one deal in full, with the same product compared at other stores
// Filtering re-renders only the grid and the count, so the controls keep their focus
// and a screenshot taken mid-filter shows a board that visibly works.
// window.__shotReady flips to true once a page is on screen, for the screenshot script.

import { deals } from "./data.js";
import { applyBoard } from "./filters.js";
import { boardView, dealView, featuredDeal, gridHtml, missingView } from "./views.js";

const app = document.getElementById("app");
const state = { query: "", category: "All", store: "All", minOff: 0, sort: "best" };

function refreshGrid() {
  const shown = applyBoard(deals, state);
  const grid = document.getElementById("grid");
  const count = document.getElementById("count");
  if (grid) grid.innerHTML = gridHtml(shown);
  if (count) count.innerHTML = "Showing <strong>" + shown.length + "</strong> of " + deals.length + " checked deals";
  return shown;
}

function wireControls() {
  const q = document.getElementById("q");
  if (!q) return;
  q.addEventListener("input", () => { state.query = q.value; refreshGrid(); });
  document.getElementById("f-category").addEventListener("change", (e) => { state.category = e.target.value; refreshGrid(); });
  document.getElementById("f-store").addEventListener("change", (e) => { state.store = e.target.value; refreshGrid(); });
  document.getElementById("f-minoff").addEventListener("change", (e) => { state.minOff = Number(e.target.value); refreshGrid(); });
  document.getElementById("f-sort").addEventListener("change", (e) => { state.sort = e.target.value; refreshGrid(); });
  // A filter can be handed in with the address, e.g. #/?cat=Audio&off=50 — screenshots
  // use this to show a filtered board, and shoppers can share a filtered view.
  const params = new URLSearchParams(location.hash.split("?")[1] || "");
  let touched = false;
  if (params.get("q")) { state.query = params.get("q"); touched = true; }
  if (params.get("cat")) { state.category = params.get("cat"); touched = true; }
  if (params.get("store")) { state.store = params.get("store"); touched = true; }
  if (params.get("off")) { state.minOff = Number(params.get("off")); touched = true; }
  if (params.get("sort")) { state.sort = params.get("sort"); touched = true; }
  if (touched) {
    app.innerHTML = boardView({ shown: applyBoard(deals, state), total: deals.length, state, featured: featuredDeal(deals), allDeals: deals });
    wireControlsOnceMore();
  }
}

function wireControlsOnceMore() {
  const q = document.getElementById("q");
  if (!q) return;
  q.value = state.query;
  document.getElementById("f-category").value = state.category;
  document.getElementById("f-store").value = state.store;
  document.getElementById("f-minoff").value = String(state.minOff);
  document.getElementById("f-sort").value = state.sort;
  q.addEventListener("input", () => { state.query = q.value; refreshGrid(); });
  document.getElementById("f-category").addEventListener("change", (e) => { state.category = e.target.value; refreshGrid(); });
  document.getElementById("f-store").addEventListener("change", (e) => { state.store = e.target.value; refreshGrid(); });
  document.getElementById("f-minoff").addEventListener("change", (e) => { state.minOff = Number(e.target.value); refreshGrid(); });
  document.getElementById("f-sort").addEventListener("change", (e) => { state.sort = e.target.value; refreshGrid(); });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = (found ? found.title : "Not found") + " | Checked Deals — Black Friday Finder";
    app.innerHTML = found ? dealView(found, deals) : missingView();
  } else {
    document.title = "Checked Deals — Real Black Friday Deal Finder";
    const shown = applyBoard(deals, state);
    app.innerHTML = boardView({ shown, total: deals.length, state, featured: featuredDeal(deals), allDeals: deals });
    wireControls();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
