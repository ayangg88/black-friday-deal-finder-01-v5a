// Boot + hash routing for PriceLedger Apex.
// Routes: "#/" list (state from hash query), "#/showdowns", "#/deal/<id>".
// Filter controls write their state back into the hash so a filtered view
// is a shareable link and the controls always reflect the URL.

import { DEALS, CATS, SHOPS, CHECK_DAY, showdowns } from "./deals.js";
import { SORTS, applyFilters, verdictCounts, totalSaved } from "./filters.js";
import { listHTML, showdownHTML, detailHTML, money } from "./views.js";

const root = document.getElementById("app");
const qEl = document.getElementById("q");
const catEl = document.getElementById("cats");
const shopEl = document.getElementById("shop");
const minEl = document.getElementById("min");
const sortEl = document.getElementById("sort");
const countEl = document.getElementById("count");
const stripEl = document.getElementById("strip");
const navList = document.getElementById("nav-list");
const navShow = document.getElementById("nav-showdowns");

const DEFAULTS = { q: "", cat: "All", shop: "All", min: "", sort: "discount" };

function readState() {
  const raw = location.hash.replace(/^#\/\?/, "").replace(/^#\//, "");
  const p = new URLSearchParams(raw.startsWith("?") ? raw.slice(1) : raw);
  const s = { ...DEFAULTS };
  if (p.get("q")) s.q = p.get("q");
  if (p.get("cat") && (p.get("cat") === "All" || CATS.includes(p.get("cat")))) s.cat = p.get("cat");
  if (p.get("shop") && (p.get("shop") === "All" || SHOPS.includes(p.get("shop")))) s.shop = p.get("shop");
  if (p.get("min")) s.min = p.get("min");
  if (p.get("sort") && SORTS.some(([k]) => k === p.get("sort"))) s.sort = p.get("sort");
  return s;
}

function stateToHash(s) {
  const p = new URLSearchParams();
  if (s.q) p.set("q", s.q);
  if (s.cat !== "All") p.set("cat", s.cat);
  if (s.shop !== "All") p.set("shop", s.shop);
  if (s.min) p.set("min", s.min);
  if (s.sort !== "discount") p.set("sort", s.sort);
  const qs = p.toString();
  return "#/" + (qs ? "?" + qs : "");
}

function syncControls(s) {
  qEl.value = s.q;
  shopEl.value = s.shop;
  minEl.value = s.min;
  sortEl.value = s.sort;
  [...catEl.children].forEach((b) => b.classList.toggle("on", b.dataset.cat === s.cat));
}

function buildChips() {
  catEl.innerHTML = ["All", ...CATS].map((c) =>
    `<button type="button" data-cat="${c}" class="chip${c === "All" ? " on" : ""}">${c}</button>`).join("");
  catEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    const s = readState();
    s.cat = b.dataset.cat;
    location.hash = stateToHash(s);
  });
}

function buildSelects() {
  shopEl.innerHTML = ["All", ...SHOPS].map((s) => `<option>${s}</option>`).join("");
  minEl.innerHTML = `<option value="">Any discount</option>` +
    [20, 30, 40, 50, 60, 70].map((m) => `<option value="${m}">${m}%+ off</option>`).join("");
  sortEl.innerHTML = SORTS.map(([k, label]) => `<option value="${k}">${label}</option>`).join("");
}

function renderStrip() {
  const c = verdictCounts(DEALS);
  stripEl.innerHTML = `<span class="s-low">${c.low} NEW LOW</span><span class="s-strong">${c.strong} STRONG</span><span class="s-good">${c.good} GOOD</span><span class="s-wait">${c.wait} WAIT</span><span class="s-fake">${c.fake} FAKE SALE</span><span class="s-total">Total saved ${money(totalSaved(DEALS))}</span>`;
}

function render() {
  const hash = location.hash || "#/";
  renderStrip();
  if (hash.startsWith("#/deal/")) {
    const id = decodeURIComponent(hash.slice(7));
    const d = DEALS.find((x) => x.id === id);
    navList.classList.remove("on");
    navShow.classList.remove("on");
    root.innerHTML = d ? detailHTML(d) : `<p class="empty">Deal not found. <a href="#/">Back to all deals</a>.</p>`;
    document.getElementById("filters").hidden = true;
    window.scrollTo(0, 0);
    return;
  }
  document.getElementById("filters").hidden = false;
  if (hash.startsWith("#/showdowns")) {
    navShow.classList.add("on");
    navList.classList.remove("on");
    root.innerHTML = `<h2 class="page-title">Store showdowns — ${showdowns().length} products, priced at 2+ stores</h2>` + showdownHTML();
    countEl.textContent = `${showdowns().length} showdowns`;
    return;
  }
  const s = readState();
  syncControls(s);
  navList.classList.add("on");
  navShow.classList.remove("on");
  const rows = applyFilters(DEALS, s);
  countEl.textContent = `${rows.length} of ${DEALS.length} deals · checked ${CHECK_DAY}`;
  root.innerHTML = `<h2 class="page-title">Best discounts first</h2>` + listHTML(rows);
}

let deb = 0;
qEl.addEventListener("input", () => {
  clearTimeout(deb);
  deb = setTimeout(() => {
    const s = readState();
    s.q = qEl.value.trim();
    location.hash = stateToHash(s);
  }, 200);
});
shopEl.addEventListener("change", () => { const s = readState(); s.shop = shopEl.value; location.hash = stateToHash(s); });
minEl.addEventListener("change", () => { const s = readState(); s.min = minEl.value; location.hash = stateToHash(s); });
sortEl.addEventListener("change", () => { const s = readState(); s.sort = sortEl.value; location.hash = stateToHash(s); });
window.addEventListener("hashchange", render);

buildChips();
buildSelects();
render();
