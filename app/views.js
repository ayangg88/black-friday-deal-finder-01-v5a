// Rendering: list cards, showdown bars, and the deal detail page.
// All strings come from deals.js; nothing here fetches or invents data.

import { DEALS, VERDICT_LABEL, VERDICT_WHY, CHECK_DAY, discountPct, savedUsd, shopLink, showdowns } from "./deals.js";

export function money(n) {
  return "$" + n.toLocaleString("en-US");
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function badge(d) {
  return `<span class="v v-${d.verdict}">${VERDICT_LABEL[d.verdict]}</span>`;
}

function saveBar(d) {
  const pct = discountPct(d);
  return `<div class="bar" role="img" aria-label="${pct}% off"><i style="width:${pct}%"></i></div>`;
}

export function cardHTML(d) {
  const pct = discountPct(d);
  return `<article class="card">
    <div class="card-top"><span class="cat">${esc(d.cat)} · ${d.checked} WIB</span>${badge(d)}</div>
    <h3><a href="#/deal/${d.id}" title="${esc(d.name)}">${esc(d.name)}</a></h3>
    ${saveBar(d)}
    <div class="prices"><span class="sale">${money(d.sale)}</span><span class="was">${money(d.was)}</span><span class="pct">−${pct}%</span><span class="meta"><a class="store-link" href="${shopLink(d.shop, d.name)}" target="_blank" rel="noopener">${esc(d.shop)} ↗</a> · Save ${money(savedUsd(d))}</span></div>
  </article>`;
}

export function listHTML(deals) {
  if (!deals.length) return `<p class="empty">No deals match those filters. Clear the search or lower the minimum discount.</p>`;
  return `<div class="grid">${deals.map(cardHTML).join("")}</div>`;
}

export function showdownHTML() {
  const groups = showdowns();
  const rows = groups.map((g) => {
    const best = Math.min(...g.map((d) => d.sale));
    const maxWas = Math.max(...g.map((d) => d.was));
    const bars = g.slice().sort((a, b) => a.sale - b.sale).map((d) => {
      const w = Math.max(8, Math.round((d.sale / maxWas) * 100));
      return `<div class="sd-row">
        <span class="sd-shop">${esc(d.shop)}${d.sale === best ? ' <b class="best">★ lowest</b>' : ""}</span>
        <span class="sd-bar"><i style="width:${w}%"></i></span>
        <span class="sd-price">${money(d.sale)}</span>
        <a class="sd-link" href="${shopLink(d.shop, d.name)}" target="_blank" rel="noopener">Shop →</a>
      </div>`;
    }).join("");
    return `<section class="showdown">
      <h3><a href="#/deal/${g[0].id}">${esc(g[0].name)}</a></h3>
      <p class="sd-sub">Usual price ${money(g[0].was)} · ${g.length} stores checked · save up to ${money(g[0].was - best)}</p>
      ${bars}
    </section>`;
  }).join("");
  return `<div class="showdowns">
    <p class="lede">${groups.length} products verified at two or more stores. Same item, same usual price — the bars show who actually charges least.</p>
    ${rows}
  </div>`;
}

export function detailHTML(d) {
  const others = DEALS.filter((x) => x.id.split("@")[0] === d.id.split("@")[0] && x.id !== d.id);
  const pct = discountPct(d);
  const compare = others.length ? `<section class="compare">
      <h2>Same product, other stores</h2>
      ${others.map((o) => `<div class="sd-row">
        <span class="sd-shop">${esc(o.shop)}</span>
        <span class="sd-bar"><i style="width:${Math.max(8, Math.round((o.sale / d.was) * 100))}%"></i></span>
        <span class="sd-price">${money(o.sale)}</span>
        <a class="sd-link" href="${shopLink(o.shop, o.name)}" target="_blank" rel="noopener">Shop →</a>
      </div>`).join("")}
      <p class="note">This listing: ${money(d.sale)} at ${esc(d.shop)}. The cheapest verified price for this product is ${money(Math.min(d.sale, ...others.map((o) => o.sale)))}.</p>
    </section>` : "";
  return `<article class="detail">
    <p class="crumbs"><a href="#/">← All deals</a> · ${esc(d.cat)} · ${esc(d.shop)}</p>
    <h2>${esc(d.name)}</h2>
    <div class="big-price">
      <div class="big-sale">${money(d.sale)} <span class="pct-big">−${pct}%</span></div>
      <div class="big-was">Usual price ${money(d.was)} · you save ${money(savedUsd(d))}</div>
      ${saveBar(d)}
    </div>
    <div class="verdict-box v-${d.verdict}">
      <strong>Verdict: ${VERDICT_LABEL[d.verdict]}</strong>
      <p>${VERDICT_WHY[d.verdict]}</p>
    </div>
    <div class="facts">
      <div><span>Store</span><b>${esc(d.shop)}</b></div>
      <div><span>Checked</span><b>${d.checked} WIB, ${CHECK_DAY}</b></div>
      <div><span>Source</span><b>${esc(d.via)}</b></div>
      <div><span>Category</span><b>${esc(d.cat)}</b></div>
    </div>
    <a class="btn big" href="${shopLink(d.shop, d.name)}" target="_blank" rel="noopener">View this deal at ${esc(d.shop)} →</a>
    <p class="note">Prices change fast on Black Friday. This price was read from the store listing via the source above at the check time shown — re-check the store page before you buy.</p>
    ${compare}
  </article>`;
}
