// Bargain Beacon's front end: renders the deals, and wires up search, filters and
// sorting. All data comes from deals.js; nothing is fetched from the network.

import { CHECKED_ON, CATEGORIES, DEALS, STORES, VERDICT_LABEL, VERDICT_RANK } from "./deals.js";

const grid = document.getElementById("deal-grid");
const countLine = document.getElementById("result-count");
const statsLine = document.getElementById("stats-line");
const searchBox = document.getElementById("search");
const categoryRow = document.getElementById("category-chips");
const storeSelect = document.getElementById("store-filter");
const discountSelect = document.getElementById("discount-filter");
const sortSelect = document.getElementById("sort-order");
const emptyNote = document.getElementById("empty-note");

const money = (n) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: n % 1 === 0 ? 0 : 2 });

const discountOf = (deal) => Math.round((1 - deal.sale / deal.usual) * 100);

const savedOf = (deal) => deal.usual - deal.sale;

const state = { query: "", category: "All", store: "All", minDiscount: 0, sort: "best" };

function buildCategoryChips() {
  const all = document.createElement("button");
  all.type = "button";
  all.className = "chip chip-active";
  all.textContent = "All categories";
  all.dataset.category = "All";
  categoryRow.appendChild(all);
  for (const category of CATEGORIES) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = category;
    chip.dataset.category = category;
    categoryRow.appendChild(chip);
  }
  categoryRow.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    state.category = chip.dataset.category;
    for (const c of categoryRow.querySelectorAll(".chip")) {
      c.classList.toggle("chip-active", c === chip);
    }
    render();
  });
}

function buildStoreOptions() {
  for (const store of STORES) {
    const option = document.createElement("option");
    option.value = store;
    option.textContent = store;
    storeSelect.appendChild(option);
  }
}

function dealMatches(deal) {
  if (state.category !== "All" && deal.category !== state.category) return false;
  if (state.store !== "All" && deal.store !== state.store) return false;
  if (discountOf(deal) < state.minDiscount) return false;
  if (state.query !== "") {
    const hay = `${deal.name} ${deal.store} ${deal.category}`.toLowerCase();
    if (!hay.includes(state.query)) return false;
  }
  return true;
}

function sortDeals(list) {
  const by = {
    best: (a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountOf(b) - discountOf(a),
    discount: (a, b) => discountOf(b) - discountOf(a),
    priceLow: (a, b) => a.sale - b.sale,
    priceHigh: (a, b) => b.sale - a.sale,
    name: (a, b) => a.name.localeCompare(b.name),
  };
  return [...list].sort(by[state.sort] ?? by.best);
}

function dealCard(deal) {
  const card = document.createElement("article");
  card.className = "deal-card";
  card.dataset.store = deal.store;

  const tile = document.createElement("div");
  tile.className = "deal-tile";
  tile.textContent = deal.category
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  tile.setAttribute("aria-hidden", "true");

  const top = document.createElement("div");
  top.className = "deal-top";
  const cat = document.createElement("span");
  cat.className = "deal-category";
  cat.textContent = deal.category;
  const store = document.createElement("span");
  store.className = "deal-store";
  store.textContent = deal.store;
  top.append(cat, store);

  const name = document.createElement("h3");
  name.className = "deal-name";
  name.textContent = deal.name;

  const prices = document.createElement("p");
  prices.className = "deal-prices";
  const sale = document.createElement("span");
  sale.className = "deal-sale";
  sale.textContent = money(deal.sale);
  const usual = document.createElement("s");
  usual.className = "deal-usual";
  usual.textContent = money(deal.usual);
  const pct = document.createElement("span");
  pct.className = "deal-pct";
  pct.textContent = `-${discountOf(deal)}%`;
  prices.append(sale, usual, pct);

  const verdict = document.createElement("p");
  verdict.className = `deal-verdict verdict-${deal.verdict}`;
  verdict.textContent = `${VERDICT_LABEL[deal.verdict]} — ${deal.evidence}`;

  const actions = document.createElement("p");
  actions.className = "deal-actions";
  const link = document.createElement("a");
  link.className = "deal-link";
  link.href = deal.link;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = `View at ${deal.store} →`;
  const saved = document.createElement("span");
  saved.className = "deal-saved";
  saved.textContent = `Save ${money(savedOf(deal))}`;
  actions.append(link, saved);

  const checked = document.createElement("p");
  checked.className = "deal-checked";
  checked.textContent = `Checked ${CHECKED_ON} · via ${deal.source}`;

  card.append(tile, top, name, prices, verdict, actions, checked);
  return card;
}

function render() {
  const list = sortDeals(DEALS.filter(dealMatches));
  grid.replaceChildren(...list.map(dealCard));
  emptyNote.hidden = list.length !== 0;
  countLine.textContent =
    list.length === DEALS.length
      ? `Showing all ${DEALS.length} deals`
      : `Showing ${list.length} of ${DEALS.length} deals`;
}

function renderStats() {
  const totalSaved = DEALS.reduce((sum, deal) => sum + savedOf(deal), 0);
  const best = Math.max(...DEALS.map(discountOf));
  statsLine.textContent = `${DEALS.length} deals · ${STORES.length} stores · ${money(totalSaved)} total savings · biggest cut ${best}% · prices checked ${CHECKED_ON}`;
}

searchBox.addEventListener("input", () => {
  state.query = searchBox.value.trim().toLowerCase();
  render();
});
storeSelect.addEventListener("change", () => {
  state.store = storeSelect.value;
  render();
});
discountSelect.addEventListener("change", () => {
  state.minDiscount = Number(discountSelect.value);
  render();
});
sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  render();
});

buildCategoryChips();
buildStoreOptions();
renderStats();
render();
