const $ = (id) => document.getElementById(id);
const STORAGE_KEY = "studioTeaTemporaryPOS_v1";
const SCHEMA_VERSION = 2;
const SESSION_ACTOR = "Owner/Kasir";
const VARIANT_KEYS = ["M-ICE", "M-HOT", "L-ICE", "L-HOT"];
const VARIANT_META = {
  "M-ICE": { size: "M", temp: "ICE", label: "M — ICE" },
  "M-HOT": { size: "M", temp: "HOT", label: "M — HOT" },
  "L-ICE": { size: "L", temp: "ICE", label: "L — ICE" },
  "L-HOT": { size: "L", temp: "HOT", label: "L — HOT" },
};
function getCategories() {
  const base = (
    state && Array.isArray(state.categories) ? state.categories : []
  ).filter((c) => typeof c === "string" && c.trim());
  const set = new Set([
    "Tea",
    "Coffee",
    "Milk",
    "Mocktail",
    "Food",
    ...base.map((c) => c.trim()),
  ]);
  // keep Food last
  const arr = [...set];
  if (arr.includes("Food")) {
    arr.splice(arr.indexOf("Food"), 1);
    arr.push("Food");
  }
  return arr;
}
function getCategoryTabs() {
  return ["Semua", ...getCategories()];
}
const CATEGORIES = ["Semua", "Tea", "Coffee", "Milk", "Mocktail", "Food"]; // fallback static
const PAYMENTS = ["Cash", "QRIS"];
const SOURCE_LABELS = {
  new: "Baru",
  historical: "Terdahulu",
  import: "Import Excel",
};
const REFERENCE_CATALOG = [
  // Tea (8)
  {
    name: "Teh Original",
    category: "Tea",
    type: "beverage",
    prices: { "M-ICE": 5000, "M-HOT": 5000, "L-ICE": 8000 },
  },
  {
    name: "Lemon Tea",
    category: "Tea",
    type: "beverage",
    prices: { "M-ICE": 8000, "L-ICE": 10000 },
  },
  {
    name: "Leci tea",
    category: "Tea",
    type: "beverage",
    prices: { "M-ICE": 8000, "M-HOT": 8000, "L-ICE": 10000 },
  },
  {
    name: "Thai tea",
    category: "Tea",
    type: "beverage",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },
  {
    name: "Green tea",
    category: "Tea",
    type: "beverage",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },
  {
    name: "Tea hijau",
    category: "Tea",
    type: "beverage",
    prices: { "M-ICE": 5000, "M-HOT": 5000, "L-ICE": 8000 },
  },

  // Milk (9)
  {
    name: "Matcha milk",
    category: "Milk",
    type: "beverage",
    prices: { "M-ICE": 15000, "L-ICE": 18000 },
  },
  {
    name: "Milo milk",
    category: "Milk",
    type: "beverage",
    prices: { "M-ICE": 12000, "M-HOT": 12000, "L-ICE": 15000 },
  },
  {
    name: "Chocolate milk",
    category: "Milk",
    type: "beverage",
    prices: { "M-ICE": 12000, "M-HOT": 12000, "L-ICE": 15000 },
  },
  {
    name: "Manggo milk",
    category: "Milk",
    type: "beverage",
    prices: { "M-ICE": 12000, "M-HOT": 12000, "L-ICE": 15000 },
  },
  {
    name: "Strawberry milk",
    category: "Milk",
    type: "beverage",
    prices: { "M-ICE": 12000, "M-HOT": 12000, "L-ICE": 15000 },
  },
  {
    name: "Brown sugar",
    category: "Milk",
    type: "beverage",
    prices: { "M-ICE": 12000, "M-HOT": 12000, "L-ICE": 15000 },
  },
  {
    name: "Red velvet",
    category: "Milk",
    type: "beverage",
    prices: { "M-ICE": 12000, "M-HOT": 12000, "L-ICE": 15000 },
  },
  {
    name: "Taro milk",
    category: "Milk",
    type: "beverage",
    prices: { "M-ICE": 12000, "M-HOT": 12000, "L-ICE": 15000 },
  },
  {
    name: "Avocado milk",
    category: "Milk",
    type: "beverage",
    prices: { "M-ICE": 12000, "M-HOT": 12000, "L-ICE": 15000 },
  },

  // Coffee (10)
  {
    name: "Ice Americano",
    category: "Coffee",
    type: "beverage",
    prices: { "M-ICE": 15000, "M-HOT": 12000 },
  },
  {
    name: "Kopi Aren",
    category: "Coffee",
    type: "beverage",
    prices: { "M-ICE": 15000, "M-HOT": 12000 },
  },
  {
    name: "Kopi latte",
    category: "Coffee",
    type: "beverage",
    prices: { "M-ICE": 15000, "M-HOT": 12000 },
  },
  {
    name: "Avocado coffee",
    category: "Coffee",
    type: "beverage",
    prices: { "M-ICE": 15000, "M-HOT": 12000 },
  },
  {
    name: "Kopi signature",
    category: "Coffee",
    type: "beverage",
    prices: { "M-ICE": 15000 },
  },
  {
    name: "Matcha kopi latte",
    category: "Coffee",
    type: "beverage",
    prices: { "M-ICE": 15000, "M-HOT": 12000 },
  },
  {
    name: "Kopi Caramel",
    category: "Coffee",
    type: "beverage",
    prices: { "M-ICE": 18000 },
  },
  {
    name: "Americano peach",
    category: "Coffee",
    type: "beverage",
    prices: { "M-ICE": 18000 },
  },
  {
    name: "Kopi pandan",
    category: "Coffee",
    type: "beverage",
    prices: { "M-ICE": 15000, "M-HOT": 12000 },
  },
  {
    name: "Butterscotch kopi",
    category: "Coffee",
    type: "beverage",
    prices: { "M-ICE": 15000, "M-HOT": 12000 },
  },

  // Mocktail (5)
  {
    name: "Sunset lover",
    category: "Mocktail",
    type: "beverage",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },
  {
    name: "Golden hour",
    category: "Mocktail",
    type: "beverage",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },
  {
    name: "Fushion hulk",
    category: "Mocktail",
    type: "beverage",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },
  {
    name: "Blue ocean",
    category: "Mocktail",
    type: "beverage",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },
  {
    name: "Happy soda",
    category: "Mocktail",
    type: "beverage",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },

  // Tea (lanjutan sesuai urutan katalog)
  {
    name: "Mineral",
    category: "Tea",
    type: "beverage",
    prices: { "M-ICE": 5000 },
  },
  {
    name: "Milk tea",
    category: "Tea",
    type: "beverage",
    prices: { "M-ICE": 12000 },
  },

  // Food (2)
  {
    name: "Kentang Goreng",
    category: "Food",
    type: "food",
    price: 10000,
  },
  {
    name: "Air Mineral",
    category: "Food",
    type: "food",
    price: 5000,
  },
];

let activeCategory = "Semua";
let selectedPayment = "Cash";
let cart = [];
let toastTimer;
let previousItems = [];
let pendingPrevious = null;
let importPreview = null;
let importBusy = false;
let menuIdCounter = 0;
let editingTransactionId = null;
let editingItems = [];
let calendarMonth = dateKey(new Date()).slice(0, 7);
let calendarSelectedDate = null;
let calendarDetailSessionId = null;

function positiveNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : null;
}

function storedPrice(value) {
  if (value === "" || value == null) return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

function defaultVariants() {
  return {
    "M-ICE": { active: false, price: null },
    "M-HOT": { active: false, price: null },
    "L-ICE": { active: false, price: null },
    "L-HOT": { active: false, price: null },
  };
}

function cleanVariant(source) {
  return {
    active: !!(source && source.active),
    price: source ? storedPrice(source.price) : null,
  };
}

function normalizeName(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function normalizeMenu(menu) {
  if (!menu || typeof menu !== "object") return null;
  const category = menu.category || "Tea";
  const isFood = menu.type === "food" || category === "Food";
  const active = menu.active !== false;
  if (isFood) {
    return {
      ...menu,
      category: "Food",
      type: "food",
      price: positiveNumber(menu.price),
      active,
    };
  }
  const variants = defaultVariants();
  if (menu.variants && typeof menu.variants === "object") {
    VARIANT_KEYS.forEach((key) => {
      if (menu.variants[key]) variants[key] = cleanVariant(menu.variants[key]);
    });
  } else if (menu.prices && typeof menu.prices === "object") {
    const ice = menu.ice !== false;
    const hot = menu.hot !== false;
    const medium = positiveNumber(menu.prices.M);
    const large = positiveNumber(menu.prices.L);
    variants["M-ICE"] = { active: ice && medium != null, price: medium };
    variants["M-HOT"] = { active: hot && medium != null, price: medium };
    variants["L-ICE"] = { active: ice && large != null, price: large };
    variants["L-HOT"] = { active: hot && large != null, price: large };
  }
  return { ...menu, category, type: "beverage", variants, active };
}

function normalizeTransaction(tx) {
  if (!tx || typeof tx !== "object") return null;
  const out = { ...tx };
  out.id = String(out.id || "").trim();
  out.payment =
    out.payment === "QRIS"
      ? "QRIS"
      : out.payment === "Cash"
      ? "Cash"
      : out.payment || "";
  out.status =
    out.status === "DIBATALKAN" ? "DIBATALKAN" : out.status || "BERHASIL";
  out.source = out.source || "new";
  out.transactionDate = dateKey(out.transactionDate) || dateKey(out.createdAt);
  out.transactionTime =
    typeof out.transactionTime === "string" &&
    /^\d{2}:\d{2}$/.test(out.transactionTime)
      ? out.transactionTime
      : out.source === "historical" || out.source === "import"
      ? ""
      : timeText(out.createdAt);
  out.inputAt = out.inputAt || out.createdAt || new Date().toISOString();
  out.createdAt =
    out.createdAt ||
    localIsoFromDate(out.transactionDate, out.transactionTime || "00:00");
  out.items = Array.isArray(out.items) ? out.items.map((i) => ({ ...i })) : [];
  out.total = Number.isFinite(Number(out.total))
    ? Number(out.total)
    : out.items.reduce(
        (sum, i) =>
          sum +
          (Number(i.subtotal) || (Number(i.price) || 0) * (Number(i.qty) || 0)),
        0
      );
  if (out.sessionId === undefined) out.sessionId = null;
  if (out.sessionId === "") out.sessionId = null;
  out.editLog = Array.isArray(out.editLog) ? out.editLog : [];
  out.lastEditedAt = out.lastEditedAt || null;
  return out;
}

function normalizeSession(session) {
  if (!session || typeof session !== "object") return null;
  const out = { ...session };
  out.id = String(out.id || "").trim();
  if (!out.id) return null;
  out.status = out.status === "open" ? "open" : "closed";
  out.startedAt = out.startedAt || out.openedAt || null;
  out.closedAt = out.closedAt || null;
  out.actorOpen = out.actorOpen || SESSION_ACTOR;
  out.actorClose =
    out.actorClose || (out.status === "closed" ? SESSION_ACTOR : "");
  out.note = out.note || "";
  out.lastEditedAt = out.lastEditedAt || null;
  out.editLog = Array.isArray(out.editLog) ? out.editLog : [];
  return out;
}

function loadState() {
  let data;
  try {
    data = JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    data = null;
  }
  if (!data || typeof data !== "object") data = {};
  if (!Array.isArray(data.menus)) data.menus = [];
  if (!Array.isArray(data.transactions)) data.transactions = [];
  if (!Array.isArray(data.importBatches)) data.importBatches = [];
  if (!Array.isArray(data.sessions)) data.sessions = [];
  if (!Array.isArray(data.categories)) data.categories = [];

  let changed = false;
  const originalMenus = JSON.stringify(data.menus);
  data.menus = data.menus.map((menu) => normalizeMenu(menu)).filter(Boolean);
  if (JSON.stringify(data.menus) !== originalMenus) changed = true;

  const originalTx = JSON.stringify(data.transactions);
  data.transactions = data.transactions
    .map((tx) => normalizeTransaction(tx))
    .filter(Boolean);
  if (JSON.stringify(data.transactions) !== originalTx) changed = true;

  const originalSessions = JSON.stringify(data.sessions);
  data.sessions = data.sessions.map(normalizeSession).filter(Boolean);
  const openSessions = data.sessions
    .filter((s) => s.status === "open")
    .sort((a, b) => new Date(b.startedAt || 0) - new Date(a.startedAt || 0));
  if (openSessions.length > 1) {
    openSessions.slice(1).forEach((s) => {
      s.status = "closed";
      s.closedAt = s.closedAt || s.startedAt || new Date().toISOString();
      s.actorClose = s.actorClose || SESSION_ACTOR;
      s.autoClosedReason = "Normalisasi: lebih dari satu sesi aktif";
      s.editLog.push({
        at: new Date().toISOString(),
        actor: SESSION_ACTOR,
        action: "auto-close-duplicate-open",
      });
    });
    changed = true;
  }
  if (JSON.stringify(data.sessions) !== originalSessions) changed = true;

  const catSet = new Set(
    data.categories
      .filter((c) => typeof c === "string" && c.trim())
      .map((c) => c.trim())
  );
  data.menus.forEach((m) => {
    if (m && m.category) catSet.add(String(m.category).trim());
  });
  ["Tea", "Coffee", "Milk", "Mocktail", "Food"].forEach((c) => catSet.add(c));
  const mergedCats = [...catSet];
  if (JSON.stringify(mergedCats) !== JSON.stringify(data.categories)) {
    data.categories = mergedCats;
    changed = true;
  }

  if (!data.schemaVersion || data.schemaVersion < SCHEMA_VERSION) {
    data.schemaVersion = SCHEMA_VERSION;
    changed = true;
  }

  if (changed) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* Penyimpanan penuh/tidak tersedia: data tetap berjalan di memori. */
    }
  }
  return data;
}

let state = loadState();

function persistState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function saveState() {
  if (!persistState()) {
    alert(
      "Data gagal disimpan ke perangkat. Penyimpanan browser mungkin penuh. Unduh Backup JSON lalu periksa ruang penyimpanan."
    );
    return false;
  }
  renderAll();
  return true;
}

function money(n) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(n) || 0);
}

function dateKey(value) {
  if (!value) return "";
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value))
    return value;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(d.getDate()).padStart(2, "0")}`;
}

function dateText(value) {
  const key = dateKey(value);
  if (!key) return "—";
  const [y, m, d] = key.split("-").map(Number);
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(y, m - 1, d));
}

function timeText(value) {
  if (typeof value === "string" && /^\d{2}:\d{2}$/.test(value)) return value;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

function dateInput(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return dateKey(d);
}

function localIsoFromDate(dateStr, timeStr) {
  const meta = parseDateKey(dateStr);
  if (!meta) return new Date().toISOString();
  const [hh, mm] = /^\d{2}:\d{2}$/.test(timeStr || "")
    ? timeStr.split(":").map(Number)
    : [0, 0];
  return new Date(
    meta.year,
    meta.month - 1,
    meta.day,
    hh || 0,
    mm || 0,
    0,
    0
  ).toISOString();
}

function parseDateKey(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return null;
  const [year, month, day] = value.split("-").map(Number);
  const d = new Date(year, month - 1, day);
  if (
    d.getFullYear() !== year ||
    d.getMonth() !== month - 1 ||
    d.getDate() !== day
  )
    return null;
  return { year, month, day };
}

function transactionDate(t) {
  return dateKey(t.transactionDate) || dateKey(t.createdAt);
}

function transactionTime(t) {
  if (
    typeof t.transactionTime === "string" &&
    /^\d{2}:\d{2}$/.test(t.transactionTime)
  )
    return t.transactionTime;
  if (t.source === "historical" || t.source === "import") return "";
  return timeText(t.createdAt);
}

function transactionInputAt(t) {
  return t.inputAt || t.createdAt;
}

function transactionSource(t) {
  return t.source || "new";
}

function sourceLabel(source) {
  return SOURCE_LABELS[source] || "Baru";
}

function sourceBadge(source) {
  const key = source || "new";
  return `<span class="source-badge ${escapeHtml(key)}">${escapeHtml(
    sourceLabel(key)
  )}</span>`;
}

function transactionTimestamp(t) {
  const key = transactionDate(t);
  if (!key) return 0;
  const time = transactionTime(t) || "00:00";
  return new Date(`${key}T${time}:00`).getTime() || 0;
}

function activeTransactions() {
  return state.transactions.filter((t) => t.status !== "DIBATALKAN");
}

function getActiveSession() {
  return (state.sessions || []).find((s) => s.status === "open") || null;
}

function sessionById(id) {
  return (state.sessions || []).find((s) => s.id === id) || null;
}

/**
 * Tanggal operasional transaksi = tanggal lokal saat sesi (startedAt) dibuka.
 * - Tanpa sessionId: tidak punya tanggal operasional (kembalikan "").
 * - sessionId ada tapi sesi tidak ditemukan: data bermasalah, jangan mengarang tanggal.
 * Tidak pernah memakai tanggal transaksi sebagai tanggal operasional.
 */
function getTransactionOperationalDateKey(t) {
  if (!t) return "";
  if (t.sessionId) {
    const sess = sessionById(t.sessionId);
    if (!sess) return "";
    return sessionStartDay(sess) || "";
  }
  return "";
}

function isOrphanTransaction(t) {
  return !!(t && t.sessionId && !sessionById(t.sessionId));
}

function isNoSessionTransaction(t) {
  return !!(t && !t.sessionId);
}

function formatDuration(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(
    s
  ).padStart(2, "0")}`;
}

function sessionTransactions(sessionId) {
  return activeTransactions().filter((t) => t.sessionId === sessionId);
}

function sessionSummary(session) {
  const tx = sessionTransactions(session.id);
  const cash = tx
    .filter((t) => t.payment === "Cash")
    .reduce((sum, t) => sum + (Number(t.total) || 0), 0);
  const qris = tx
    .filter((t) => t.payment === "QRIS")
    .reduce((sum, t) => sum + (Number(t.total) || 0), 0);
  return { count: tx.length, total: cash + qris, cash, qris };
}

function uniqueSessionId(startDate = new Date()) {
  const base = `SES-${dateKey(startDate).replaceAll("-", "")}`;
  let max = 0;
  (state.sessions || []).forEach((s) => {
    const id = String(s.id || "");
    if (id.startsWith(`${base}-`)) {
      const n = Number(id.slice(base.length + 1));
      if (Number.isFinite(n)) max = Math.max(max, n);
    }
  });
  let seq = max + 1;
  let id = `${base}-${String(seq).padStart(4, "0")}`;
  while ((state.sessions || []).some((s) => s.id === id)) {
    seq += 1;
    id = `${base}-${String(seq).padStart(4, "0")}`;
  }
  return id;
}

function ensureSessionShape() {
  if (!Array.isArray(state.sessions)) state.sessions = [];
  if (!Array.isArray(state.categories)) state.categories = getCategories();
}

function isMenuActive(menu) {
  return menu.active !== false;
}

function toast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
}

function escapeHtml(s) {
  return String(s == null ? "" : s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[
        c
      ])
  );
}

function activeVariants(menu) {
  if (!menu || menu.type === "food" || !menu.variants) return [];
  return VARIANT_KEYS.map((key) => {
    const config = menu.variants[key] || {};
    const price = positiveNumber(config.price);
    return { key, ...VARIANT_META[key], active: !!config.active, price };
  }).filter((variant) => variant.active && variant.price != null);
}

function formatDateTime(value) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

/* ---------- Reusable Bootstrap-style data table ---------- */

const dataTableState = Object.create(null);
const dataTableCollator = new Intl.Collator("id", {
  numeric: true,
  sensitivity: "base",
});

function dataTableText(value) {
  if (value == null) return "";
  return String(value).replace(/\s+/g, " ").trim();
}

function renderDataTable(container, key, config) {
  if (!container) return;
  const options = config || {};
  const columns = Array.isArray(options.columns) ? options.columns : [];
  const rows = Array.isArray(options.rows) ? options.rows : [];
  const pageSizes = options.pageSizes || [10, 25, 50, 100];
  if (!dataTableState[key]) {
    dataTableState[key] = {
      search: "",
      page: 1,
      pageSize: options.pageSize || pageSizes[0],
      sortKey: null,
      sortDir: "asc",
    };
  }
  const st = dataTableState[key];
  if (!pageSizes.includes(st.pageSize)) {
    st.pageSize = pageSizes.includes(options.pageSize)
      ? options.pageSize
      : pageSizes[0];
  }

  const columnValue = (col, row) => {
    if (typeof col.value === "function") return col.value(row);
    if (col.value != null) return row[col.value];
    return "";
  };

  const resolveSortValue = (col, row) =>
    typeof col.sortValue === "function"
      ? col.sortValue(row)
      : columnValue(col, row);

  const searchTextOf = (row) => {
    if (typeof options.searchText === "function")
      return options.searchText(row);
    return columns.map((c) => dataTableText(columnValue(c, row))).join(" ");
  };

  const filterRows = () => {
    const q = st.search.trim().toLowerCase();
    return q
      ? rows.filter((row) => searchTextOf(row).toLowerCase().includes(q))
      : rows.slice();
  };

  const sortRows = (list) => {
    if (!st.sortKey) return list;
    const col = columns.find((c) => c.key === st.sortKey);
    if (!col || col.sortable === false) return list;
    return list.sort((a, b) => {
      const av = resolveSortValue(col, a);
      const bv = resolveSortValue(col, b);
      const an = typeof av === "number" ? av : Number(av);
      const bn = typeof bv === "number" ? bv : Number(bv);
      const numeric =
        av !== "" &&
        bv !== "" &&
        Number.isFinite(an) &&
        Number.isFinite(bn);
      const cmp = numeric
        ? an - bn
        : dataTableCollator.compare(
            dataTableText(av),
            dataTableText(bv)
          );
      return st.sortDir === "desc" ? -cmp : cmp;
    });
  };

  const headerHtml = columns
    .map((col) => {
      const classes = [
        col.align === "right" ? "align-right" : "",
        col.align === "center" ? "align-center" : "",
      ]
        .filter(Boolean)
        .join(" ");
      const label = escapeHtml(col.label || col.key || "");
      const content =
        col.sortable === false
          ? label
          : `<button type="button" class="bt-sort" data-bt-sort="${escapeHtml(
              col.key
            )}">${label} <span class="bt-sort-arrow">↕</span></button>`;
      return `<th${classes ? ` class="${classes}"` : ""}>${content}</th>`;
    })
    .join("");

  const lengthOptions = pageSizes
    .map(
      (size) =>
        `<option value="${size}" ${
          size === st.pageSize ? "selected" : ""
        }>${size}</option>`
    )
    .join("");

  container.innerHTML = `<div class="bt-table">
    <div class="bt-toolbar">
      <label class="bt-length">Tampilkan
        <select data-bt-length>${lengthOptions}</select>
        baris
      </label>
      <span class="bt-total-label">0 baris</span>
      <label class="bt-search">Cari
        <input type="search" data-bt-search placeholder="${escapeHtml(
          options.searchPlaceholder || "Cari data..."
        )}" value="${escapeHtml(st.search)}" autocomplete="off">
      </label>
    </div>
    <div class="bt-scroll">
      <table>
        <thead><tr>${headerHtml}</tr></thead>
        <tbody class="bt-tbody"></tbody>
      </table>
    </div>
    <div class="bt-footer">
      <div class="bt-info">Tidak ada baris</div>
      <div class="bt-pager"></div>
    </div>
  </div>`;

  const tbody = container.querySelector(".bt-tbody");
  const info = container.querySelector(".bt-info");
  const pager = container.querySelector(".bt-pager");
  const totalLabel = container.querySelector(".bt-total-label");
  const lengthSelect = container.querySelector("[data-bt-length]");
  const searchInput = container.querySelector("[data-bt-search]");

  const paint = () => {
    const filtered = sortRows(filterRows());
    const total = filtered.length;
    const pages = Math.max(1, Math.ceil(total / st.pageSize));
    if (st.page > pages) st.page = pages;
    if (st.page < 1) st.page = 1;
    const start = (st.page - 1) * st.pageSize;
    const pageRows = filtered.slice(start, start + st.pageSize);

    tbody.innerHTML = pageRows.length
      ? pageRows
          .map((row) => {
            const rowClass =
              typeof options.rowClass === "function"
                ? options.rowClass(row)
                : "";
            const rowAttrs =
              typeof options.rowAttrs === "function"
                ? options.rowAttrs(row)
                : "";
            const cells = columns
              .map((col) => {
                const cellClass = [
                  col.align === "right" ? "align-right" : "",
                  col.align === "center" ? "align-center" : "",
                  col.className || "",
                ]
                  .filter(Boolean)
                  .join(" ");
                const content =
                  typeof col.render === "function"
                    ? col.render(row)
                    : escapeHtml(columnValue(col, row));
                return `<td${cellClass ? ` class="${cellClass}"` : ""}>${
                  content == null ? "" : content
                }</td>`;
              })
              .join("");
            return `<tr${rowClass ? ` class="${rowClass}"` : ""}${
              rowAttrs ? ` ${rowAttrs}` : ""
            }>${cells}</tr>`;
          })
          .join("")
      : `<tr><td colspan="${
          Math.max(1, columns.length)
        }" class="bt-empty">${escapeHtml(
          options.empty || "Tidak ada data."
        )}</td></tr>`;

    if (info) {
      info.textContent = total
        ? `Menampilkan ${start + 1}–${Math.min(
            start + st.pageSize,
            total
          )} dari ${total} baris`
        : "Tidak ada baris yang cocok";
    }
    if (totalLabel) totalLabel.textContent = `${total} baris`;

    container.querySelectorAll("[data-bt-sort]").forEach((btn) => {
      const active = btn.dataset.btSort === st.sortKey;
      btn.classList.toggle("sorted", active);
      const arrow = btn.querySelector(".bt-sort-arrow");
      if (arrow) arrow.textContent = active ? (st.sortDir === "asc" ? "▲" : "▼") : "↕";
    });

    if (pager) {
      const windowStart = Math.max(
        1,
        Math.min(st.page - 2, pages - 4)
      );
      const windowEnd = Math.min(pages, windowStart + 4);
      const buttons = [
        `<button type="button" class="bt-page-btn" data-bt-page="${
          st.page - 1
        }" ${st.page <= 1 ? "disabled" : ""} aria-label="Halaman sebelumnya">‹</button>`,
      ];
      for (let p = windowStart; p <= windowEnd; p += 1) {
        buttons.push(
          `<button type="button" class="bt-page-btn ${
            p === st.page ? "active" : ""
          }" data-bt-page="${p}">${p}</button>`
        );
      }
      buttons.push(
        `<button type="button" class="bt-page-btn" data-bt-page="${
          st.page + 1
        }" ${st.page >= pages ? "disabled" : ""} aria-label="Halaman berikutnya">›</button>`
      );
      pager.innerHTML = buttons.join("");
      pager.querySelectorAll("[data-bt-page]").forEach((btn) => {
        btn.onclick = () => {
          const target = Number(btn.dataset.btPage);
          if (target >= 1 && target <= pages) {
            st.page = target;
            paint();
          }
        };
      });
    }

    if (typeof options.onPaint === "function") options.onPaint(tbody, filtered);
  };

  container.querySelectorAll("[data-bt-sort]").forEach((btn) => {
    btn.onclick = () => {
      const keyName = btn.dataset.btSort;
      if (st.sortKey === keyName) {
        st.sortDir = st.sortDir === "asc" ? "desc" : "asc";
      } else {
        st.sortKey = keyName;
        st.sortDir = "asc";
      }
      st.page = 1;
      paint();
    };
  });

  if (lengthSelect) {
    lengthSelect.onchange = () => {
      const size = Number(lengthSelect.value);
      if (pageSizes.includes(size)) {
        st.pageSize = size;
        st.page = 1;
        paint();
      }
    };
  }

  if (searchInput) {
    searchInput.oninput = () => {
      st.search = searchInput.value;
      st.page = 1;
      paint();
    };
  }

  paint();
}


const pageInfo = {
  dashboard: ["RINGKASAN", "Dashboard"],
  menus: ["KATALOG PRODUK", "Manajemen Menu"],
  pos: ["PENJUALAN", "Transaksi"],
  previous: ["PENCATATAN MUNDUR", "Input Transaksi Terdahulu"],
  import: ["MASUK DATA", "Import Transaksi Excel"],
  history: ["AKTIVITAS KASIR", "Riwayat Transaksi"],
  sales: ["DATASET PENELITIAN", "Laporan Penjualan"],
};

function go(page) {
  document
    .querySelectorAll(".page")
    .forEach((p) => p.classList.toggle("active", p.id === `page-${page}`));
  document
    .querySelectorAll(".nav-link")
    .forEach((b) => b.classList.toggle("active", b.dataset.page === page));
  $("page-eyebrow").textContent = pageInfo[page][0];
  $("page-title").textContent = pageInfo[page][1];
  if (page === "pos") renderPOS();
  if (page === "menus") renderMenus();
  if (page === "previous") renderPreviousPage();
  if (page === "import") renderImportBatches();
  if (page === "history") renderHistory();
  if (page === "sales") renderSales();
  window.scrollTo(0, 0);
}

document
  .querySelectorAll(".nav-link")
  .forEach((b) => b.addEventListener("click", () => go(b.dataset.page)));
document
  .querySelectorAll("[data-go]")
  .forEach((b) => b.addEventListener("click", () => go(b.dataset.go)));
$("quick-sale").onclick = () => go("pos");
$("today-label").textContent = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
}).format(new Date());
$("cart-date").textContent = dateText(new Date());
const startSessionBtn = $("start-session-btn");
if (startSessionBtn) startSessionBtn.onclick = startOperationalSession;
const closeSessionBtn = $("close-session-btn");
if (closeSessionBtn) closeSessionBtn.onclick = closeOperationalSession;

function renderAll() {
  renderSessionPanel();
  renderDashboard();
  if ($("page-pos").classList.contains("active")) renderPOS();
  if ($("page-menus").classList.contains("active")) renderMenus();
  if ($("page-previous").classList.contains("active")) renderPreviousItems();
  if ($("page-import").classList.contains("active")) renderImportBatches();
  if ($("page-history").classList.contains("active")) renderHistory();
  if ($("page-sales").classList.contains("active")) renderSales();
}

/* ---------- Sesi Operasional ---------- */
let sessionTimer = null;

function renderSessionPanel() {
  const active = getActiveSession();
  const pill = $("session-status-pill");
  const text = $("session-status-text");
  const meta = $("session-meta");
  const duration = $("session-duration");
  const summaryLine = $("session-summary-line");
  const startBtn = $("start-session-btn");
  const closeBtn = $("close-session-btn");
  if (!pill || !text) return;

  if (active) {
    pill.textContent = "Sedang Beroperasi";
    pill.className = "pill status-open";
    text.textContent = "Sedang Beroperasi";
    meta.innerHTML = `Sesi <strong>${escapeHtml(
      active.id
    )}</strong> · Mulai: <strong>${formatDateTime(
      active.startedAt
    )}</strong> · Pelaksana: <strong>${escapeHtml(
      active.actorOpen || SESSION_ACTOR
    )}</strong>`;
    const sum = sessionSummary(active);
    summaryLine.textContent = `Transaksi sesi ini: ${
      sum.count
    } · Omzet: ${money(sum.total)} (Cash ${money(sum.cash)} / QRIS ${money(
      sum.qris
    )})`;
    duration.textContent = `Durasi berjalan: ${formatDuration(
      Date.now() - new Date(active.startedAt).getTime()
    )}`;
    startBtn.hidden = true;
    closeBtn.hidden = false;
  } else {
    pill.textContent = "Belum Beroperasi";
    pill.className = "pill status-closed";
    text.textContent = "Belum Beroperasi";
    const lastClosed = [...(state.sessions || [])]
      .filter((s) => s.status === "closed" && s.closedAt)
      .sort((a, b) => new Date(b.closedAt) - new Date(a.closedAt))[0];
    meta.textContent = lastClosed
      ? `Sesi terakhir: ${lastClosed.id} (ditutup ${formatDateTime(
          lastClosed.closedAt
        )})`
      : "Belum ada sesi aktif. Klik tombol untuk memulai operasional.";
    duration.textContent = "";
    summaryLine.textContent = "";
    startBtn.hidden = false;
    closeBtn.hidden = true;
  }

  if (sessionTimer) clearInterval(sessionTimer);
  if (getActiveSession()) {
    sessionTimer = setInterval(() => {
      const a = getActiveSession();
      if (!a) {
        clearInterval(sessionTimer);
        sessionTimer = null;
        return;
      }
      const d = $("session-duration");
      const sline = $("session-summary-line");
      if (d)
        d.textContent = `Durasi berjalan: ${formatDuration(
          Date.now() - new Date(a.startedAt).getTime()
        )}`;
      if (sline) {
        const sum = sessionSummary(a);
        sline.textContent = `Transaksi sesi ini: ${sum.count} · Omzet: ${money(
          sum.total
        )} (Cash ${money(sum.cash)} / QRIS ${money(sum.qris)})`;
      }
    }, 1000);
  }
}

function startOperationalSession() {
  ensureSessionShape();
  if (getActiveSession()) {
    alert("Masih ada sesi aktif. Tutup sesi sebelumnya terlebih dahulu.");
    return;
  }
  const now = new Date();
  const session = {
    id: uniqueSessionId(now),
    status: "open",
    startedAt: now.toISOString(),
    closedAt: null,
    actorOpen: SESSION_ACTOR,
    actorClose: "",
    note: "",
    editLog: [],
  };
  state.sessions.push(session);
  if (!saveState()) return;
  toast(`Sesi operasional ${session.id} dimulai`);
}

function closeOperationalSession() {
  const active = getActiveSession();
  if (!active) {
    alert("Tidak ada sesi aktif.");
    return;
  }
  const sum = sessionSummary(active);
  const ok = confirm(`Tutup sesi ${active.id}?

Mulai: ${formatDateTime(active.startedAt)}
Durasi: ${formatDuration(Date.now() - new Date(active.startedAt).getTime())}
Transaksi: ${sum.count}
Omzet: ${money(sum.total)}
Cash: ${money(sum.cash)}
QRIS: ${money(sum.qris)}`);
  if (!ok) return;
  active.status = "closed";
  active.closedAt = new Date().toISOString();
  active.actorClose = SESSION_ACTOR;
  active.closeSummary = { ...sum, closedAt: active.closedAt };
  saveState();
  toast(`Sesi ${active.id} ditutup`);
}

/* ---------- Dashboard ---------- */

function renderDashboard() {
  const today = dateKey(new Date());
  // Dashboard memakai tanggal operasional (tanggal sesi dibuka), bukan tanggal transaksi.
  const tx = activeTransactions().filter((t) => getTransactionOperationalDateKey(t) === today);
  $("stat-revenue").textContent = money(
    tx.reduce((s, t) => s + (Number(t.total) || 0), 0)
  );
  $("stat-orders").textContent = tx.length;
  $("stat-items").textContent = tx.reduce(
    (s, t) => s + (t.items || []).reduce((a, i) => a + (Number(i.qty) || 0), 0),
    0
  );
  $("stat-menus").textContent = state.menus.filter(isMenuActive).length;

  const recent = [...state.transactions]
    .sort((a, b) => transactionTimestamp(b) - transactionTimestamp(a))
    .slice(0, 6);
  $("dashboard-recent").innerHTML = recent.length
    ? `<table><thead><tr><th>ID TRANSAKSI</th><th>TANGGAL</th><th>TOTAL</th><th>SUMBER</th></tr></thead><tbody>${recent
        .map(
          (t) =>
            `<tr><td><strong>${escapeHtml(t.id)}</strong></td><td>${dateText(
              transactionDate(t)
            )}${
              transactionTime(t) ? ` · ${escapeHtml(transactionTime(t))}` : ""
            }</td><td>${money(t.total)}</td><td>${sourceBadge(
              transactionSource(t)
            )}</td></tr>`
        )
        .join("")}</tbody></table>`
    : '<div class="empty-table">Belum ada transaksi yang dicatat.</div>';

  const cash = tx
    .filter((t) => t.payment === "Cash")
    .reduce((s, t) => s + (Number(t.total) || 0), 0);
  const qris = tx
    .filter((t) => t.payment === "QRIS")
    .reduce((s, t) => s + (Number(t.total) || 0), 0);
  $(
    "payment-summary"
  ).innerHTML = `<div class="payment-line"><span>Cash</span><strong>${money(
    cash
  )}</strong></div><div class="payment-line"><span>QRIS</span><strong>${money(
    qris
  )}</strong></div><div class="payment-line"><span>Total omzet</span><strong>${money(
    cash + qris
  )}</strong></div>`;
}

/* ---------- POS ---------- */

function menuCardPrice(menu) {
  if (menu.type === "food")
    return menu.price ? `Makanan · ${money(menu.price)}` : "Harga belum diatur";
  const variants = activeVariants(menu);
  return variants.length
    ? variants
        .map((v) => `${escapeHtml(v.label)} · ${money(v.price)}`)
        .join("<br>")
    : "Tidak ada varian aktif";
}

function renderPOS() {
  ensureSessionShape();
  const activeSession = getActiveSession();
  const sessionBanner = $("session-pos-banner");
  if (sessionBanner) {
    sessionBanner.className = `hint-box ${activeSession ? "success" : "warn"}`;
    sessionBanner.innerHTML = activeSession
      ? `<strong>Sesi aktif:</strong> ${escapeHtml(
          activeSession.id
        )} · Mulai ${formatDateTime(
          activeSession.startedAt
        )} · Pelaksana ${escapeHtml(activeSession.actorOpen || SESSION_ACTOR)}`
      : `<strong>Belum ada sesi operasional aktif.</strong> Mulai sesi operasional terlebih dahulu sebelum membuat transaksi baru. Transaksi historis tetap bisa diinput lewat menu Input Terdahulu.`;
  }
  const q = $("menu-search").value.toLowerCase();
  const activeMenus = state.menus.filter(isMenuActive);
  const cats = getCategoryTabs();
  if (!cats.includes(activeCategory)) activeCategory = "Semua";
  const menus = activeMenus.filter(
    (m) =>
      (activeCategory === "Semua" || m.category === activeCategory) &&
      m.name.toLowerCase().includes(q)
  );
  $("menu-count").textContent = `${activeMenus.length} menu aktif`;
  $("category-tabs").innerHTML = cats
    .map(
      (c) =>
        `<button class="category-tab ${
          activeCategory === c ? "active" : ""
        }" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
    )
    .join("");
  document.querySelectorAll("[data-cat]").forEach((b) => {
    b.onclick = () => {
      activeCategory = b.dataset.cat;
      renderPOS();
    };
  });
  $("pos-menu-grid").innerHTML = menus.length
    ? menus
        .map(
          (m) =>
            `<button class="menu-card" data-pick="${
              m.id
            }"><span class="category">${escapeHtml(m.category)}${
              m.type === "food" ? " · MAKANAN" : ""
            }</span><strong>${escapeHtml(
              m.name
            )}</strong><small>${menuCardPrice(m)}</small></button>`
        )
        .join("")
    : '<div class="empty-table">Tidak ada menu aktif yang cocok. Aktifkan menu melalui Manajemen Menu.</div>';
  document.querySelectorAll("[data-pick]").forEach((b) => {
    b.onclick = () => {
      const menu = state.menus.find((m) => m.id === b.dataset.pick);
      if (!menu) return;
      if (menu.type === "food") addFoodToCart(menu);
      else openVariant(menu.id);
    };
  });
  renderCart();
}

$("menu-search").addEventListener("input", renderPOS);

function addToCart(item) {
  const found = cart.find((i) => i.key === item.key);
  if (found) found.qty += 1;
  else cart.push({ ...item, qty: 1 });
  renderCart();
}

function addFoodToCart(menu) {
  const price = positiveNumber(menu.price);
  if (!price) {
    toast("Harga menu Food belum diatur.");
    return;
  }
  addToCart({
    key: `${menu.id}|FOOD`,
    menuId: menu.id,
    name: menu.name,
    category: menu.category,
    type: "food",
    size: "",
    temp: "",
    price,
  });
  toast("Menu ditambahkan ke pesanan");
}

function openVariant(id) {
  const menu = state.menus.find((x) => x.id === id);
  if (!menu) return;
  const variants = activeVariants(menu);
  if (!variants.length) {
    toast("Menu ini belum memiliki varian aktif.");
    return;
  }
  $("variant-menu-id").value = id;
  $("variant-title").textContent = menu.name;
  $("variant-options").innerHTML = variants
    .map(
      (v, index) =>
        `<label class="variant-option"><input type="radio" name="variant-choice" value="${
          v.key
        }" ${index === 0 ? "checked" : ""}><span><strong>${
          v.label
        }</strong><small>${money(v.price)}</small></span></label>`
    )
    .join("");
  document.querySelectorAll('input[name="variant-choice"]').forEach((radio) => {
    radio.onchange = updateVariantPrice;
  });
  updateVariantPrice();
  $("variant-dialog").showModal();
}

function selectedVariantKey() {
  const selected = document.querySelector(
    'input[name="variant-choice"]:checked'
  );
  return selected ? selected.value : null;
}

function updateVariantPrice() {
  const menu = state.menus.find((x) => x.id === $("variant-menu-id").value);
  const key = selectedVariantKey();
  if (!menu || !key) {
    $("variant-price").textContent = money(0);
    return;
  }
  const config = menu.variants ? menu.variants[key] : null;
  $("variant-price").textContent = money(config ? config.price : 0);
}

$("variant-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const menu = state.menus.find((x) => x.id === $("variant-menu-id").value);
  const key = selectedVariantKey();
  if (!menu || !key || !VARIANT_META[key]) return;
  const price = positiveNumber(menu.variants[key] && menu.variants[key].price);
  if (!price) {
    toast("Harga varian belum diatur.");
    return;
  }
  addToCart({
    key: `${menu.id}|${key}`,
    menuId: menu.id,
    name: menu.name,
    category: menu.category,
    type: "beverage",
    size: VARIANT_META[key].size,
    temp: VARIANT_META[key].temp,
    price,
  });
  $("variant-dialog").close();
  toast("Menu ditambahkan ke pesanan");
});

function renderCart() {
  const el = $("cart-items");
  el.innerHTML = cart.length
    ? cart
        .map((i, n) => {
          const meta =
            i.type === "food"
              ? "Makanan"
              : `${escapeHtml(i.size)} · ${escapeHtml(i.temp)}`;
          return `<div class="cart-row"><div class="cart-row-top"><div><strong>${escapeHtml(
            i.name
          )}</strong><small>${meta} · ${money(
            i.price
          )}</small></div><strong>${money(
            i.price * i.qty
          )}</strong></div><div class="cart-row-bottom"><div class="qty-control"><button data-qty="${n}" data-delta="-1">−</button><span>${
            i.qty
          }</span><button data-qty="${n}" data-delta="1">＋</button></div><button class="remove-item" data-remove="${n}">Hapus</button></div></div>`;
        })
        .join("")
    : '<div class="empty-state">Keranjang masih kosong.<br><small>Pilih menu untuk memulai pesanan.</small></div>';
  document.querySelectorAll("[data-qty]").forEach((b) => {
    b.onclick = () => {
      const i = cart[Number(b.dataset.qty)];
      i.qty += Number(b.dataset.delta);
      if (i.qty <= 0) cart.splice(Number(b.dataset.qty), 1);
      renderCart();
    };
  });
  document.querySelectorAll("[data-remove]").forEach((b) => {
    b.onclick = () => {
      cart.splice(Number(b.dataset.remove), 1);
      renderCart();
    };
  });
  $("cart-total").textContent = money(
    cart.reduce((s, i) => s + i.price * i.qty, 0)
  );
  $("save-transaction").disabled = !cart.length;
}

document.querySelectorAll("[data-payment]").forEach((b) => {
  b.onclick = () => {
    selectedPayment = b.dataset.payment;
    document
      .querySelectorAll("[data-payment]")
      .forEach((x) => x.classList.toggle("selected", x === b));
  };
});

$("clear-cart").onclick = () => {
  if (cart.length && !confirm("Kosongkan seluruh item pesanan?")) return;
  cart = [];
  renderCart();
};

$("save-transaction").onclick = () => {
  if (!cart.length) return;
  const activeSession = getActiveSession();
  if (!activeSession) {
    alert(
      'Sesi operasional belum aktif. Klik "MULAI OPERASIONAL" terlebih dahulu sebelum menyimpan transaksi baru.'
    );
    go("dashboard");
    return;
  }
  const now = new Date();
  const id = uniqueTransactionId(dateKey(now));
  const items = cart.map(({ key, ...item }) => ({
    ...item,
    subtotal: item.price * item.qty,
  }));
  state.transactions.push({
    id,
    createdAt: now.toISOString(),
    inputAt: now.toISOString(),
    transactionDate: dateKey(now),
    transactionTime: `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")}`,
    source: "new",
    note: "",
    payment: selectedPayment,
    status: "BERHASIL",
    sessionId: activeSession.id,
    items,
    total: items.reduce((s, i) => s + i.price * i.qty, 0),
  });
  cart = [];
  saveState();
  toast(`Transaksi ${id} berhasil disimpan`);
};

/* ---------- ID generator ---------- */

function uniqueMenuId() {
  let id;
  do {
    menuIdCounter += 1;
    id = `MNU-${Date.now()}-${menuIdCounter}`;
  } while (state.menus.some((m) => m.id === id));
  return id;
}

function uniqueTransactionId(dateStr) {
  const base = `TRX-${String(dateStr || dateKey(new Date())).replaceAll(
    "-",
    ""
  )}`;
  let max = 0;
  state.transactions.forEach((t) => {
    const id = String(t.id || "");
    if (id.startsWith(`${base}-`)) {
      const suffix = Number(id.slice(base.length + 1));
      if (Number.isFinite(suffix)) max = Math.max(max, suffix);
    }
  });
  let seq = max + 1;
  let id = `${base}-${String(seq).padStart(4, "0")}`;
  while (state.transactions.some((t) => t.id === id)) {
    seq += 1;
    id = `${base}-${String(seq).padStart(4, "0")}`;
  }
  return id;
}

/* ---------- Manajemen menu ---------- */

function menuInputId(prefix, key) {
  return `${prefix}-${key.toLowerCase()}`;
}

function refreshCategoryUI() {
  const cats = getCategories();
  const menuCat = $("menu-category");
  if (menuCat) {
    const current = menuCat.value;
    menuCat.innerHTML = cats
      .map(
        (c) =>
          `<option value="${escapeHtml(c)}">${escapeHtml(c)}${
            c === "Food" ? " (Makanan)" : ""
          }</option>`
      )
      .join("");
    if (cats.includes(current)) menuCat.value = current;
  }
  const filter = $("menu-filter-category");
  if (filter) {
    const current = filter.value || "Semua";
    filter.innerHTML = ["Semua", ...cats]
      .map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
      .join("");
    if ([...filter.options].some((o) => o.value === current))
      filter.value = current;
  }
}

function updateMenuFormMode() {
  const isFood = $("menu-category").value === "Food";
  $("beverage-fields").hidden = isFood;
  $("food-fields").hidden = !isFood;
}

$("menu-category").addEventListener("change", updateMenuFormMode);

$("add-menu").onclick = () => openMenuForm();

function openMenuForm(menu = null) {
  const normalized = menu ? normalizeMenu(menu) : null;
  refreshCategoryUI();
  $("menu-form").reset();
  $("menu-id").value = menu ? menu.id : "";
  $("menu-dialog-title").textContent = menu ? "Edit Menu" : "Tambah Menu";
  $("menu-name").value = menu ? menu.name : "";
  $("menu-category").value = menu
    ? getCategories().includes(menu.category)
      ? menu.category
      : menu.category
    : "Tea";
  // if category from old data not in list, add temporarily
  if (
    menu &&
    menu.category &&
    ![...$("menu-category").options].some((o) => o.value === menu.category)
  ) {
    const opt = document.createElement("option");
    opt.value = menu.category;
    opt.textContent = menu.category;
    $("menu-category").prepend(opt);
  }
  $("menu-category").value = menu ? menu.category : "Tea";
  $("menu-status").value =
    normalized && normalized.active === false ? "inactive" : "active";

  const variants =
    normalized && normalized.type === "beverage"
      ? normalized.variants
      : defaultVariants();
  VARIANT_KEYS.forEach((key) => {
    const config = variants[key] || { active: false, price: null };
    $(menuInputId("has", key)).checked = !!config.active;
    $(menuInputId("price", key)).value =
      config.price == null ? "" : config.price;
  });

  $("price-food").value =
    normalized && normalized.type === "food" && normalized.price != null
      ? normalized.price
      : "";
  updateMenuFormMode();
  $("menu-dialog").showModal();
}

function readVariantInputs() {
  const variants = {};
  VARIANT_KEYS.forEach((key) => {
    const active = $(menuInputId("has", key)).checked;
    const raw = $(menuInputId("price", key)).value.trim();
    const price = raw === "" ? null : Number(raw);
    variants[key] = {
      active,
      price: Number.isFinite(price) && price >= 0 ? price : null,
    };
  });
  return variants;
}

$("menu-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = $("menu-id").value;
  const name = $("menu-name").value.trim();
  const category = $("menu-category").value;
  const active = $("menu-status").value === "active";

  if (!name) {
    alert("Nama menu wajib diisi.");
    $("menu-name").focus();
    return;
  }
  const duplicateName = state.menus.find(
    (m) => m.id !== id && normalizeName(m.name) === normalizeName(name)
  );
  if (duplicateName) {
    alert(
      `Nama menu "${name}" sudah digunakan. Gunakan nama lain atau edit menu yang sudah ada.`
    );
    return;
  }

  const existing = id ? state.menus.find((m) => m.id === id) : null;
  const base = existing ? { ...existing } : {};

  if (category === "Food") {
    const price = Number($("price-food").value);
    if (!Number.isFinite(price) || price <= 0) {
      alert(
        "Isi harga makanan dengan angka lebih dari 0. Harga tidak boleh negatif."
      );
      return;
    }
    const menu = {
      ...base,
      id: id || uniqueMenuId(),
      name,
      category: "Food",
      type: "food",
      price,
      active,
    };
    delete menu.variants;
    delete menu.prices;
    delete menu.ice;
    delete menu.hot;
    if (id) {
      const index = state.menus.findIndex((m) => m.id === id);
      if (index >= 0) state.menus[index] = menu;
      else state.menus.push(menu);
    } else {
      state.menus.push(menu);
    }
    $("menu-dialog").close();
    saveState();
    toast(id ? "Menu diperbarui" : "Menu ditambahkan");
    return;
  }

  const variants = readVariantInputs();
  const activeKeys = VARIANT_KEYS.filter((key) => variants[key].active);
  if (!activeKeys.length) {
    alert("Centang minimal satu varian minuman dan isi harganya.");
    return;
  }
  const invalidKey = activeKeys.find(
    (key) => !(Number.isFinite(variants[key].price) && variants[key].price > 0)
  );
  if (invalidKey) {
    alert(
      `Isi harga lebih dari 0 untuk varian ${VARIANT_META[invalidKey].label}. Harga tidak boleh negatif.`
    );
    return;
  }

  const menu = {
    ...base,
    id: id || uniqueMenuId(),
    name,
    category,
    type: "beverage",
    variants,
    active,
  };
  delete menu.price;
  if (id) {
    const index = state.menus.findIndex((m) => m.id === id);
    if (index >= 0) state.menus[index] = menu;
    else state.menus.push(menu);
  } else {
    state.menus.push(menu);
  }
  $("menu-dialog").close();
  saveState();
  toast(id ? "Menu diperbarui" : "Menu ditambahkan");
});

function menuVariantSummary(menu) {
  if (menu.type === "food") return menu.price ? money(menu.price) : "—";
  const variants = activeVariants(menu);
  return variants.length
    ? variants.map((v) => `${v.label} · ${money(v.price)}`).join("<br>")
    : "—";
}

function renderMenus() {
  if (!$("page-menus")) return;
  refreshCategoryUI();
  const q = normalizeName($("menu-filter-search").value);
  const category = $("menu-filter-category").value;
  const status = $("menu-filter-status").value;
  const menus = state.menus.filter((m) => {
    if (q && !normalizeName(m.name).includes(q)) return false;
    if (category !== "Semua" && m.category !== category) return false;
    if (status === "Aktif" && !isMenuActive(m)) return false;
    if (status === "Nonaktif" && isMenuActive(m)) return false;
    return true;
  });

  $("menu-filter-count").textContent = `${menus.length} menu`;
  $("menu-table").innerHTML = menus.length
    ? `<table><thead><tr><th>NAMA MENU</th><th>KATEGORI</th><th>TIPE</th><th>VARIAN / HARGA</th><th>STATUS</th><th>AKSI</th></tr></thead><tbody>${menus
        .map((m) => {
          const active = isMenuActive(m);
          return `<tr class="${
            active ? "" : "row-inactive"
          }"><td><strong>${escapeHtml(m.name)}</strong></td><td>${escapeHtml(
            m.category
          )}</td><td>${
            m.type === "food"
              ? '<span class="type-badge food">Makanan</span>'
              : '<span class="type-badge">Minuman</span>'
          }</td><td>${menuVariantSummary(m)}</td><td><span class="status ${
            active ? "" : "off"
          }">${
            active ? "Aktif" : "Nonaktif"
          }</span></td><td><button class="edit-btn" data-edit="${
            m.id
          }">Edit</button><button class="status-btn" data-toggle="${m.id}">${
            active ? "Nonaktifkan" : "Aktifkan"
          }</button><button class="danger-btn" data-delete="${
            m.id
          }">Hapus</button></td></tr>`;
        })
        .join("")}</tbody></table>`
    : `<div class="empty-table">${
        state.menus.length
          ? "Tidak ada menu yang cocok dengan pencarian/filter."
          : "Belum ada menu. Klik “Tambah Menu” atau “Muat Katalog Referensi” untuk mulai mengisi katalog."
      }</div>`;

  document.querySelectorAll("[data-edit]").forEach((b) => {
    b.onclick = () =>
      openMenuForm(state.menus.find((m) => m.id === b.dataset.edit));
  });
  document.querySelectorAll("[data-toggle]").forEach((b) => {
    b.onclick = () => {
      const menu = state.menus.find((m) => m.id === b.dataset.toggle);
      if (!menu) return;
      menu.active = !isMenuActive(menu);
      saveState();
      toast(
        `${menu.name} ${
          menu.active ? "diaktifkan" : "dinonaktifkan"
        }. Riwayat transaksi tetap tersimpan.`
      );
    };
  });
  document.querySelectorAll("[data-delete]").forEach((b) => {
    b.onclick = () => {
      const id = b.dataset.delete;
      const menu = state.menus.find((m) => m.id === id);
      if (!menu) return;
      if (
        state.transactions.some((t) =>
          (t.items || []).some((i) => i.menuId === id)
        )
      ) {
        alert(
          "Menu ini sudah digunakan dalam transaksi. Menu tidak dapat dihapus agar riwayat penjualan tetap utuh. Gunakan status Nonaktif."
        );
        return;
      }
      if (
        confirm(
          `Hapus menu "${menu.name}"? Menu ini belum pernah digunakan dalam transaksi.`
        )
      ) {
        state.menus = state.menus.filter((m) => m.id !== id);
        saveState();
        toast("Menu dihapus");
      }
    };
  });
}

$("menu-filter-search").addEventListener("input", renderMenus);
$("menu-filter-category").addEventListener("change", renderMenus);
$("menu-filter-status").addEventListener("change", renderMenus);

function buildReferenceMenu(entry) {
  const isFood = entry.type === "food" || entry.category === "Food";
  if (isFood) {
    return {
      id: uniqueMenuId(),
      name: entry.name,
      category: "Food",
      type: "food",
      price: positiveNumber(entry.price),
      active: true,
    };
  }
  const variants = defaultVariants();
  Object.entries(entry.prices || {}).forEach(([key, price]) => {
    if (VARIANT_META[key]) {
      variants[key] = { active: true, price: positiveNumber(price) };
    }
  });
  return {
    id: uniqueMenuId(),
    name: entry.name,
    category: entry.category,
    type: "beverage",
    variants,
    active: true,
  };
}
if ($("add-category")) $("add-category").onclick = () => {
$("add-category").onclick = () => {
  const name = prompt("Nama kategori baru:");
  if (name == null) return;
  const trimmed = String(name).trim();
  if (!trimmed) {
    alert("Nama kategori tidak boleh kosong.");
    return;
  }
  const cats = getCategories();
  if (cats.some((c) => normalizeName(c) === normalizeName(trimmed))) {
    alert("Kategori sudah ada.");
    return;
  }
  state.categories = [...cats, trimmed];
  saveState();
  refreshCategoryUI();
  toast(`Kategori "${trimmed}" ditambahkan`);
};
}
if ($("rename-category")) $("rename-category").onclick = () => {
$("rename-category").onclick = () => {
  const cats = getCategories().filter((c) => c !== "Food");
  if (!cats.length) {
    alert("Belum ada kategori yang bisa diubah.");
    return;
  }
  const from = prompt(
    "Ketik nama kategori yang ingin diubah persis:\n\n" + cats.join(", ")
  );
  if (from == null) return;
  const source = cats.find(
    (c) => normalizeName(c) === normalizeName(String(from).trim())
  );
  if (!source) {
    alert("Kategori tidak ditemukan.");
    return;
  }
  const to = prompt(`Ubah kategori "${source}" menjadi:`, source);
  if (to == null) return;
  const trimmed = String(to).trim();
  if (!trimmed) {
    alert("Nama kategori baru tidak boleh kosong.");
    return;
  }
  if (
    normalizeName(trimmed) !== normalizeName(source) &&
    cats.some((c) => normalizeName(c) === normalizeName(trimmed))
  ) {
    alert("Nama kategori baru sudah digunakan.");
    return;
  }
  state.categories = getCategories().map((c) =>
    normalizeName(c) === normalizeName(source) ? trimmed : c
  );
  state.menus = state.menus.map((m) =>
    normalizeName(m.category) === normalizeName(source)
      ? { ...m, category: trimmed }
      : m
  );
  saveState();
  refreshCategoryUI();
  toast(`Kategori "${source}" diubah menjadi "${trimmed}"`);
};
};
$("load-reference-menu").onclick = () => {
  const totalCatalog = REFERENCE_CATALOG.length;
  const existing = new Set(state.menus.map((m) => normalizeName(m.name)));
  const addable = REFERENCE_CATALOG.filter(
    (entry) => !existing.has(normalizeName(entry.name))
  );
  const skipped = totalCatalog - addable.length;
  if (!addable.length) {
    toast(
      `Katalog referensi (${totalCatalog} menu): 0 ditambahkan, ${skipped} dilewati karena sudah tersedia.`
    );
    return;
  }
  if (
    !confirm(
      `Muat katalog referensi Studio Tea (${totalCatalog} menu dalam katalog)?\n\n` +
        `• Akan ditambahkan: ${addable.length} menu baru\n` +
        `• Dilewati (sudah ada): ${skipped} menu\n\n` +
        `Menu, harga, kategori, dan status yang sudah ada tidak akan diubah atau ditimpa.`
    )
  )
    return;
  const menuSnapshot = state.menus.slice();
  addable.forEach((entry) => state.menus.push(buildReferenceMenu(entry)));
  if (!saveState()) {
    state.menus = menuSnapshot;
    return;
  }
  toast(
    `Katalog referensi (${totalCatalog} menu): ${addable.length} ditambahkan, ${skipped} dilewati karena sudah tersedia.`
  );
};

/* ---------- Riwayat ---------- */

function itemVariantText(item) {
  return item.size && item.temp ? ` (${item.size}/${item.temp})` : "";
}

function sessionStartDay(session) {
  return dateKey(session?.startedAt) || "";
}

function sessionEndDay(session) {
  if (!session) return "";
  if (session.closedAt) return dateKey(session.closedAt) || sessionStartDay(session);
  return dateKey(new Date());
}

/**
 * Label waktu tutup. Jika sesi melewati tengah malam, tanggal tutup ikut
 * ditampilkan agar tidak ambigu (contoh: "02.00 (14 Des)").
 */
function sessionCloseClockLabel(session) {
  if (!session) return "—";
  if (!session.closedAt) {
    return session.status === "open" ? "Belum ditutup" : "—";
  }
  const time = formatTimeDotFromIso(session.closedAt);
  const startDay = sessionStartDay(session);
  const closeDay = dateKey(session.closedAt);
  if (startDay && closeDay && closeDay !== startDay) {
    const [year, month, day] = closeDay.split("-").map(Number);
    const dateLabel = new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
    }).format(new Date(year, month - 1, day));
    return `${time} (${dateLabel})`;
  }
  return time;
}

function sessionOverlapsRange(session, range) {
  if (!range) return true; // Semua Periode
  const from = range.from || "";
  const to = range.to || "";
  // If range invalid/incomplete, do not exclude by session range here (transaction filter handles date inputs)
  if (!from && !to) return true;
  const op = sessionStartDay(session);
  if (!op) return false;
  const fromBound = from || "0000-01-01";
  const toBound = to || "9999-12-31";
  // Periode sesi mengikuti tanggal operasional (tanggal mulai sesi), bukan rentang tutup sesi.
  return op >= fromBound && op <= toBound;
}

function sessionClockLabel(session) {
  const start = timeText(session?.startedAt);
  return `${start}–${sessionCloseClockLabel(session)}`;
}

function sessionStatusLabel(session) {
  return session?.status === "open" ? "Aktif" : "Ditutup";
}

function sessionNumberMap() {
  const ordered = [...(state.sessions || [])]
    .filter((s) => s && s.startedAt)
    .sort((a, b) => new Date(a.startedAt) - new Date(b.startedAt) || String(a.id).localeCompare(String(b.id)));
  const map = new Map();
  ordered.forEach((s, idx) => map.set(s.id, idx + 1));
  return map;
}

function populateSessionFilters() {
  const period = $("report-period") ? $("report-period").value : "all";
  const range = getReportPeriodRange(period);
  const invalidRange = isReportRangeInvalid();
  const sessions = [...(state.sessions || [])].sort(
    (a, b) => new Date(b.startedAt || 0) - new Date(a.startedAt || 0)
  );
  const visibleSessions = invalidRange
    ? sessions
    : sessions.filter((sess) => sessionOverlapsRange(sess, range));
  const numberMap = sessionNumberMap();
  const orphanCount = activeTransactions().filter((t) => isOrphanTransaction(t)).length;

  const options = [
    '<option value="Semua">Semua Sesi - Seluruh sesi operasional</option>',
    '<option value="__NO_SESSION__">Tanpa Sesi - Transaksi historis/import tanpa sesi</option>',
  ];
  if (orphanCount > 0) {
    options.push(`<option value="__ORPHAN__">Data Bermasalah - Sesi tidak ditemukan (${orphanCount} transaksi)</option>`);
  }
  visibleSessions.forEach((sess) => {
    const no = numberMap.get(sess.id);
    const labelNo = no ? `Sesi ${no}` : "Sesi";
    const dateLabel = sessionStartDay(sess) ? dateText(sessionStartDay(sess)) : "-";
    const sum = sessionSummary(sess); // transaksi aktif (non-batal) dengan sessionId sesuai sesi
    const meta = `${labelNo} - ${dateLabel} - ${sessionClockLabel(sess)} - ${sessionStatusLabel(sess)} - ${sum.count} transaksi - ${money(sum.total)}`;
    options.push(`<option value="${escapeHtml(sess.id)}">${escapeHtml(meta)}</option>`);
  });

  ["history-session", "report-session"].forEach((id) => {
    const el = $(id);
    if (!el) return;
    const current = el.value || "Semua";
    el.innerHTML = options.join("");
    if ([...el.options].some((o) => o.value === current)) {
      el.value = current;
    } else {
      // Perubahan periode dapat membuat sesi terpilih tidak relevan.
      el.value = "Semua";
    }
  });
}

function sessionLabelForTx(t) {
  if (!t.sessionId)
    return '<span class="source-badge historical">Tanpa sesi</span>';
  const sess = sessionById(t.sessionId);
  return `<span class="source-badge">${escapeHtml(t.sessionId)}${
    sess && sess.status === "open" ? " (Aktif)" : ""
  }</span>`;
}

function renderHistory() {
  if (!$("page-history")) return;
  populateSessionFilters();
  const from = $("history-from").value;
  const to = $("history-to").value;
  const source = $("history-source").value;
  const sessionFilter = $("history-session")
    ? $("history-session").value
    : "Semua";
  const tx = [...state.transactions]
    .filter((t) => {
      const day = transactionDate(t);
      if (from && day < from) return false;
      if (to && day > to) return false;
      if (source !== "Semua" && transactionSource(t) !== source) return false;
      if (sessionFilter === "__NO_SESSION__" && t.sessionId) return false;
      if (sessionFilter === "__ORPHAN__" && !isOrphanTransaction(t)) return false;
      if (
        sessionFilter !== "Semua" &&
        sessionFilter !== "__ORPHAN__" &&
        sessionFilter !== "__NO_SESSION__" &&
        t.sessionId !== sessionFilter
      )
        return false;
      return true;
    })
    .sort(
      (a, b) =>
        transactionTimestamp(b) - transactionTimestamp(a) ||
        String(b.id).localeCompare(String(a.id))
    );

  $("history-table").innerHTML = tx.length
    ? `<table><thead><tr><th>ID TRANSAKSI</th><th>TANGGAL/WAKTU</th><th>TANGGAL INPUT</th><th>ITEM</th><th>PEMBAYARAN</th><th>TOTAL</th><th>SUMBER</th><th>SESI</th><th>STATUS</th><th>AKSI</th></tr></thead><tbody>${tx
        .map(
          (t) =>
            `<tr><td><strong>${escapeHtml(t.id)}</strong></td><td>${dateText(
              transactionDate(t)
            )}${
              transactionTime(t) ? ` ${escapeHtml(transactionTime(t))}` : ""
            }</td><td>${formatDateTime(transactionInputAt(t))}</td><td>${(
              t.items || []
            )
              .map(
                (i) =>
                  `${escapeHtml(i.name)}${escapeHtml(itemVariantText(i))} x${
                    Number(i.qty) || 0
                  }`
              )
              .join("<br>")}</td><td>${escapeHtml(
              t.payment || "-"
            )}</td><td><strong>${money(t.total)}</strong></td><td>${sourceBadge(
              transactionSource(t)
            )}</td><td>${sessionLabelForTx(t)}</td><td><span class="status ${
              t.status === "DIBATALKAN" ? "cancelled" : ""
            }">${
              t.status === "DIBATALKAN" ? "Dibatalkan" : "Berhasil"
            }</span></td><td><div class="row-actions"><button type="button" class="secondary-btn" data-edit-tx="${escapeHtml(
              t.id
            )}" ${
              t.status === "DIBATALKAN" ? "disabled" : ""
            }>Edit</button><button type="button" class="log-btn" data-log-tx="${escapeHtml(
              t.id
            )}">Log</button>${
              t.status === "DIBATALKAN"
                ? ""
                : `<button class="danger-btn" data-cancel="${escapeHtml(
                    t.id
                  )}">Batalkan</button>`
            }</div></td></tr>`
        )
        .join("")}</tbody></table>`
    : '<div class="empty-table">Tidak ada transaksi pada filter tersebut.</div>';

  document.querySelectorAll("[data-cancel]").forEach((b) => {
    b.onclick = () => {
      if (
        confirm(
          `Batalkan transaksi ${b.dataset.cancel}? Transaksi tetap disimpan sebagai catatan, tetapi tidak dihitung dalam omzet dan Apriori.`
        )
      ) {
        const t = state.transactions.find((x) => x.id === b.dataset.cancel);
        if (!t) return;
        t.status = "DIBATALKAN";
        saveState();
        toast("Transaksi dibatalkan");
      }
    };
  });

  $("history-table").querySelectorAll("[data-edit-tx]").forEach((b) => {
    b.onclick = () => openEditTransaction(b.dataset.editTx);
  });
  $("history-table").querySelectorAll("[data-log-tx]").forEach((b) => {
    b.onclick = () => showTransactionLog(b.dataset.logTx);
  });
}

$("history-from").onchange = renderHistory;
$("history-to").onchange = renderHistory;
$("history-source").onchange = renderHistory;
$("reset-history").onclick = () => {
  $("history-from").value = "";
  $("history-to").value = "";
  $("history-source").value = "Semua";
  if ($("history-session")) $("history-session").value = "Semua";
  renderHistory();
};
if ($("history-session")) $("history-session").onchange = renderHistory;

/* ---------- Input transaksi terdahulu ---------- */

function previousSelectedMenu() {
  return state.menus.find((m) => m.id === $("previous-menu").value) || null;
}

function previousSelectedVariant(menu) {
  if (!menu || menu.type === "food")
    return menu
      ? { key: "FOOD", size: "", temp: "", price: positiveNumber(menu.price) }
      : null;
  const key = $("previous-variant").value;
  const meta = VARIANT_META[key];
  if (!meta) return null;
  const config = menu.variants ? menu.variants[key] : null;
  if (!config || !config.active) return null;
  const price = positiveNumber(config.price);
  if (price == null) return null;
  return { key, size: meta.size, temp: meta.temp, price };
}

function previousReferencePrice() {
  const menu = previousSelectedMenu();
  const variant = previousSelectedVariant(menu);
  return variant ? variant.price : null;
}

function updatePreviousInputDate() {
  if ($("previous-input-date"))
    $("previous-input-date").value = formatDateTime(new Date());
}

function populatePreviousMenus() {
  const select = $("previous-menu");
  if (!select) return;
  const current = select.value;
  const menus = [...state.menus].sort((a, b) =>
    a.name.localeCompare(b.name, "id")
  );
  select.innerHTML = menus.length
    ? menus
        .map(
          (m) =>
            `<option value="${escapeHtml(m.id)}">${escapeHtml(
              m.name
            )} — ${escapeHtml(m.category)}${
              isMenuActive(m) ? "" : " (Nonaktif)"
            }</option>`
        )
        .join("")
    : '<option value="">Belum ada menu</option>';
  if (current && menus.some((m) => m.id === current)) select.value = current;
  updatePreviousVariantOptions();
}

function updatePreviousVariantOptions() {
  const select = $("previous-variant");
  const priceInput = $("previous-price");
  if (!select || !priceInput) return;
  const menu = previousSelectedMenu();
  if (!menu) {
    select.innerHTML = '<option value="">Pilih menu terlebih dahulu</option>';
    priceInput.value = "";
    updatePreviousPriceHint();
    return;
  }
  if (menu.type === "food") {
    select.innerHTML = `<option value="FOOD">Tanpa varian${
      menu.price ? ` — ${money(menu.price)}` : ""
    }</option>`;
    priceInput.value = menu.price == null ? "" : menu.price;
  } else {
    const variants = activeVariants(menu);
    select.innerHTML = variants.length
      ? variants
          .map(
            (v) =>
              `<option value="${v.key}">${v.label} — ${money(v.price)}</option>`
          )
          .join("")
      : '<option value="">Tidak ada varian aktif</option>';
    const chosen = variants[0];
    priceInput.value = chosen ? chosen.price : "";
  }
  updatePreviousPriceHint();
}

function updatePreviousPriceHint() {
  const hint = $("previous-price-hint");
  if (!hint) return;
  const reference = previousReferencePrice();
  const raw = $("previous-price").value.trim();
  const value = raw === "" ? null : Number(raw);
  if (reference == null) {
    hint.className = "price-hint warn";
    hint.textContent =
      "Harga acuan menu belum tersedia. Isi harga historis secara manual.";
    return;
  }
  if (value != null && Number.isFinite(value) && value !== reference) {
    hint.className = "price-hint warn";
    hint.textContent = `Harga historis berbeda dari harga menu saat ini (${money(
      reference
    )}). Data tetap disimpan sesuai harga historis.`;
  } else {
    hint.className = "price-hint";
    hint.textContent = `Harga menu saat ini: ${money(
      reference
    )}. Harga boleh diubah sesuai catatan asli.`;
  }
}

function renderPreviousItems() {
  if (!$("previous-items")) return;
  const totalQty = previousItems.reduce((s, i) => s + i.qty, 0);
  $(
    "previous-item-count"
  ).textContent = `${previousItems.length} jenis item · ${totalQty} kuantitas`;
  $("previous-total").textContent = money(
    previousItems.reduce((s, i) => s + i.subtotal, 0)
  );
  $("previous-items").innerHTML = previousItems.length
    ? `<table><thead><tr><th>MENU</th><th>VARIAN</th><th>JUMLAH</th><th>HARGA</th><th>SUBTOTAL</th><th>AKSI</th></tr></thead><tbody>${previousItems
        .map(
          (i, n) =>
            `<tr><td><strong>${escapeHtml(
              i.name
            )}</strong><br><small>${escapeHtml(i.category)}</small></td><td>${
              i.type === "food"
                ? "Tanpa varian"
                : `${escapeHtml(i.size)} / ${escapeHtml(i.temp)}`
            }</td><td>${i.qty}</td><td>${money(
              i.price
            )}</td><td><strong>${money(
              i.subtotal
            )}</strong></td><td><button class="danger-btn" data-previous-remove="${n}">Hapus</button></td></tr>`
        )
        .join("")}</tbody></table>`
    : '<div class="empty-table">Belum ada item. Pilih menu, varian, jumlah, dan harga historis lalu klik “Tambah Item”.</div>';
  $("previous-review").disabled = previousItems.length === 0;

  document.querySelectorAll("[data-previous-remove]").forEach((b) => {
    b.onclick = () => {
      previousItems.splice(Number(b.dataset.previousRemove), 1);
      renderPreviousItems();
    };
  });
}

function renderPreviousPage() {
  updatePreviousInputDate();
  populatePreviousMenus();
  renderPreviousItems();
}

function resetPreviousForm() {
  if (!$("previous-date")) return;
  $("previous-date").value = dateInput(-1);
  $("previous-time").value = "";
  $("previous-payment").value = "Cash";
  $("previous-note").value = "";
  if ($("previous-id")) $("previous-id").value = "";
  $("previous-qty").value = "1";
  previousItems = [];
  pendingPrevious = null;
  populatePreviousMenus();
  renderPreviousItems();
  updatePreviousInputDate();
}

$("previous-menu").onchange = updatePreviousVariantOptions;
$("previous-variant").onchange = updatePreviousVariantOptions;
$("previous-price").addEventListener("input", updatePreviousPriceHint);
$("previous-reset").onclick = () => {
  if (
    previousItems.length &&
    !confirm("Reset form dan kosongkan item transaksi terdahulu?")
  )
    return;
  resetPreviousForm();
};
$("previous-clear").onclick = () => {
  if (!previousItems.length) return;
  if (!confirm("Kosongkan seluruh item pada form ini?")) return;
  previousItems = [];
  renderPreviousItems();
};

$("previous-add-item").onclick = () => {
  const menu = previousSelectedMenu();
  if (!menu) {
    alert("Pilih menu terlebih dahulu.");
    return;
  }
  const variant = previousSelectedVariant(menu);
  if (!variant) {
    alert(
      "Menu ini belum memiliki varian aktif dengan harga. Atur varian melalui Manajemen Menu."
    );
    return;
  }
  const qty = Number($("previous-qty").value);
  if (!Number.isInteger(qty) || qty <= 0) {
    alert("Jumlah harus berupa bilangan bulat lebih dari 0.");
    return;
  }
  const rawPrice = $("previous-price").value.trim();
  const price = Number(rawPrice);
  if (rawPrice === "" || !Number.isFinite(price) || price < 0) {
    alert(
      "Harga satuan wajib diisi dengan angka 0 atau lebih. Harga tidak boleh negatif."
    );
    return;
  }

  const key = `${menu.id}|${variant.key}|${price}`;
  const found = previousItems.find((i) => i.key === key);
  if (found) {
    found.qty += qty;
    found.subtotal = found.price * found.qty;
  } else {
    previousItems.push({
      key,
      menuId: menu.id,
      name: menu.name,
      category: menu.category,
      type: menu.type,
      size: variant.size || "",
      temp: variant.temp || "",
      price,
      qty,
      subtotal: price * qty,
    });
  }
  $("previous-qty").value = "1";
  renderPreviousItems();
  toast("Item ditambahkan ke transaksi terdahulu");
};

$("previous-review").onclick = () => {
  const transactionDate = $("previous-date").value;
  if (!parseDateKey(transactionDate)) {
    alert("Tanggal transaksi wajib diisi dengan tanggal yang valid.");
    $("previous-date").focus();
    return;
  }
  if (!previousItems.length) {
    alert("Minimal ada satu item dalam transaksi.");
    return;
  }
  const payment = $("previous-payment").value;
  if (!PAYMENTS.includes(payment)) {
    alert("Metode pembayaran wajib dipilih (Cash atau QRIS).");
    return;
  }
  const time = $("previous-time").value;
  const items = previousItems.map((i) => ({
    menuId: i.menuId,
    name: i.name,
    category: i.category,
    type: i.type,
    size: i.size,
    temp: i.temp,
    price: i.price,
    qty: i.qty,
    subtotal: i.price * i.qty,
  }));
  const total = items.reduce((s, i) => s + i.subtotal, 0);
  const manualId = $("previous-id") ? $("previous-id").value.trim() : "";
  if (manualId) {
    const existing = state.transactions.find(
      (t) => String(t.id).trim().toLowerCase() === manualId.toLowerCase()
    );
    if (existing) {
      alert(
        `ID transaksi "${manualId}" sudah ada. Gunakan ID lain atau kosongkan untuk membuat ID otomatis. Data lama tidak akan ditimpa.`
      );
      return;
    }
  }
  pendingPrevious = {
    id: manualId || uniqueTransactionId(transactionDate),
    manualId: !!manualId,
    transactionDate,
    time,
    payment,
    note: $("previous-note").value.trim(),
    items,
    total,
    inputAt: new Date().toISOString(),
  };
  $("previous-summary-content").innerHTML =
    renderPreviousSummary(pendingPrevious);
  $("previous-summary-dialog").showModal();
};

function renderPreviousSummary(tx) {
  const mismatches = tx.items.filter((i) => {
    const menu = state.menus.find((m) => m.id === i.menuId);
    if (!menu) return false;
    let reference = null;
    if (menu.type === "food") reference = positiveNumber(menu.price);
    else {
      const key = VARIANT_KEYS.find(
        (k) =>
          VARIANT_META[k].size === i.size && VARIANT_META[k].temp === i.temp
      );
      reference =
        key && menu.variants[key]
          ? positiveNumber(menu.variants[key].price)
          : null;
    }
    return reference != null && reference !== i.price;
  });
  return `<div class="summary-grid">
    <div><span>ID transaksi</span><strong>${escapeHtml(tx.id)}</strong></div>
    <div><span>Tanggal transaksi</span><strong>${dateText(tx.transactionDate)}${
    tx.time ? ` · ${escapeHtml(tx.time)}` : ""
  }</strong></div>
    <div><span>Tanggal input</span><strong>${formatDateTime(
      tx.inputAt
    )}</strong></div>
    <div><span>Pembayaran</span><strong>${escapeHtml(tx.payment)}</strong></div>
    <div class="summary-wide"><span>Catatan</span><strong>${
      tx.note ? escapeHtml(tx.note) : "—"
    }</strong></div>
  </div>
  <div class="table-wrap wrap summary-table"><table><thead><tr><th>MENU</th><th>VARIAN</th><th>QTY</th><th>HARGA</th><th>SUBTOTAL</th></tr></thead><tbody>${tx.items
    .map(
      (i) =>
        `<tr><td>${escapeHtml(i.name)}</td><td>${
          i.type === "food"
            ? "Tanpa varian"
            : `${escapeHtml(i.size)} / ${escapeHtml(i.temp)}`
        }</td><td>${i.qty}</td><td>${money(i.price)}</td><td>${money(
          i.subtotal
        )}</td></tr>`
    )
    .join("")}</tbody></table></div>
  ${
    mismatches.length
      ? `<div class="hint-box warn">${mismatches.length} item memakai harga historis yang berbeda dari harga menu saat ini. Harga historis tetap dipakai sesuai input.</div>`
      : ""
  }
  <div class="summary-total"><span>Total transaksi</span><strong>${money(
    tx.total
  )}</strong></div>`;
}

$("previous-summary-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!pendingPrevious) return;
  if (!parseDateKey(pendingPrevious.transactionDate)) {
    alert("Tanggal transaksi tidak valid. Periksa kembali form.");
    return;
  }
  if (!pendingPrevious.items.length) {
    alert("Transaksi tidak memiliki item.");
    return;
  }
  let id = String(pendingPrevious.id || "").trim();
  if (!id) id = uniqueTransactionId(pendingPrevious.transactionDate);
  const conflict = state.transactions.find(
    (t) => String(t.id).trim().toLowerCase() === id.toLowerCase()
  );
  if (conflict) {
    alert(
      `ID transaksi "${id}" sudah ada. Simpan dibatalkan agar data lama tidak tertimpa.`
    );
    return;
  }
  const tx = {
    id,
    createdAt: localIsoFromDate(
      pendingPrevious.transactionDate,
      pendingPrevious.time
    ),
    inputAt: pendingPrevious.inputAt,
    transactionDate: pendingPrevious.transactionDate,
    transactionTime: pendingPrevious.time || "",
    source: "historical",
    note: pendingPrevious.note,
    payment: pendingPrevious.payment,
    status: "BERHASIL",
    sessionId: null,
    items: pendingPrevious.items.map((i) => ({ ...i })),
    total: pendingPrevious.items.reduce((s, i) => s + i.subtotal, 0),
  };
  const snapshot = state.transactions.slice();
  state.transactions.push(tx);
  if (!persistState()) {
    state.transactions = snapshot;
    alert(
      "Transaksi gagal disimpan ke perangkat. Penyimpanan browser mungkin penuh. Unduh Backup JSON terlebih dahulu."
    );
    return;
  }
  $("previous-summary-dialog").close();
  pendingPrevious = null;
  resetPreviousForm();
  saveState();
  toast(`Transaksi terdahulu ${tx.id} berhasil disimpan`);
});

/* ---------- Import transaksi Excel ---------- */

const IMPORT_HEADER_ALIASES = {
  tanggal: ["tanggal", "tanggal transaksi", "tgl", "date", "transaction date"],
  waktu: ["waktu", "jam", "time", "transaction time"],
  "id transaksi": [
    "id transaksi",
    "id",
    "transaction id",
    "kode transaksi",
    "no transaksi",
  ],
  "nama menu": ["nama menu", "menu", "nama produk", "produk", "product", "item"],
  kategori: ["kategori", "category"],
  size: ["size", "ukuran"],
  suhu: ["suhu", "temp", "temperature"],
  jumlah: ["jumlah", "qty", "quantity", "kuantitas"],
  harga: ["harga", "harga satuan", "price", "unit price"],
  subtotal: ["subtotal", "total", "total harga", "line total"],
  pembayaran: [
    "pembayaran",
    "metode pembayaran",
    "payment method",
    "payment",
    "metode bayar",
  ],
  catatan: ["catatan", "note", "notes", "keterangan"],
  sesi: [
    "id sesi",
    "sesi",
    "session id",
    "session",
    "sesi tujuan",
    "nomor sesi",
    "no sesi",
    "kode sesi",
  ],
};
const IMPORT_REQUIRED_HEADERS = [
  "tanggal",
  "id transaksi",
  "nama menu",
  "jumlah",
  "harga",
  "pembayaran",
];

const SESSION_HEADER_ALIASES = {
  "id sesi": [
    "id sesi",
    "sesi",
    "session id",
    "session",
    "kode sesi",
    "nomor sesi",
    "no sesi",
    "no",
  ],
  "tanggal operasional": [
    "tanggal operasional",
    "tanggal sesi",
    "tgl operasional",
    "tgl sesi",
    "operational date",
    "tanggal",
    "date",
  ],
  mulai: [
    "mulai",
    "waktu mulai",
    "jam mulai",
    "start",
    "started at",
    "startedat",
    "opened at",
    "open time",
    "buka",
  ],
  tutup: [
    "tutup",
    "waktu tutup",
    "jam tutup",
    "close",
    "closed at",
    "closedat",
    "end",
    "selesai",
  ],
  status: ["status", "status sesi", "session status"],
};

const SESSION_REQUIRED_HEADERS = ["mulai", "tutup"];

function normalizeHeader(value) {
  return String(value == null ? "" : value)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function pad2(value) {
  return String(value).padStart(2, "0");
}

function parseImportNumber(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : NaN;
  let s = String(value == null ? "" : value)
    .trim()
    .replace(/^rp\s*/i, "")
    .replace(/\s+/g, "");
  if (!s) return NaN;
  if (s.includes(",") && s.includes(".")) {
    if (s.lastIndexOf(",") > s.lastIndexOf("."))
      s = s.replaceAll(".", "").replace(",", ".");
    else s = s.replaceAll(",", "");
  } else if (s.includes(",")) {
    s = s.replace(",", ".");
  } else if (/^\d{1,3}(\.\d{3})+$/.test(s)) {
    s = s.replaceAll(".", "");
  }
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}

function parseImportDate(value) {
  if (value instanceof Date && !Number.isNaN(value.getTime()))
    return dateKey(value);
  if (typeof value === "number" && Number.isFinite(value)) {
    if (typeof XLSX !== "undefined" && XLSX.SSF && XLSX.SSF.parse_date_code) {
      const d = XLSX.SSF.parse_date_code(value);
      if (d && d.y && d.m && d.d) {
        const key = `${d.y}-${pad2(d.m)}-${pad2(d.d)}`;
        if (parseDateKey(key)) return key;
      }
    }
    const key = dateKey(new Date(Math.round((value - 25569) * 86400 * 1000)));
    return key;
  }
  if (typeof value === "string") {
    const s = value.trim();
    if (!s) return "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return parseDateKey(s) ? s : "";
    const iso = s.match(/^(\d{4})-(\d{2})-(\d{2})[T ]/);
    if (iso) {
      const key = `${iso[1]}-${iso[2]}-${iso[3]}`;
      return parseDateKey(key) ? key : "";
    }
    const dmy = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})$/);
    if (dmy) {
      let year = Number(dmy[3]);
      if (year < 100) year += 2000;
      const key = `${year}-${pad2(Number(dmy[2]))}-${pad2(Number(dmy[1]))}`;
      return parseDateKey(key) ? key : "";
    }
    const parsed = new Date(s);
    return Number.isNaN(parsed.getTime()) ? "" : dateKey(parsed);
  }
  return "";
}

function parsePayment(value) {
  const s = String(value == null ? "" : value)
    .trim()
    .toUpperCase();
  if (s === "CASH") return "Cash";
  if (s === "QRIS") return "QRIS";
  return "";
}

function parseImportTimeCell(rawTime) {
  if (rawTime === "" || rawTime == null) return "";
  if (
    typeof rawTime === "number" &&
    Number.isFinite(rawTime) &&
    rawTime >= 0 &&
    typeof XLSX !== "undefined" &&
    XLSX.SSF &&
    XLSX.SSF.parse_date_code
  ) {
    const d = XLSX.SSF.parse_date_code(rawTime);
    if (d) {
      const hh = Number(d.H || 0);
      const mm = Number(d.M || 0);
      if (hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59) return `${pad2(hh)}:${pad2(mm)}`;
    }
  }
  if (rawTime instanceof Date && !Number.isNaN(rawTime.getTime())) {
    return `${pad2(rawTime.getHours())}:${pad2(rawTime.getMinutes())}`;
  }
  const ts = String(rawTime).trim();
  if (!ts) return "";
  const m = ts.match(/^(\d{1,2})[:.](\d{2})(?::(\d{2}))?$/);
  if (m) {
    const hh = Number(m[1]);
    const mm = Number(m[2]);
    if (hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59) return `${pad2(hh)}:${pad2(mm)}`;
  }
  const dtMatch = ts.match(/(?:^|\s)(\d{1,2})[:.](\d{2})(?::(\d{2}))?(?:\s|$)/);
  if (dtMatch) {
    const hh = Number(dtMatch[1]);
    const mm = Number(dtMatch[2]);
    if (hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59) return `${pad2(hh)}:${pad2(mm)}`;
  }
  const parsed = new Date(ts);
  if (!Number.isNaN(parsed.getTime()) && /[:.]/.test(ts)) {
    return `${pad2(parsed.getHours())}:${pad2(parsed.getMinutes())}`;
  }
  return "";
}

function parseImportDateTimeCell(value, fallbackDateKey = "") {
  if (value === "" || value == null) return null;
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    // Date objects created by spreadsheet readers for time-only cells carry the 1899/1900 Excel epoch.
    // Anchor them to the operational date supplied by the sheet.
    if (fallbackDateKey && parseDateKey(fallbackDateKey) && typeof XLSX !== "undefined" && XLSX.SSF && XLSX.SSF.parse_date_code) {
      const parts = XLSX.SSF.parse_date_code((value.getTime() / 86400000) + 25569);
      if (parts && parts.y <= 1900) {
        const t = parseImportTimeCell(`${pad2(parts.H || 0)}:${pad2(parts.M || 0)}`);
        if (t) return localIsoFromDate(fallbackDateKey, t);
      }
    }
    return value.toISOString();
  }
  if (typeof value === "number" && Number.isFinite(value)) {
    // Excel datetime serial. A serial below 1 represents a time-only cell and must use the
    // operational date from the sheet instead of Excel's 1899 epoch.
    if (fallbackDateKey && parseDateKey(fallbackDateKey) && value >= 0 && value < 1) {
      const t = parseImportTimeCell(value);
      if (t) return localIsoFromDate(fallbackDateKey, t);
    }
    if (typeof XLSX !== "undefined" && XLSX.SSF && XLSX.SSF.parse_date_code) {
      const d = XLSX.SSF.parse_date_code(value);
      if (d && d.y && d.m && d.d) {
        const key = `${d.y}-${pad2(d.m)}-${pad2(d.d)}`;
        if (parseDateKey(key)) {
          return localIsoFromDate(key, `${pad2(d.H || 0)}:${pad2(d.M || 0)}`);
        }
      }
    }
    const ms = Math.round((value - 25569) * 86400 * 1000);
    const dt = new Date(ms);
    if (!Number.isNaN(dt.getTime())) return dt.toISOString();
    return null;
  }
  const s = String(value).trim();
  if (!s) return null;
  // ISO-like / parseable datetime
  if (/^\d{4}-\d{2}-\d{2}[T ]\d{1,2}[:.]\d{2}/.test(s)) {
    const normalized = s.replace(" ", "T");
    const dt = new Date(normalized);
    if (!Number.isNaN(dt.getTime())) return dt.toISOString();
  }
  // DMY datetime: 12/12/2026 19:00 or 12-12-2026 19.00
  const dmy = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})(?:[ T](\d{1,2})[:.](\d{2})(?::(\d{2}))?)?$/);
  if (dmy) {
    let year = Number(dmy[3]);
    if (year < 100) year += 2000;
    const key = `${year}-${pad2(Number(dmy[2]))}-${pad2(Number(dmy[1]))}`;
    if (parseDateKey(key)) {
      const hh = dmy[4] != null ? pad2(Number(dmy[4])) : "00";
      const mm = dmy[5] != null ? pad2(Number(dmy[5])) : "00";
      return localIsoFromDate(key, `${hh}:${mm}`);
    }
  }
  // Time only + fallback date
  const t = parseImportTimeCell(s);
  if (t && fallbackDateKey && parseDateKey(fallbackDateKey)) {
    return localIsoFromDate(fallbackDateKey, t);
  }
  const parsed = new Date(s);
  if (!Number.isNaN(parsed.getTime())) return parsed.toISOString();
  return null;
}

function parseSessionStatus(value, closedAt) {
  const s = String(value == null ? "" : value).trim().toLowerCase();
  if (!s) return closedAt ? "closed" : "open";
  if (["open", "aktif", "active", "berjalan", "dibuka"].includes(s)) return "open";
  if (["closed", "tutup", "ditutup", "selesai", "done", "complete", "completed"].includes(s)) return "closed";
  return closedAt ? "closed" : "open";
}

function formatSessionDisplayId(session, index) {
  const id = String(session?.id || "").trim();
  return id || `Sesi ${index + 1}`;
}

function normalizeVariantPart(value) {
  const s = String(value == null ? "" : value)
    .trim()
    .toUpperCase();
  return s === "-" || s === "—" ? "" : s;
}

function resolveImportVariant(menu, size, tableTemp) {
  const variants = activeVariants(menu);
  if (!variants.length) {
    return {
      error: "Menu tidak memiliki varian aktif dengan harga.",
      suggestion:
        "Aktifkan varian dan isi harga melalui Manajemen Menu, atau perbaiki nama menu.",
    };
  }
  const available = variants.map((v) => `${v.size}/${v.temp}`).join(", ");
  if (!size && !tableTemp) {
    if (variants.length === 1) return { variant: variants[0] };
    return {
      error:
        "Kolom Size/Suhu wajib diisi karena menu memiliki beberapa varian.",
      suggestion: `Isi salah satu: ${available}.`,
    };
  }
  let matches = variants;
  if (size) matches = matches.filter((v) => v.size === size);
  if (tableTemp) matches = matches.filter((v) => v.temp === tableTemp);
  if (matches.length === 1) return { variant: matches[0] };
  if (matches.length > 1) {
    return {
      error: "Kombinasi Size/Suhu belum lengkap sehingga varian ambigu.",
      suggestion: `Lengkapi Size dan Suhu. Varian tersedia: ${available}.`,
    };
  }
  return {
    error: "Kombinasi Size/Suhu tidak ditemukan pada menu ini.",
    suggestion: `Gunakan varian yang tersedia: ${available}.`,
  };
}

function rawRowText(raw) {
  return Object.entries(raw || {})
    .filter(([, value]) => String(value == null ? "" : value).trim() !== "")
    .map(([key, value]) => `${key}: ${value}`)
    .join(" · ");
}

function setImportStatus(message, type = "") {
  const el = $("import-status");
  if (!el) return;
  el.className = `hint-box ${type}`.trim();
  el.textContent = message;
}

async function hashBuffer(buffer) {
  if (window.crypto && crypto.subtle) {
    try {
      const digest = await crypto.subtle.digest("SHA-256", buffer);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    } catch {
      /* fallback di bawah */
    }
  }
  const bytes = new Uint8Array(buffer);
  let hash = 2166136261;
  for (let i = 0; i < bytes.length; i += 1) {
    hash ^= bytes[i];
    hash = Math.imul(hash, 16777619);
  }
  return `fnv-${(hash >>> 0).toString(16)}`;
}

function buildHeaderMap(headerRow, aliases) {
  const headerMap = {};
  (headerRow || []).forEach((cell, index) => {
    const key = normalizeHeader(cell);
    if (!key) return;
    for (const [canonical, aliasList] of Object.entries(aliases)) {
      if (aliasList.includes(key) && headerMap[canonical] == null) headerMap[canonical] = index;
    }
  });
  return headerMap;
}

function detectSheetKind(headerRow) {
  const txMap = buildHeaderMap(headerRow, IMPORT_HEADER_ALIASES);
  const sessMap = buildHeaderMap(headerRow, SESSION_HEADER_ALIASES);
  const txScore = IMPORT_REQUIRED_HEADERS.filter((k) => txMap[k] != null).length;
  const hasSessionStartEnd = sessMap["mulai"] != null && sessMap["tutup"] != null;
  const hasSessionDate = sessMap["tanggal operasional"] != null;
  const hasSessionId = sessMap["id sesi"] != null;
  const sessionScore =
    (hasSessionStartEnd ? 2 : 0) +
    (hasSessionDate ? 1 : 0) +
    (hasSessionId ? 1 : 0) +
    (sessMap["status"] != null ? 1 : 0);

  // Transaction sheet is a strong match when required tx columns exist.
  if (txScore >= 4 && txScore >= sessionScore) return "transaction";
  if (hasSessionStartEnd && (hasSessionDate || hasSessionId || sessionScore >= 3)) return "session";
  if (txScore >= 3) return "transaction";
  if (sessionScore >= 2) return "session";
  return "unknown";
}

function parseSessionSheet(matrix, sheetName) {
  const headerIndex = matrix.findIndex(
    (row) => Array.isArray(row) && row.some((cell) => String(cell == null ? "" : cell).trim() !== "")
  );
  if (headerIndex < 0) {
    return { sessions: [], invalidRows: [], warnings: [], headerIndex: -1 };
  }
  const headerRow = matrix[headerIndex] || [];
  const headerMap = buildHeaderMap(headerRow, SESSION_HEADER_ALIASES);
  const missing = SESSION_REQUIRED_HEADERS.filter((k) => headerMap[k] == null);
  const sessions = [];
  const invalidRows = [];
  const warnings = [];
  if (missing.length) {
    return {
      sessions,
      invalidRows,
      warnings,
      headerIndex,
      missing,
      headerMap,
    };
  }

  const dataRows = matrix.slice(headerIndex + 1);
  dataRows.forEach((row, offset) => {
    const rowNumber = headerIndex + offset + 2;
    if (!Array.isArray(row) || row.every((cell) => String(cell == null ? "" : cell).trim() === "")) return;
    const get = (key) => (headerMap[key] == null ? "" : row[headerMap[key]]);
    const raw = {
      "ID Sesi": get("id sesi"),
      "Tanggal Operasional": get("tanggal operasional"),
      Mulai: get("mulai"),
      Tutup: get("tutup"),
      Status: get("status"),
    };
    const reasons = [];
    const rowWarnings = [];

    const explicitId = String(get("id sesi") == null ? "" : get("id sesi")).trim();
    const opDateRaw = get("tanggal operasional");
    let operationalDate = parseImportDate(opDateRaw);
    const startRaw = get("mulai");
    const closeRaw = get("tutup");

    // Resolve start/close as datetimes. Accept full datetime or time-only (+ operational date).
    let startedAt = parseImportDateTimeCell(startRaw, operationalDate);
    let closedAt = parseImportDateTimeCell(closeRaw, operationalDate);

    // If start/close were time-only and no operational date, try infer from the datetime parse of raw (already handled) or fail.
    if (!startedAt) {
      const t = parseImportTimeCell(startRaw);
      if (t && operationalDate) startedAt = localIsoFromDate(operationalDate, t);
    }
    if (!closedAt) {
      const t = parseImportTimeCell(closeRaw);
      if (t && operationalDate) {
        // if close time is earlier than start time, assume next day (cross-midnight) when same operational date context
        closedAt = localIsoFromDate(operationalDate, t);
      }
    }

    // Derive operational date from startedAt when missing.
    if (!operationalDate && startedAt) operationalDate = dateKey(startedAt);

    // If close is time-only and appears before/equal start on same day, roll to next day.
    if (startedAt && closedAt) {
      const sMs = new Date(startedAt).getTime();
      let cMs = new Date(closedAt).getTime();
      if (Number.isFinite(sMs) && Number.isFinite(cMs) && cMs < sMs) {
        // only auto-roll when close raw looks like time-only (no explicit date)
        const closeRawStr = String(closeRaw == null ? "" : closeRaw).trim();
        const closeLooksTimeOnly = /^(\d{1,2})[:.](\d{2})(?::(\d{2}))?$/.test(closeRawStr) ||
          (typeof closeRaw === "number" && closeRaw >= 0 && closeRaw < 1);
        const closeHasDate = closeRaw instanceof Date || /\d{4}-\d{2}-\d{2}|\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{2,4}/.test(closeRawStr);
        if (closeLooksTimeOnly && !closeHasDate) {
          const bumped = new Date(cMs + 24 * 60 * 60 * 1000);
          closedAt = bumped.toISOString();
          cMs = bumped.getTime();
          rowWarnings.push("Waktu tutup lebih awal dari mulai; diasumsikan melewati tengah malam (hari berikutnya).");
        }
      }
    }

    if (!operationalDate) {
      reasons.push("Tanggal operasional tidak valid/kosong.");
    }
    if (!startedAt) {
      reasons.push("Waktu mulai sesi tidak valid/kosong.");
    }
    if (!closedAt) {
      reasons.push("Waktu tutup sesi tidak valid/kosong.");
    }
    if (startedAt && closedAt) {
      if (new Date(closedAt).getTime() < new Date(startedAt).getTime()) {
        reasons.push("Waktu tutup lebih awal dari waktu mulai.");
      }
    }

    const status = parseSessionStatus(get("status"), closedAt);

    if (reasons.length) {
      invalidRows.push({
        rowNumber,
        sheetName,
        raw,
        rawText: rawRowText(raw),
        reason: reasons.join(" "),
        suggestion: "Pastikan tanggal operasional, waktu mulai, dan waktu tutup diisi dengan format yang valid. Sesi melewati tengah malam boleh memakai jam tutup di hari berikutnya.",
      });
      return;
    }

    // Determine operationalDate from start (source of truth)
    const opDate = dateKey(startedAt) || operationalDate;
    sessions.push({
      rowNumber,
      sheetName,
      id: explicitId,
      operationalDate: opDate,
      startedAt,
      closedAt,
      status,
      raw,
      warnings: rowWarnings,
      source: "import",
    });
  });

  // Duplicate ID detection within sheet
  const seenIds = new Map();
  sessions.forEach((s) => {
    const key = String(s.id || "").trim().toLowerCase();
    if (!key) return;
    if (seenIds.has(key)) {
      invalidRows.push({
        rowNumber: s.rowNumber,
        sheetName,
        raw: s.raw,
        rawText: rawRowText(s.raw),
        reason: `ID sesi "${s.id}" duplikat di sheet sesi (juga baris ${seenIds.get(key)}).`,
        suggestion: "Gunakan ID sesi unik untuk setiap sesi, atau kosongkan ID agar sistem membuatkan ID baru.",
      });
      s.__duplicate = true;
    } else {
      seenIds.set(key, s.rowNumber);
    }
  });

  return {
    sessions: sessions.filter((s) => !s.__duplicate),
    invalidRows,
    warnings,
    headerIndex,
    headerMap,
  };
}

async function handleImportFile(file) {
  if (!file) return;
  if (typeof XLSX === "undefined") {
    setImportStatus(
      "Pustaka Excel belum termuat. Periksa koneksi internet lalu muat ulang halaman.",
      "error"
    );
    return;
  }
  importBusy = true;
  importPreview = null;
  $("import-preview").innerHTML = "";
  $("import-actions").hidden = true;
  $("skip-duplicates-wrap").hidden = true;
  $("skip-duplicates").checked = false;
  setImportStatus("Membaca dan memvalidasi file Excel...", "info");
  await new Promise((resolve) => setTimeout(resolve, 40));

  try {
    if (!/\.(xlsx|xls)$/i.test(file.name)) {
      throw new Error("Format file harus .xlsx atau .xls sesuai template.");
    }
    const buffer = await file.arrayBuffer();
    const hash = await hashBuffer(buffer);
    const workbook = XLSX.read(buffer, { type: "array", cellDates: true });
    if (!workbook.SheetNames || !workbook.SheetNames.length) {
      throw new Error("File Excel tidak memiliki sheet data.");
    }

    // Baca semua sheet dan deteksi jenisnya (sesi / transaksi).
    const sheetInfos = workbook.SheetNames.map((name) => {
      const matrix = XLSX.utils.sheet_to_json(workbook.Sheets[name], {
        header: 1,
        defval: "",
        raw: true,
      });
      const headerIndex = matrix.findIndex(
        (row) =>
          Array.isArray(row) &&
          row.some((cell) => String(cell == null ? "" : cell).trim() !== "")
      );
      const headerRow = headerIndex >= 0 ? matrix[headerIndex] || [] : [];
      return {
        name,
        matrix,
        headerIndex,
        headerRow,
        kind: headerIndex >= 0 ? detectSheetKind(headerRow) : "unknown",
      };
    });

    const sessionSheet = sheetInfos.find((s) => s.kind === "session") || null;
    const txCandidates = sheetInfos.filter((s) => s.kind === "transaction");
    const isExampleName = (name) => /contoh|example|sample/i.test(String(name || ""));
    const isGuideName = (name) => /petunjuk|panduan|guide|instruction|readme/i.test(String(name || ""));
    let txSheet = null;
    if (txCandidates.length) {
      txSheet =
        txCandidates.find((s) => /transaksi|detail|data/i.test(s.name) && !isExampleName(s.name)) ||
        txCandidates.find((s) => !isExampleName(s.name) && !isGuideName(s.name)) ||
        txCandidates[0];
    }
    if (!txSheet) {
      // fallback kompatibilitas: format lama = sheet pertama yang bukan petunjuk
      txSheet = sheetInfos.find((s) => !isGuideName(s.name)) || sheetInfos[0];
    }

    // Jika hanya ada 1 sheet dan terdeteksi "session", coba perlakukan sebagai transaksi juga? (tidak aman)
    // Tapi kasus normal: sheet sesi terpisah. Jika session sheet sama dengan txSheet (aneh), pilih sheet transaksi lain.
    if (sessionSheet && txSheet && sessionSheet.name === txSheet.name) {
      const alt = sheetInfos.find((s) => s.name !== sessionSheet.name);
      if (alt) txSheet = alt;
    }

    if (!txSheet || txSheet.headerIndex < 0) {
      throw new Error("File kosong. Tidak ada baris judul/data transaksi yang dapat dibaca.");
    }

    // Parse sheet sesi (opsional)
    let importedSessions = [];
    let sessionInvalidRows = [];
    let sessionWarnings = [];
    if (sessionSheet) {
      const parsedSessions = parseSessionSheet(sessionSheet.matrix, sessionSheet.name);
      importedSessions = parsedSessions.sessions || [];
      sessionInvalidRows = (parsedSessions.invalidRows || []).map((r) => ({
        ...r,
        sourceType: "session",
      }));
      sessionWarnings = parsedSessions.warnings || [];
      // Jika sheet terdeteksi sesi tapi header wajib sesi tidak lengkap, anggap error.
      if (parsedSessions.missing && parsedSessions.missing.length) {
        throw new Error(
          `Sheet sesi "${sessionSheet.name}" ditemukan tetapi kolom wajib sesi tidak lengkap: ${parsedSessions.missing.join(", ")}. Kolom yang dikenali: ID Sesi, Tanggal Operasional, Mulai, Tutup, Status.`
        );
      }
    }

    const sheetName = txSheet.name;
    const matrix = txSheet.matrix;
    const headerIndex = txSheet.headerIndex;
    const headerRow = txSheet.headerRow;
    const headerMap = buildHeaderMap(headerRow, IMPORT_HEADER_ALIASES);
    const missing = IMPORT_REQUIRED_HEADERS.filter(
      (key) => headerMap[key] == null
    );
    if (missing.length) {
      throw new Error(
        `Kolom wajib tidak ditemukan: ${missing.join(
          ", "
        )}. Kolom yang dikenali: Tanggal, Waktu, ID Transaksi, Nama Menu, Kategori, Size, Suhu, Harga, Jumlah/Qty/Quantity, Subtotal, Pembayaran/Metode Pembayaran/Payment Method, Catatan.`
      );
    }

    const validRows = [];
    const invalidRows = [];
    const dataRows = matrix.slice(headerIndex + 1);
    dataRows.forEach((row, offset) => {
      const rowNumber = headerIndex + offset + 2;
      if (
        !Array.isArray(row) ||
        row.every((cell) => String(cell == null ? "" : cell).trim() === "")
      )
        return;
      const get = (key) => (headerMap[key] == null ? "" : row[headerMap[key]]);
      const raw = {
        Tanggal: get("tanggal"),
        Waktu: get("waktu"),
        "ID Transaksi": get("id transaksi"),
        "Nama Menu": get("nama menu"),
        Kategori: get("kategori"),
        Size: get("size"),
        Suhu: get("suhu"),
        Jumlah: get("jumlah"),
        Harga: get("harga"),
        Subtotal: get("subtotal"),
        Pembayaran: get("pembayaran"),
        Catatan: get("catatan"),
        Sesi: get("sesi"),
      };
      const reasons = [];
      const suggestions = [];

      const date = parseImportDate(get("tanggal"));
      if (!date) {
        reasons.push("Tanggal tidak valid atau kosong.");
        suggestions.push(
          "Gunakan format DD/MM/YYYY, YYYY-MM-DD, atau tanggal Excel yang valid."
        );
      }
      let time = "";
      const rawTime = get("waktu");
      if (rawTime !== "" && rawTime != null) {
        if (
          typeof rawTime === "number" &&
          Number.isFinite(rawTime) &&
          rawTime >= 0 &&
          typeof XLSX !== "undefined" &&
          XLSX.SSF &&
          XLSX.SSF.parse_date_code
        ) {
          const d = XLSX.SSF.parse_date_code(rawTime);
          if (d) time = `${pad2(d.H || 0)}:${pad2(d.M || 0)}`;
        } else if (
          rawTime instanceof Date &&
          !Number.isNaN(rawTime.getTime())
        ) {
          time = `${pad2(rawTime.getHours())}:${pad2(rawTime.getMinutes())}`;
        } else {
          const ts = String(rawTime).trim();
          const m = ts.match(/^(\d{1,2})[:.](\d{2})(?::(\d{2}))?$/);

          if (m) {
            const hh = Number(m[1]);
            const mm = Number(m[2]);

            if (hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59) {
              time = `${pad2(hh)}:${pad2(mm)}`;
            }
          } else {
            // Fallback aman: dukung string datetime seperti "2026-12-09 10:30" atau "08/12/2026 10:30"
            const dtMatch = ts.match(/(?:^|\s)(\d{1,2})[:.](\d{2})(?::(\d{2}))?(?:\s|$)/);
            if (dtMatch) {
              const hh = Number(dtMatch[1]);
              const mm = Number(dtMatch[2]);
              if (hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59) {
                time = `${pad2(hh)}:${pad2(mm)}`;
              }
            } else {
              const parsed = new Date(ts);
              if (!Number.isNaN(parsed.getTime()) && /[:.]/.test(ts)) {
                time = `${pad2(parsed.getHours())}:${pad2(parsed.getMinutes())}`;
              }
            }
          }
        }
        if (!time && String(rawTime).trim() !== "") {
          reasons.push("Format waktu tidak valid.");
          suggestions.push("Gunakan format HH:MM, misalnya 10:30.");
        }
      }
      const id = String(
        get("id transaksi") == null ? "" : get("id transaksi")
      ).trim();
      if (!id) {
        reasons.push("ID transaksi kosong.");
        suggestions.push("Isi ID transaksi yang unik, misalnya TRX001.");
      }
      const menuName = String(
        get("nama menu") == null ? "" : get("nama menu")
      ).trim();
      const menu = menuName
        ? state.menus.find(
            (m) => normalizeName(m.name) === normalizeName(menuName)
          )
        : null;
      const categoryValue = String(
        get("kategori") == null ? "" : get("kategori")
      ).trim();
      if (!menuName) {
        reasons.push("Nama menu kosong.");
        suggestions.push("Isi nama menu sesuai katalog.");
      } else if (!menu) {
        reasons.push(`Menu "${menuName}" tidak ditemukan.`);
        suggestions.push(
          "Perbaiki ejaan nama menu atau tambahkan menu melalui Manajemen Menu. Menu tidak dibuat otomatis."
        );
      } else if (
        categoryValue &&
        normalizeName(categoryValue) !== normalizeName(menu.category)
      ) {
        reasons.push(
          `Kategori "${categoryValue}" tidak sesuai dengan menu "${menu.name}" (${menu.category}).`
        );
        suggestions.push(`Kosongkan kategori atau gunakan "${menu.category}".`);
      }

      const size = normalizeVariantPart(get("size"));
      const tableTemp = normalizeVariantPart(get("suhu"));
      let variant = null;
      if (menu) {
        if (menu.type === "food") {
          if (size || tableTemp) {
            reasons.push("Menu Food tidak memiliki varian Size/Suhu.");
            suggestions.push(
              "Kosongkan kolom Size dan Suhu untuk menu makanan."
            );
          } else {
            variant = {
              key: "FOOD",
              size: "",
              temp: "",
              price: positiveNumber(menu.price),
            };
          }
        } else {
          const resolved = resolveImportVariant(menu, size, tableTemp);
          if (resolved.error) {
            reasons.push(resolved.error);
            suggestions.push(resolved.suggestion);
          } else {
            variant = resolved.variant;
          }
        }
      }

      const qty = parseImportNumber(get("jumlah"));
      if (!Number.isInteger(qty) || qty <= 0) {
        reasons.push("Jumlah harus bilangan bulat lebih dari 0.");
        suggestions.push("Isi jumlah dengan angka bulat, misalnya 1 atau 2.");
      }
      const price = parseImportNumber(get("harga"));
      if (!Number.isFinite(price) || price < 0) {
        reasons.push("Harga harus berupa angka 0 atau lebih.");
        suggestions.push(
          "Isi harga dalam angka, misalnya 12000. Harga tidak boleh negatif."
        );
      }
      const subtotalRaw = get("subtotal");
      const subtotal = parseImportNumber(subtotalRaw);
      if (
        String(subtotalRaw == null ? "" : subtotalRaw).trim() !== "" &&
        (!Number.isFinite(subtotal) || subtotal < 0)
      ) {
        reasons.push("Subtotal tidak valid.");
        suggestions.push("Isi subtotal dengan angka atau kosongkan.");
      } else if (
        Number.isFinite(subtotal) &&
        Number.isFinite(price) &&
        Number.isInteger(qty) &&
        qty > 0 &&
        Math.abs(subtotal - price * qty) > 0.01
      ) {
        reasons.push(
          `Subtotal (${subtotal}) tidak sesuai dengan Harga x Jumlah (${
            price * qty
          }).`
        );
        suggestions.push(
          "Perbaiki subtotal atau kosongkan agar sistem menghitung otomatis."
        );
      }
      const payment = parsePayment(get("pembayaran"));
      if (!payment) {
        reasons.push("Metode pembayaran tidak valid.");
        suggestions.push("Isi dengan Cash atau QRIS.");
      }
      const note = String(get("catatan") == null ? "" : get("catatan")).trim();
      const sessionRef = String(get("sesi") == null ? "" : get("sesi")).trim();

      if (reasons.length) {
        invalidRows.push({
          rowNumber,
          raw,
          rawText: rawRowText(raw),
          reason: reasons.join(" "),
          suggestion: suggestions.join(" "),
        });
        return;
      }
      validRows.push({
        rowNumber,
        date,
        time,
        id,
        menu,
        variant,
        qty,
        price,
        payment,
        note,
        sessionRef,
        raw,
        rawText: rawRowText(raw),
      });
    });

    if (!validRows.length && !invalidRows.length)
      throw new Error(
        "File tidak berisi baris data. Isi minimal satu transaksi pada template."
      );

    const grouped = groupImportRows(validRows);
    const allInvalid = invalidRows.concat(grouped.invalidRows).concat(sessionInvalidRows);
    const conflictGroups = grouped.conflictGroups || [];
    const hashSeen =
      (state.importBatches || []).find((batch) => batch.hash === hash) || null;

    // --- Sesi historis (opsional) ---
    const sessionPreview = [];
    const sessionErrors = [];
    const sessionIdMap = new Map(); // key(lower) -> session.id
    const existingSessionIds = new Set((state.sessions || []).map((s) => String(s.id || "").trim().toLowerCase()));
    const skippedSessionIds = new Set();

    if (sessionSheet) {
      // Assign IDs for sessions missing explicit ID
      const usedIds = new Set(existingSessionIds);
      const genSessionId = (baseDate) => {
        const base = `SES-${dateKey(baseDate).replaceAll("-", "")}`;
        let seq = 1;
        let id = `${base}-${String(seq).padStart(4, "0")}`;
        while (usedIds.has(id.toLowerCase())) {
          seq += 1;
          id = `${base}-${String(seq).padStart(4, "0")}`;
        }
        return id;
      };

      importedSessions.forEach((s) => {
        let finalId = String(s.id || "").trim();
        if (!finalId) {
          const baseDate = new Date(s.startedAt);
          finalId = genSessionId(Number.isNaN(baseDate.getTime()) ? new Date() : baseDate);
          s.generatedId = true;
        } else {
          s.generatedId = false;
        }

        const idKey = finalId.toLowerCase();
        if (existingSessionIds.has(idKey)) {
          // Existing historical sessions are skipped, never overwritten or duplicated.
          s.__skipped = true;
          s.id = finalId;
          skippedSessionIds.add(finalId);
          return;
        }
        if (usedIds.has(idKey)) {
          sessionErrors.push({
            rowNumber: s.rowNumber,
            sheetName: s.sheetName,
            raw: s.raw,
            rawText: rawRowText(s.raw),
            reason: `ID sesi "${finalId}" duplikat di dalam file impor.`,
            suggestion: "Gunakan ID sesi unik untuk setiap sesi.",
          });
          s.__invalid = true;
          return;
        }

        // also check startedAt/closedAt validity again
        const startMs = new Date(s.startedAt).getTime();
        const closeMs = new Date(s.closedAt).getTime();
        if (!Number.isFinite(startMs) || !Number.isFinite(closeMs)) {
          sessionErrors.push({
            rowNumber: s.rowNumber,
            sheetName: s.sheetName,
            raw: s.raw,
            rawText: rawRowText(s.raw),
            reason: "Waktu mulai/tutup sesi tidak valid.",
            suggestion: "Perbaiki format waktu mulai dan tutup.",
          });
          s.__invalid = true;
          return;
        }
        if (closeMs < startMs) {
          sessionErrors.push({
            rowNumber: s.rowNumber,
            sheetName: s.sheetName,
            raw: s.raw,
            rawText: rawRowText(s.raw),
            reason: "Waktu tutup sesi lebih awal dari waktu mulai.",
            suggestion: "Perbaiki waktu tutup. Untuk sesi melewati tengah malam, isi tanggal/waktu tutup di hari berikutnya.",
          });
          s.__invalid = true;
          return;
        }

        usedIds.add(idKey);
        s.id = finalId;
        sessionIdMap.set(idKey, finalId);
        const rawId = String(s.raw?.["ID Sesi"] == null ? "" : s.raw["ID Sesi"]).trim();
        if (rawId) sessionIdMap.set(rawId.toLowerCase(), finalId);

        // Sesi historis impor: jika ada closedAt, paksa status closed agar tidak mengganggu sesi aktif.
        if (s.closedAt) s.status = "closed";
      });

      importedSessions
        .filter((s) => !s.__invalid && !s.__skipped)
        .forEach((s) => {
          sessionPreview.push({
            id: s.id,
            operationalDate: s.operationalDate,
            startedAt: s.startedAt,
            closedAt: s.closedAt,
            status: s.status || "closed",
            source: "import-historical",
            note: s.note || "",
            rowNumber: s.rowNumber,
            sheetName: s.sheetName,
            generatedId: !!s.generatedId,
            warnings: s.warnings || [],
          });
        });
    }

    // --- Map transaksi ke sesi ---
    const txSessionErrors = [];
    const unknownSessionRefs = new Map();
    let mappedCount = 0;
    let unmappedCount = 0;
    let outOfRangeCount = 0;

    grouped.transactions.forEach((t) => {
      const ref = String(t.sessionRef || "").trim();
      if (!ref) {
        t.sessionId = null;
        t.sessionMappingStatus = sessionSheet ? "unmapped" : "none";
        if (sessionSheet) unmappedCount += 1;
        return;
      }

      const mappedId = sessionIdMap.get(ref.toLowerCase());
      if (!mappedId) {
        // Maybe the ref is actually an existing session ID in system? Allow mapping to existing session only if not creating conflict and it exists.
        const existing = (state.sessions || []).find((s) => String(s.id || "").trim().toLowerCase() === ref.toLowerCase());
        if (existing) {
          t.sessionId = existing.id;
          t.sessionMappingStatus = "mapped-existing";
          mappedCount += 1;
        } else {
          t.sessionId = null;
          t.sessionMappingStatus = "unknown-session";
          unknownSessionRefs.set(ref, (unknownSessionRefs.get(ref) || 0) + 1);
          txSessionErrors.push({
            rowNumber: t.importMeta?.rowStart,
            raw: { "ID Transaksi": t.id, "Sesi": ref, Tanggal: t.transactionDate, Waktu: t.transactionTime || "" },
            rawText: `ID Transaksi: ${t.id} · Sesi: ${ref}`,
            reason: `Transaksi ${t.id} merujuk ke sesi "${ref}" yang tidak ditemukan di sheet sesi/file maupun data sistem.`,
            suggestion: "Pastikan kolom Sesi/ID Sesi pada transaksi sesuai dengan ID sesi yang ada di sheet sesi.",
          });
          return;
        }
      } else {
        t.sessionId = mappedId;
        t.sessionMappingStatus = "mapped";
        mappedCount += 1;
      }

      // Validate time range when mapped
      const session = sessionPreview.find((s) => s.id === t.sessionId) || (state.sessions || []).find((s) => s.id === t.sessionId);
      if (session && session.startedAt && session.closedAt) {
        const txMs = new Date(localIsoFromDate(t.transactionDate, t.transactionTime || "00:00")).getTime();
        const startMs = new Date(session.startedAt).getTime();
        const endMs = new Date(session.closedAt).getTime();
        // Only compare when tx has time; if no time, compare by date overlap as soft warning
        if (t.transactionTime) {
          if (Number.isFinite(txMs) && (txMs < startMs || txMs > endMs)) {
            t.sessionMappingStatus = "out-of-range";
            outOfRangeCount += 1;
            txSessionErrors.push({
              rowNumber: t.importMeta?.rowStart,
              raw: { "ID Transaksi": t.id, "Sesi": t.sessionId, Tanggal: t.transactionDate, Waktu: t.transactionTime },
              rawText: `ID Transaksi: ${t.id} · Sesi: ${t.sessionId} · ${t.transactionDate} ${t.transactionTime}`,
              reason: `Waktu transaksi ${t.id} (${t.transactionDate} ${t.transactionTime}) berada di luar rentang sesi ${t.sessionId} (${formatDateTime(session.startedAt)} - ${formatDateTime(session.closedAt)}).`,
              suggestion: "Periksa pemetaan sesi atau waktu transaksi. Perbaiki data sumber sebelum impor.",
            });
          }
        } else {
          // No time: check operational date / day overlap loosely
          const txDay = t.transactionDate;
          const startDay = dateKey(session.startedAt);
          const endDay = dateKey(session.closedAt);
          if (txDay && startDay && endDay && (txDay < startDay || txDay > endDay)) {
            t.sessionMappingStatus = "out-of-range";
            outOfRangeCount += 1;
            txSessionErrors.push({
              rowNumber: t.importMeta?.rowStart,
              raw: { "ID Transaksi": t.id, "Sesi": t.sessionId, Tanggal: t.transactionDate, Waktu: "(kosong)" },
              rawText: `ID Transaksi: ${t.id} · Sesi: ${t.sessionId} · ${t.transactionDate}`,
              reason: `Tanggal transaksi ${t.id} (${t.transactionDate}) berada di luar rentang tanggal sesi ${t.sessionId}.`,
              suggestion: "Periksa pemetaan sesi atau tanggal transaksi.",
            });
          }
        }
      }
    });

    allInvalid.push(...sessionErrors, ...txSessionErrors);

    // Recompute conflictGroups after (conflictGroups are time conflicts inside tx ID from grouping)

    importPreview = {
      fileName: file.name,
      fileSize: file.size,
      hash,
      hashSeen,
      rowCount: validRows.length + invalidRows.length + (importedSessions ? importedSessions.length : 0),
      validRows,
      invalidRows: allInvalid,
      conflictGroups,
      transactions: grouped.transactions,
      sessionSheetName: sessionSheet ? sessionSheet.name : "",
      transactionSheetName: sheetName,
      sessions: sessionPreview,
      skippedSessions: [...skippedSessionIds].map((id) => ({ id })),
      sessionInvalidRows,
      sessionWarnings,
      sessionMapping: {
        mappedCount,
        unmappedCount,
        outOfRangeCount,
        unknownSessionRefCount: unknownSessionRefs.size,
      },
    };

    renderImportPreview();
    const conflictCount = conflictGroups.length;
    if (allInvalid.length) {
      setImportStatus(
        `Validasi selesai: ${grouped.transactions.length} transaksi valid, ${allInvalid.length} baris bermasalah${conflictCount ? `, ${conflictCount} ID konflik waktu` : ""}. Perbaiki baris bermasalah sebelum impor. Transaksi konflik waktu tidak akan disimpan otomatis.`,
        "error"
      );
    } else if (conflictCount) {
      setImportStatus(
        `Validasi selesai: ${grouped.transactions.length} transaksi siap diperiksa, ${conflictCount} ID memiliki konflik waktu dan dikecualikan dari impor. Tidak ada data yang disimpan.`,
        "warn"
      );
    } else if (hashSeen) {
      setImportStatus(
        `File ini pernah diimpor pada ${formatDateTime(
          hashSeen.importedAt
        )} (batch ${
          hashSeen.id
        }). Sistem akan melewati ID yang sudah ada agar tidak menggandakan data.`,
        "warn"
      );
    } else {
      setImportStatus(
        `Validasi selesai: ${grouped.transactions.length} transaksi siap diperiksa. Belum ada data yang disimpan.`,
        "success"
      );
    }
  } catch (error) {
    importPreview = null;
    $(
      "import-preview"
    ).innerHTML = `<div class="error-box"><strong>File tidak dapat diproses.</strong><br>${escapeHtml(
      error.message || "Terjadi kesalahan saat membaca file."
    )}</div>`;
    $("import-actions").hidden = true;
    $("skip-duplicates-wrap").hidden = true;
    if ($("import-decision")) $("import-decision").textContent = "";
    if ($("import-file")) $("import-file").value = "";
    setImportStatus(
      "Import dibatalkan. Perbaiki file lalu unggah kembali.",
      "error"
    );
  } finally {
    importBusy = false;
    if (importPreview) updateImportControls();
  }
}

function groupImportRows(validRows) {
  const groups = new Map();
  validRows.forEach((row) => {
    if (!groups.has(row.id)) groups.set(row.id, []);
    groups.get(row.id).push(row);
  });
  const transactions = [];
  const invalidRows = [];
  const conflictGroups = [];
  groups.forEach((rows, id) => {
    const first = rows[0];
    // Deteksi konflik waktu dalam satu ID (aman: jangan menebak/menimpa waktu)
    const timesFound = [...new Set(rows.map((r) => (r.time || "").trim()).filter(Boolean))].sort();
    const hasTimeConflict = timesFound.length > 1;
    if (hasTimeConflict) {
      conflictGroups.push({
        id,
        rowNumbers: rows.map((r) => r.rowNumber).sort((a, b) => a - b),
        times: timesFound,
        date: first.date,
        count: rows.length,
      });
      // Seluruh grup ID konflik dikecualikan dari impor sampai diselesaikan manual.
      return;
    }

    const sessionRefsFound = [...new Set(rows.map((r) => String(r.sessionRef || "").trim()).filter(Boolean))];
    const hasSessionRefConflict = sessionRefsFound.length > 1;
    if (hasSessionRefConflict) {
      invalidRows.push({
        rowNumber: first.rowNumber,
        raw: first.raw,
        rawText: first.rawText,
        reason: `ID transaksi ${id} memiliki lebih dari satu referensi sesi berbeda (${sessionRefsFound.join(", ")}).`,
        suggestion: "Gunakan satu ID sesi yang sama untuk seluruh baris dengan ID transaksi yang sama.",
      });
      return;
    }

    const keep = rows.filter((row) => {
      if (row.date !== first.date || row.payment !== first.payment) {
        invalidRows.push({
          rowNumber: row.rowNumber,
          raw: row.raw,
          rawText: row.rawText,
          reason: `Tanggal/pembayaran berbeda dari baris lain dengan ID ${id}.`,
          suggestion: `Samakan tanggal (${first.date}) dan pembayaran (${first.payment}) untuk seluruh baris dengan ID yang sama.`,
        });
        return false;
      }
      // Jika salah satu baris punya waktu dan yang lain kosong, jangan dianggap konflik.
      // Waktu yang ada tetap dipakai apa adanya; waktu kosong tidak diisi otomatis.
      return true;
    });
    if (!keep.length) return;

    const itemMap = new Map();
    keep.forEach((row) => {
      const key = `${row.menu.id}|${row.variant.key}|${row.price}`;
      if (itemMap.has(key)) {
        const existing = itemMap.get(key);
        existing.qty += row.qty;
        existing.subtotal = existing.price * existing.qty;
      } else {
        itemMap.set(key, {
          menuId: row.menu.id,
          name: row.menu.name,
          category: row.menu.category,
          type: row.menu.type,
          size: row.variant.size || "",
          temp: row.variant.temp || "",
          price: row.price,
          qty: row.qty,
          subtotal: row.price * row.qty,
        });
      }
    });
    const items = [...itemMap.values()];
    const noteRow = keep.find((row) => row.note);
    const txTime = keep.find((r) => (r.time || "").trim())?.time || "";
    const sessionRef = keep.find((r) => String(r.sessionRef || "").trim())?.sessionRef?.trim() || "";
    transactions.push({
      id,
      transactionDate: first.date,
      transactionTime: txTime,
      createdAt: localIsoFromDate(first.date, txTime || "00:00"),
      inputAt: new Date().toISOString(),
      source: "import",
      note: noteRow ? noteRow.note : "",
      payment: first.payment,
      status: "BERHASIL",
      sessionId: null,
      sessionRef,
      items,
      total: items.reduce((sum, item) => sum + item.subtotal, 0),
      importMeta: {
        rowStart: Math.min(...keep.map((row) => row.rowNumber)),
        rowEnd: Math.max(...keep.map((row) => row.rowNumber)),
      },
    });
  });
  transactions.sort((a, b) => a.importMeta.rowStart - b.importMeta.rowStart);
  return { transactions, invalidRows, conflictGroups };
}

function normalizeTxForCompare(t) {
  const items = (t.items || [])
    .map((i) => ({
      name: String(i.name || "").trim(),
      size: String(i.size || "").trim(),
      temp: String(i.temp || "").trim(),
      qty: Number(i.qty) || 0,
      price: Number(i.price) || 0,
      subtotal: Number(i.subtotal) || 0,
    }))
    .sort((a, b) =>
      `${a.name}|${a.size}|${a.temp}|${a.price}|${a.qty}`.localeCompare(
        `${b.name}|${b.size}|${b.temp}|${b.price}|${b.qty}`
      )
    );
  return JSON.stringify({
    id: String(t.id || "").trim(),
    date: dateKey(t.transactionDate),
    time: String(t.transactionTime || "").trim(),
    payment: String(t.payment || "").trim(),
    total: Number(t.total) || 0,
    items,
  });
}

function importConflicts() {
  if (!importPreview) return [];
  const existing = new Map(
    state.transactions.map((t) => [String(t.id).trim().toLowerCase(), t])
  );
  return importPreview.transactions.filter((t) =>
    existing.has(String(t.id).trim().toLowerCase())
  );
}

function importConflictDetails() {
  if (!importPreview) return { identical: [], different: [] };
  const existing = new Map(
    state.transactions.map((t) => [String(t.id).trim().toLowerCase(), t])
  );
  const identical = [];
  const different = [];
  importPreview.transactions.forEach((t) => {
    const ex = existing.get(String(t.id).trim().toLowerCase());
    if (!ex) return;
    const same = normalizeTxForCompare(t) === normalizeTxForCompare(ex);
    (same ? identical : different).push({ incoming: t, existing: ex });
  });
  return { identical, different };
}

function importTransactionsToSave() {
  if (!importPreview) return [];
  const existing = new Set(
    state.transactions.map((t) => String(t.id).trim().toLowerCase())
  );
  const conflictIds = new Set(
    (importPreview.conflictGroups || []).map((c) =>
      String(c.id || "").trim().toLowerCase()
    )
  );
  return (importPreview.transactions || []).filter((t) => {
    const key = String(t.id).trim().toLowerCase();
    if (conflictIds.has(key)) return false;
    // ID sudah ada: selalu dilewati. Tidak pernah diimpor ulang / ditimpa.
    if (existing.has(key)) return false;
    return true;
  });
}

function getImportSummary() {
  const preview = importPreview;
  if (!preview) {
    return {
      newCount: 0,
      existingCount: 0,
      conflictCount: 0,
      invalidCount: 0,
      readyCount: 0,
      selectedCount: 0,
      sessionCount: 0,
      mappedCount: 0,
      unmappedCount: 0,
      outOfRangeCount: 0,
      unknownSessionRefCount: 0,
    };
  }
  const existingIds = new Set(
    state.transactions.map((t) => String(t.id).trim().toLowerCase())
  );
  const conflictGroups = preview.conflictGroups || [];
  const conflictIds = new Set(
    conflictGroups.map((c) => String(c.id || "").trim().toLowerCase())
  );
  const existingCount = (preview.transactions || []).filter((t) =>
    existingIds.has(String(t.id).trim().toLowerCase())
  ).length;
  const newCount = (preview.transactions || []).filter((t) => {
    const key = String(t.id).trim().toLowerCase();
    return !existingIds.has(key) && !conflictIds.has(key);
  }).length;
  const invalidCount = (preview.invalidRows || []).length;
  const conflictCount = conflictGroups.length;
  const selectedCount = importTransactionsToSave().length;
  const sessionMapping = preview.sessionMapping || {};
  return {
    newCount,
    existingCount,
    conflictCount,
    invalidCount,
    readyCount: selectedCount,
    selectedCount,
    sessionCount: (preview.sessions || []).length,
    mappedCount: sessionMapping.mappedCount || 0,
    unmappedCount: sessionMapping.unmappedCount || 0,
    outOfRangeCount: sessionMapping.outOfRangeCount || 0,
    unknownSessionRefCount: sessionMapping.unknownSessionRefCount || 0,
  };
}

function updateImportControls() {
  if (!importPreview) return;
  const conflicts = importConflicts();
  const skip = $("skip-duplicates").checked;
  const summary = getImportSummary();
  const selected = importTransactionsToSave();
  const conflictGroups = importPreview.conflictGroups || [];
  const hasBlockingInvalid = (importPreview.invalidRows || []).length > 0;
  const hasConflicts = conflictGroups.length > 0;

  // Tampilkan opsi lewati jika ada ID yang sudah ada (atau hash sama) agar keputusan eksplisit.
  const showSkip = conflicts.length > 0 || !!importPreview.hashSeen;
  $("skip-duplicates-wrap").hidden = !showSkip;
  $("import-actions").hidden = false;
  $("download-errors").hidden = (importPreview.invalidRows || []).length === 0;

  let disabled = true;
  let message = "";
  let type = "warn";

  if (hasBlockingInvalid) {
    message = `Import diblokir: ${summary.invalidCount} baris bermasalah. Perbaiki file lalu unggah ulang. Tidak ada data yang disimpan sebagian.`;
    type = "error";
  } else if (conflicts.length > 0 && !skip && summary.newCount > 0) {
    // Ada ID sudah ada + ada transaksi baru: wajib keputusan eksplisit untuk melewati ID lama.
    message = `Ditemukan ${summary.existingCount} transaksi dengan ID yang sudah ada. Centang "Lewati ID yang sudah ada" untuk melewati ID tersebut tanpa menimpa data lama. Transaksi baru yang siap diimpor: ${summary.newCount}.`;
    type = "warn";
  } else if (!selected.length && summary.sessionCount === 0) {
    if (summary.newCount === 0 && summary.existingCount > 0) {
      message = `Tidak ada transaksi baru untuk disimpan. ${summary.existingCount} ID sudah ada akan dilewati${(importPreview.skippedSessions || []).length ? `, ${importPreview.skippedSessions.length} sesi sudah ada akan dilewati` : ""}${hasConflicts ? `, ${summary.conflictCount} ID konflik waktu dikecualikan` : ""}.`;
    } else if (hasConflicts && summary.newCount === 0) {
      message = `Tidak ada transaksi yang siap diimpor. ${summary.conflictCount} ID memiliki konflik waktu dan dikecualikan sampai diperbaiki manual.`;
    } else {
      message = "Tidak ada transaksi baru untuk disimpan.";
    }
    type = "warn";
  } else {
    disabled = false;
    const parts = [];
    if (summary.readyCount > 0) parts.push(`Siap mengimpor ${summary.readyCount} transaksi baru`);
    if (summary.sessionCount > 0) parts.push(`membuat ${summary.sessionCount} sesi historis`);
    if (summary.existingCount > 0) parts.push(`melewati ${summary.existingCount} ID transaksi yang sudah ada`);
    if ((importPreview.skippedSessions || []).length) parts.push(`melewati ${importPreview.skippedSessions.length} sesi yang sudah ada`);
    if (summary.conflictCount > 0) parts.push(`${summary.conflictCount} ID konflik waktu dikecualikan`);
    if (summary.unmappedCount > 0) parts.push(`${summary.unmappedCount} transaksi belum memiliki sesi`);
    if (!parts.length) parts.push("Siap menyimpan data impor");
    message = `${parts.join(", ")}. Data belum disimpan sebelum tombol konfirmasi ditekan.`;
    type = summary.unmappedCount > 0 ? "warn" : "success";
  }

  $("confirm-import").disabled = disabled || importBusy;
  const decision = $("import-decision");
  if (decision) {
    decision.className = `hint-box ${type}`;
    decision.textContent = message;
  }
}

function renderImportPreview() {
  if (!importPreview) return;
  const summary = getImportSummary();
  const existingIds = new Set(
    state.transactions.map((t) => String(t.id).trim().toLowerCase())
  );
  const conflictGroups = importPreview.conflictGroups || [];
  const conflictIds = new Set(
    conflictGroups.map((c) => String(c.id || "").trim().toLowerCase())
  );
  const txPreview = (importPreview.transactions || []).slice(0, 30);
  const sessions = importPreview.sessions || [];
  const hasSessionSheet = !!importPreview.sessionSheetName;

  const statusForTx = (t) => {
    const key = String(t.id).trim().toLowerCase();
    if (conflictIds.has(key)) return { label: "Konflik data", cls: "error-text" };
    if (t.sessionMappingStatus === "unknown-session" || t.sessionMappingStatus === "out-of-range") {
      return { label: "Masalah sesi", cls: "error-text" };
    }
    if (existingIds.has(key)) return { label: "ID sudah ada", cls: "warn-text" };
    if (hasSessionSheet && !t.sessionId) return { label: "Tanpa sesi", cls: "warn-text" };
    return { label: "Siap diimpor", cls: "success-text" };
  };

  const sessionTargetLabel = (t) => {
    if (t.sessionId) {
      const s = sessions.find((x) => x.id === t.sessionId) || (state.sessions || []).find((x) => x.id === t.sessionId);
      const op = s ? dateText(s.operationalDate || sessionStartDay(s)) : "";
      return `${escapeHtml(t.sessionId)}${op ? `<div class="cell-sub">${escapeHtml(op)}</div>` : ""}`;
    }
    if (t.sessionRef) return `<span class="error-text">${escapeHtml(t.sessionRef)} (tidak ditemukan)</span>`;
    return hasSessionSheet ? '<span class="warn-text">Belum dipetakan</span>' : "-";
  };

  const sessionRows = sessions.map((s) => {
    const txForSession = (importPreview.transactions || []).filter((t) => t.sessionId === s.id);
    const txNew = txForSession.filter((t) => !existingIds.has(String(t.id).trim().toLowerCase()) && !conflictIds.has(String(t.id).trim().toLowerCase()));
    const total = txForSession.reduce((sum, t) => sum + (Number(t.total) || 0), 0);
    return { ...s, txCount: txForSession.length, txNewCount: txNew.length, total };
  });

  $("import-preview").innerHTML = `
    <div class="import-stats">
      <div class="import-stat"><span>Baris dibaca</span><strong>${importPreview.rowCount}</strong></div>
      <div class="import-stat"><span>Sesi akan dibuat</span><strong>${summary.sessionCount}</strong></div>
      <div class="import-stat"><span>Transaksi baru</span><strong>${summary.newCount}</strong></div>
      <div class="import-stat"><span>ID transaksi sudah ada</span><strong>${summary.existingCount}</strong></div>
      <div class="import-stat"><span>Konflik data</span><strong>${summary.conflictCount}</strong></div>
      <div class="import-stat"><span>Transaksi bermasalah</span><strong>${summary.invalidCount}</strong></div>
      <div class="import-stat"><span>Belum punya sesi</span><strong>${summary.unmappedCount}</strong></div>
      <div class="import-stat"><span>Siap diimpor</span><strong>${summary.readyCount}</strong></div>
    </div>
    <p class="batch-meta">File: <strong>${escapeHtml(importPreview.fileName)}</strong> &bull; Hash: <code>${escapeHtml(importPreview.hash.slice(0, 16))}...</code>${importPreview.transactionSheetName ? ` &bull; Sheet transaksi: <strong>${escapeHtml(importPreview.transactionSheetName)}</strong>` : ""}${importPreview.sessionSheetName ? ` &bull; Sheet sesi: <strong>${escapeHtml(importPreview.sessionSheetName)}</strong>` : ""}</p>

    ${hasSessionSheet ? `
      <h4 class="preview-title">Pratinjau sesi operasional historis</h4>
      ${sessionRows.length ? `
        <div class="table-wrap wrap"><table>
          <thead><tr><th>ID SESI</th><th>TANGGAL OPERASIONAL</th><th>MULAI</th><th>TUTUP</th><th>STATUS</th><th>JUMLAH TRANSAKSI</th><th>TRANSAKSI BARU</th><th>TOTAL PENJUALAN</th><th>KETERANGAN</th></tr></thead>
          <tbody>${sessionRows.map((s) => `
            <tr>
              <td><strong>${escapeHtml(s.id)}</strong></td>
              <td>${dateText(s.operationalDate)}</td>
              <td>${formatDateTime(s.startedAt)}</td>
              <td>${formatDateTime(s.closedAt)}</td>
              <td>${escapeHtml(s.status === "open" ? "Aktif" : "Ditutup")}</td>
              <td>${s.txCount}</td>
              <td>${s.txNewCount}</td>
              <td>${money(s.total)}</td>
              <td>${s.generatedId ? '<span class="warn-text">ID dibuat otomatis</span>' : 'ID dari file'}${(s.warnings && s.warnings.length) ? `<div class="cell-sub warn-text">${escapeHtml(s.warnings.join(" "))}</div>` : ""}</td>
            </tr>`).join("")}</tbody>
        </table></div>
      ` : '<div class="empty-table">Tidak ada sesi historis valid yang terdeteksi.</div>'}
      <div class="hint-box ${summary.unmappedCount > 0 ? "warn" : "info"}" style="margin-top:8px;">
        ${summary.unmappedCount > 0
          ? `${summary.unmappedCount} transaksi belum memiliki sesi. Transaksi ini tetap bisa diimpor sebagai transaksi tanpa sesi (tidak dipetakan otomatis).`
          : "Semua transaksi tervalidasi memiliki pemetaan sesi atau tidak memerlukan sesi."}
      </div>
    ` : ""}

    <h4 class="preview-title">Pratinjau transaksi (hasil pengelompokan ID)</h4>
    ${
      txPreview.length
        ? `<div class="table-wrap wrap"><table><thead><tr><th>BARIS</th><th>ID TRANSAKSI</th><th>TANGGAL</th><th>WAKTU</th><th>ITEM / MENU</th><th>JUMLAH</th><th>SUBTOTAL</th><th>PEMBAYARAN</th><th>TOTAL</th><th>SESI TUJUAN</th><th>STATUS</th></tr></thead><tbody>${txPreview
            .map((t) => {
              const st = statusForTx(t);
              const names = t.items.map((i) => escapeHtml(i.name) + (i.size ? ` (${escapeHtml(i.size)}/${escapeHtml(i.temp)})` : "")).join("<br>");
              const qtys = t.items.map((i) => i.qty).join("<br>");
              const subs = t.items.map((i) => money(i.subtotal)).join("<br>");
              return `<tr><td>${t.importMeta.rowStart}${t.importMeta.rowEnd !== t.importMeta.rowStart ? `-${t.importMeta.rowEnd}` : ""}</td><td><strong>${escapeHtml(t.id)}</strong></td><td>${dateText(t.transactionDate)}</td><td>${escapeHtml(t.transactionTime || "-")}</td><td>${names}</td><td>${qtys}</td><td>${subs}</td><td>${escapeHtml(t.payment)}</td><td>${money(t.total)}</td><td>${sessionTargetLabel(t)}</td><td class="${st.cls}"><strong>${st.label}</strong></td></tr>`;
            })
            .join("")}</tbody></table></div>${
            importPreview.transactions.length > 30
              ? `<p class="footnote">Menampilkan 30 transaksi pertama dari ${importPreview.transactions.length} transaksi tervalidasi. Status mencerminkan keputusan yang akan diterapkan saat konfirmasi.</p>`
              : ""
          }`
        : '<div class="empty-table">Tidak ada transaksi valid untuk ditampilkan.</div>'
    }
    ${
      conflictGroups.length
        ? `<h4 class="preview-title error-text">Konflik waktu dalam ID transaksi (${conflictGroups.length})</h4>
          <div class="hint-box error">ID berikut memiliki lebih dari satu waktu berbeda pada baris yang sama ID-nya. Sistem tidak menebak waktu yang benar dan tidak menyimpan transaksi konflik ini.</div>
          <div class="table-wrap wrap"><table class="error-table"><thead><tr><th>ID TRANSAKSI</th><th>BARIS EXCEL</th><th>TANGGAL</th><th>WAKTU YANG DITEMUKAN</th><th>STATUS</th><th>TINDAKAN</th></tr></thead><tbody>${conflictGroups
            .map(
              (c) =>
                `<tr><td><strong>${escapeHtml(c.id)}</strong></td><td>${(c.rowNumbers || []).join(", ")}</td><td>${escapeHtml(c.date || "-")}</td><td>${(c.times || []).map((tm) => escapeHtml(tm)).join(", ")}</td><td class="error-text"><strong>Konflik data</strong></td><td>Perbaiki waktu di sumber Excel (tentukan waktu yang benar secara manual), lalu unggah ulang.</td></tr>`
            )
            .join("")}</tbody></table></div>`
        : ""
    }
    ${
      (importPreview.invalidRows || []).length
        ? `<h4 class="preview-title error-text">Masalah yang harus diperbaiki (${importPreview.invalidRows.length})</h4><div class="table-wrap wrap"><table class="error-table"><thead><tr><th>BARIS / SUMBER</th><th>DATA</th><th>ALASAN</th><th>SARAN PERBAIKAN</th><th>STATUS</th></tr></thead><tbody>${importPreview.invalidRows
            .map(
              (row) =>
                `<tr><td><strong>${row.sheetName ? `${escapeHtml(row.sheetName)}: ` : ""}${row.rowNumber || "-"}</strong></td><td>${escapeHtml(row.rawText || "")}</td><td>${escapeHtml(row.reason || "")}</td><td>${escapeHtml(row.suggestion || "")}</td><td class="error-text"><strong>Perlu diperiksa</strong></td></tr>`
            )
            .join("")}</tbody></table></div>`
        : ""
    }
    <div id="import-decision" class="hint-box warn"></div>`;
  updateImportControls();
}

$("import-file").addEventListener("change", (event) => {
  const file = event.target.files && event.target.files[0];
  handleImportFile(file);
});
$("skip-duplicates").addEventListener("change", updateImportControls);

$("download-template").onclick = () => {
  if (typeof XLSX === "undefined") {
    alert(
      "Pustaka Excel belum termuat. Periksa koneksi internet lalu muat ulang halaman."
    );
    return;
  }
  const headers = [
    "Tanggal",
    "Waktu",
    "ID Transaksi",
    "Nama Menu",
    "Kategori",
    "Size",
    "Suhu",
    "Jumlah",
    "Harga",
    "Subtotal",
    "Pembayaran",
    "Catatan",
    "ID Sesi",
  ];
  const sheet = XLSX.utils.aoa_to_sheet([headers]);
  sheet["!cols"] = headers.map(() => ({ wch: 18 }));
  const guide = XLSX.utils.aoa_to_sheet([
    ["PETUNJUK IMPORT TRANSAKSI & SESI HISTORIS STUDIO TEA"],
    ["1. Isi satu baris untuk setiap jenis item. Baris dengan ID transaksi sama digabung menjadi satu transaksi."],
    ["2. Tanggal: DD/MM/YYYY atau YYYY-MM-DD, contoh 08/12/2026."],
    ["3. ID Transaksi wajib unik, contoh TRX001. ID yang sudah ada tidak akan ditimpa."],
    ["4. Nama Menu harus sama dengan katalog Studio Tea. Menu tidak dibuat otomatis."],
    ["5. Size: M atau L. Suhu: ICE atau HOT. Kosongkan keduanya untuk menu Food."],
    ["6. Jumlah: bilangan bulat > 0. Harga: angka 0 atau lebih."],
    ["7. Pembayaran: Cash atau QRIS."],
    ["8. Kolom ID Sesi bersifat opsional. Isi jika transaksi ingin dihubungkan ke sesi pada sheet Sesi."],
    ["9. Untuk impor sesi historis, isi sheet Sesi (ID Sesi, Tanggal Operasional, Mulai, Tutup, Status)."],
    ["10. Waktu Mulai/Tutup bisa berupa datetime lengkap (contoh 12/12/2026 19:00) atau jam (19:00) dengan Tanggal Operasional."],
    ["11. Sesi yang melewati tengah malam tetap memakai Tanggal Operasional sesuai tanggal buka."],
    ["12. Jangan mengubah nama kolom pada sheet Transaksi."],
  ]);
  const example = XLSX.utils.aoa_to_sheet([
    headers,
    ["12/12/2026", "19:15", "TRX-H001", "Thai Tea", "Tea", "M", "ICE", 2, 12000, 24000, "Cash", "Contoh sesi malam", "SES-20261212-0001"],
    ["12/12/2026", "19:15", "TRX-H001", "Chocolate Milk", "Milk", "M", "ICE", 1, 12000, 12000, "Cash", "Contoh sesi malam", "SES-20261212-0001"],
    ["13/12/2026", "00:30", "TRX-H002", "Tea Original", "Tea", "M", "ICE", 1, 5000, 5000, "QRIS", "Lewat tengah malam", "SES-20261212-0001"],
  ]);
  const sessionSheet = XLSX.utils.aoa_to_sheet([
    ["ID Sesi", "Tanggal Operasional", "Mulai", "Tutup", "Status"],
    ["SES-20261212-0001", "12/12/2026", "12/12/2026 19:00", "13/12/2026 02:00", "Ditutup"],
  ]);
  sessionSheet["!cols"] = ["ID Sesi", "Tanggal Operasional", "Mulai", "Tutup", "Status"].map(() => ({ wch: 20 }));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, sheet, "Transaksi");
  XLSX.utils.book_append_sheet(wb, sessionSheet, "Sesi");
  XLSX.utils.book_append_sheet(wb, guide, "Petunjuk");
  XLSX.utils.book_append_sheet(wb, example, "Contoh");
  XLSX.writeFile(wb, "Template_Import_Transaksi_Studio_Tea.xlsx");
  toast("Template import berhasil diunduh");
};

$("download-errors").onclick = () => {
  if (!importPreview || !importPreview.invalidRows.length) return;
  if (typeof XLSX === "undefined") {
    alert(
      "Pustaka Excel belum termuat. Periksa koneksi internet lalu muat ulang halaman."
    );
    return;
  }
  const rows = importPreview.invalidRows.map((row) => ({
    "Baris Excel": row.rowNumber,
    "Data Bermasalah": row.rawText,
    Alasan: row.reason,
    "Saran Perbaikan": row.suggestion,
  }));
  const sheet = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, sheet, "Kesalahan Import");
  XLSX.writeFile(wb, `Kesalahan_Import_Studio_Tea_${dateKey(new Date())}.xlsx`);
  toast("Laporan kesalahan berhasil diunduh");
};

$("confirm-import").onclick = () => {
  if (!importPreview || importBusy) return;
  if (importPreview.invalidRows.length) {
    alert(
      "Masih ada baris/masalah yang harus diperbaiki. Perbaiki file dan unggah ulang. Import tidak dijalankan sebagian."
    );
    return;
  }
  const conflicts = importConflicts();
  const summary = getImportSummary();
  const selectedSessions = (importPreview.sessions || []).filter((s) => {
    const idKey = String(s.id || "").trim().toLowerCase();
    return idKey && !(state.sessions || []).some((ex) => String(ex.id || "").trim().toLowerCase() === idKey);
  });
  if (conflicts.length && !$("skip-duplicates").checked) {
    alert(
      'Ada ID transaksi yang sudah ada. Centang "Lewati ID yang sudah ada" untuk melewati ID tersebut tanpa menimpa data lama.'
    );
    return;
  }
  const selected = importTransactionsToSave();
  if (!selected.length && !selectedSessions.length) {
    alert("Tidak ada data baru untuk disimpan.");
    return;
  }
  const conflictGroups = importPreview.conflictGroups || [];
  const confirmParts = [`Simpan data dari file "${importPreview.fileName}"?`];
  if (selectedSessions.length) confirmParts.push(`${selectedSessions.length} sesi historis akan dibuat.`);
  if (selected.length) confirmParts.push(`${selected.length} transaksi baru akan disimpan.`);
  if (summary.existingCount > 0) confirmParts.push(`${summary.existingCount} ID transaksi yang sudah ada akan dilewati (tidak diimpor/ditimpa).`);
  if ((importPreview.skippedSessions || []).length) confirmParts.push(`${importPreview.skippedSessions.length} sesi yang sudah ada akan dilewati (tidak diimpor/ditimpa).`);
  if (summary.unmappedCount > 0) confirmParts.push(`${summary.unmappedCount} transaksi tanpa sesi akan tetap diimpor tanpa pemetaan sesi.`);
  if (conflictGroups.length > 0) confirmParts.push(`${conflictGroups.length} ID konflik waktu dikecualikan dan tidak disimpan.`);
  if (!confirm(confirmParts.join(" "))) return;

  importBusy = true;
  updateImportControls();
  const now = new Date();
  let batchSeq = (state.importBatches || []).length + 1;
  let batchId = `IMP-${dateKey(now).replaceAll("-", "")}-${String(
    batchSeq
  ).padStart(3, "0")}`;
  while ((state.importBatches || []).some((batch) => batch.id === batchId)) {
    batchSeq += 1;
    batchId = `IMP-${dateKey(now).replaceAll("-", "")}-${String(
      batchSeq
    ).padStart(3, "0")}`;
  }
  const payload = selected.map((t) => ({
    id: t.id,
    transactionDate: t.transactionDate,
    transactionTime: t.transactionTime || "",
    createdAt: t.createdAt || localIsoFromDate(t.transactionDate, t.transactionTime || "00:00"),
    inputAt: now.toISOString(),
    source: "import",
    note: t.note || "",
    payment: t.payment,
    status: "BERHASIL",
    sessionId: t.sessionId || null,
    items: (t.items || []).map((item) => ({ ...item })),
    total: t.total,
    importBatch: batchId,
  }));

  const sessionPayload = selectedSessions.map((s) => ({
    id: s.id,
    status: s.status || "closed",
    startedAt: s.startedAt,
    closedAt: s.closedAt || null,
    actorOpen: SESSION_ACTOR,
    actorClose: SESSION_ACTOR,
    note: s.note || "",
    source: "import-historical",
    operationalDate: s.operationalDate || dateKey(s.startedAt),
    lastEditedAt: null,
    editLog: [
      {
        at: now.toISOString(),
        actor: SESSION_ACTOR,
        action: "import-historical-session",
        batchId,
        sourceSheet: s.sheetName || "",
        sourceRow: s.rowNumber || null,
      },
    ],
    importBatch: batchId,
  }));
  const skippedExistingIds = (importPreview.transactions || [])
    .filter((t) =>
      state.transactions.some(
        (ex) =>
          String(ex.id).trim().toLowerCase() ===
          String(t.id).trim().toLowerCase()
      )
    )
    .map((t) => t.id);
  const batch = {
    id: batchId,
    fileName: importPreview.fileName,
    hash: importPreview.hash,
    importedAt: now.toISOString(),
    rowCount: importPreview.rowCount,
    validRows: importPreview.validRows.length,
    invalidRows: 0,
    transactionCount: payload.length,
    transactionIds: payload.map((t) => t.id),
    skippedExistingIds,
    conflictIds: conflictGroups.map((c) => c.id),
    sessionCount: sessionPayload.length,
    sessionIds: sessionPayload.map((s) => s.id),
    sessionSheetName: importPreview.sessionSheetName || "",
    transactionSheetName: importPreview.transactionSheetName || "",
  };
  const txSnapshot = state.transactions.slice();
  const batchSnapshot = (state.importBatches || []).slice();
  const sessionSnapshot = (state.sessions || []).slice();
  state.transactions.push(...payload);
  state.sessions.push(...sessionPayload);
  state.importBatches.push(batch);
  if (!persistState()) {
    // Rollback penuh: jangan tinggalkan data setengah tersimpan.
    state.transactions = txSnapshot;
    state.sessions = sessionSnapshot;
    state.importBatches = batchSnapshot;
    importBusy = false;
    updateImportControls();
    alert(
      "Import gagal disimpan ke perangkat. Tidak ada data yang ditulis. Unduh Backup JSON lalu periksa ruang penyimpanan browser."
    );
    return;
  }

  importBusy = false;
  importPreview = null;
  $("import-file").value = "";
  $("skip-duplicates-wrap").hidden = true;
  $("skip-duplicates").checked = false;
  $("import-actions").hidden = true;
  $(
    "import-preview"
  ).innerHTML = `<div class="success-box"><strong>Import berhasil.</strong><br>${sessionPayload.length ? `${sessionPayload.length} sesi historis dibuat. ` : ""}${payload.length} transaksi baru disimpan dalam batch <strong>${escapeHtml(batchId)}</strong>. ${summary.existingCount ? `${summary.existingCount} ID transaksi yang sudah ada dilewati.` : "Tidak ada ID transaksi duplikat."} ${conflictGroups.length ? `${conflictGroups.length} ID konflik waktu dikecualikan.` : ""} ${summary.unmappedCount ? `${summary.unmappedCount} transaksi disimpan tanpa sesi.` : ""} Tidak ada transaksi lama yang diubah atau ditimpa.</div>`;
  setImportStatus(
    `Berhasil menyimpan ${sessionPayload.length} sesi historis dan ${payload.length} transaksi baru. ${summary.existingCount} ID transaksi sudah ada dilewati. ${conflictGroups.length} ID konflik waktu dikecualikan. Batch ${batchId} tercatat.`,
    "success"
  );
  saveState();
  toast(`${sessionPayload.length ? `${sessionPayload.length} sesi & ` : ""}${payload.length} transaksi berhasil diimpor`);
};

function renderImportBatches() {
  if (!$("import-batches")) return;
  const batches = [...(state.importBatches || [])].sort(
    (a, b) => new Date(b.importedAt) - new Date(a.importedAt)
  );
  $("import-batches").innerHTML = batches.length
    ? `<table><thead><tr><th>BATCH</th><th>FILE</th><th>WAKTU IMPORT</th><th>HASH</th><th>TRANSAKSI</th><th>BARIS</th></tr></thead><tbody>${batches
        .map(
          (batch) =>
            `<tr><td><strong>${escapeHtml(
              batch.id
            )}</strong></td><td>${escapeHtml(
              batch.fileName
            )}</td><td>${formatDateTime(
              batch.importedAt
            )}</td><td><code>${escapeHtml(
              String(batch.hash).slice(0, 12)
            )}…</code></td><td>${batch.transactionCount}</td><td>${
              batch.rowCount
            }</td></tr>`
        )
        .join("")}</tbody></table>`
    : '<div class="empty-table">Belum ada batch import. Import yang berhasil akan tercatat di sini.</div>';
}

/* ---------- Apriori (analisis) ---------- */
/**
 * Satu transaksi = satu ID transaksi asli. Jika sebuah ID muncul pada beberapa
 * baris item, item-itemnya digabung menjadi satu kelompok transaksi.
 */
function groupTransactionsById(sourceTransactions) {
  const grouped = new Map();
  (sourceTransactions || []).forEach((t) => {
    if (!t) return;
    const id = String(t.id || "").trim();
    if (!id) return;
    const group = grouped.get(id) || { id, source: t, items: [] };
    (t.items || []).forEach((item) => group.items.push(item));
    grouped.set(id, group);
  });
  return [...grouped.values()];
}

function getAprioriTransactions(sourceTransactions) {
  return groupTransactionsById(sourceTransactions)
    .map((group) => {
      const labels = [];
      const seen = new Set();
      group.items.forEach((item) => {
        const label = aprioriItemLabel(item);
        const key = normalizeName(label);
        if (!key || seen.has(key)) return;
        seen.add(key);
        labels.push(label);
      });
      return {
        id: group.id,
        items: labels.sort((a, b) => a.localeCompare(b, "id")),
      };
    })
    .filter((t) => t.items.length > 0);
}

function combinations(arr, k) {
  const out = [];
  function walk(start, combo) {
    if (combo.length === k) {
      out.push(combo.slice());
      return;
    }
    for (let i = start; i < arr.length; i++) {
      combo.push(arr[i]);
      walk(i + 1, combo);
      combo.pop();
    }
  }
  walk(0, []);
  return out;
}

function keyOf(items) {
  return items
    .slice()
    .sort((a, b) => a.localeCompare(b, "id"))
    .join("||");
}

function computeApriori(transactions, minSupportPct, minConfidencePct) {
  const n = transactions.length;
  if (!n)
    return { n, itemsets: [], rules: [], minSupportPct, minConfidencePct };
  const minSupport = Math.max(0, Math.min(1, minSupportPct / 100));
  const minConfidence = Math.max(0, Math.min(1, minConfidencePct / 100));

  // 1-itemsets
  const count1 = new Map();
  transactions.forEach((t) =>
    t.items.forEach((item) => count1.set(item, (count1.get(item) || 0) + 1))
  );
  let current = [...count1.entries()]
    .filter(([, c]) => c / n >= minSupport)
    .map(([item, c]) => ({ items: [item], count: c, support: c / n }));
  const allItemsets = [];
  let k = 1;
  while (current.length) {
    current.forEach((it) => allItemsets.push({ ...it, k }));
    k += 1;
    // generate candidates
    const prev = current.map((it) => it.items);
    const candidates = new Map();
    if (k === 2) {
      for (let i = 0; i < prev.length; i++)
        for (let j = i + 1; j < prev.length; j++) {
          const items = [prev[i][0], prev[j][0]].sort((a, b) =>
            a.localeCompare(b, "id")
          );
          candidates.set(keyOf(items), items);
        }
    } else {
      for (let i = 0; i < prev.length; i++) {
        for (let j = i + 1; j < prev.length; j++) {
          const a = prev[i],
            b = prev[j];
          const samePrefix = a.slice(0, k - 2).every((v, idx) => v === b[idx]);
          if (!samePrefix) continue;
          const items = [...new Set([...a, ...b])].sort((x, y) =>
            x.localeCompare(y, "id")
          );
          if (items.length !== k) continue;
          // prune: all (k-1)-subsets must be frequent
          const allSubsetsFrequent = combinations(items, k - 1).every((sub) =>
            prev.some((p) => keyOf(p) === keyOf(sub))
          );
          if (allSubsetsFrequent) candidates.set(keyOf(items), items);
        }
      }
    }
    const next = [];
    candidates.forEach((items) => {
      let count = 0;
      transactions.forEach((t) => {
        if (items.every((it) => t.items.includes(it))) count += 1;
      });
      const support = count / n;
      if (support >= minSupport) next.push({ items, count, support });
    });
    current = next.sort((a, b) => keyOf(a.items).localeCompare(keyOf(b.items)));
    if (k > 5) break; // safety bound for browser
  }

  const supportMap = new Map(
    allItemsets.map((it) => [keyOf(it.items), it.support])
  );
  const rules = [];
  allItemsets
    .filter((it) => it.items.length >= 2)
    .forEach((it) => {
      const items = it.items;
      // non-empty proper subsets
      const totalSubsets = (1 << items.length) - 2;
      for (let mask = 1; mask <= totalSubsets; mask++) {
        const antecedent = [];
        const consequent = [];
        items.forEach((item, idx) =>
          ((mask >> idx) & 1 ? antecedent : consequent).push(item)
        );
        if (!antecedent.length || !consequent.length) continue;
        const supportA = supportMap.get(keyOf(antecedent));
        const supportC = supportMap.get(keyOf(consequent));
        if (!supportA || !supportC) continue;
        const confidence = it.support / supportA;
        if (confidence + 1e-9 < minConfidence) continue;
        const lift = confidence / supportC;
        rules.push({
          antecedent,
          consequent,
          support: it.support,
          confidence,
          lift,
          count: it.count,
          n,
        });
      }
    });
  rules.sort(
    (a, b) =>
      b.lift - a.lift ||
      b.confidence - a.confidence ||
      b.support - a.support ||
      keyOf(a.antecedent).localeCompare(keyOf(b.antecedent))
  );

  return {
    n,
    itemsets: allItemsets.sort(
      (a, b) =>
        b.k - a.k ||
        b.support - a.support ||
        keyOf(a.items).localeCompare(keyOf(b.items))
    ),
    rules,
    minSupportPct,
    minConfidencePct,
  };
}

function renderAprioriAnalysis(sourceTransactions) {
  const tx = getAprioriTransactions(
    sourceTransactions || filteredTransactions()
  );
  const meta = $("apriori-meta");
  if (meta) meta.textContent = `${tx.length} transaksi valid`;
  const minSupport = Number(
    $("apriori-min-support") ? $("apriori-min-support").value : 20
  );
  const minConfidence = Number(
    $("apriori-min-confidence") ? $("apriori-min-confidence").value : 50
  );
  const result = computeApriori(
    tx,
    Number.isFinite(minSupport) ? minSupport : 20,
    Number.isFinite(minConfidence) ? minConfidence : 50
  );
  const summary = $("apriori-summary");
  if (summary) {
    summary.className =
      "hint-box " + (result.rules.length ? "success" : "warn");
    summary.innerHTML = `<strong>Ringkasan:</strong> ${result.n} transaksi dianalisis (ID unik, item unik per transaksi). Frequent itemset: ${result.itemsets.length}. Rules lolos threshold: ${result.rules.length}. <br><small>Support(A)=transaksi mengandung A / total transaksi. Confidence(A→B)=Support(A∪B)/Support(A). Lift=Confidence(A→B)/Support(B).</small>`;
  }
  const itemsetsEl = $("apriori-itemsets");
  if (itemsetsEl) {
    itemsetsEl.innerHTML = result.itemsets.length
      ? `<table><thead><tr><th>ITEMSET</th><th>UKURAN</th><th>COUNT</th><th>SUPPORT</th></tr></thead><tbody>${result.itemsets
          .slice(0, 50)
          .map(
            (it) =>
              `<tr><td>${escapeHtml(it.items.join(", "))}</td><td>${
                it.k
              }</td><td>${it.count}/${result.n}</td><td>${(
                it.support * 100
              ).toFixed(2)}%</td></tr>`
          )
          .join("")}</tbody></table>`
      : '<div class="empty-table">Belum ada frequent itemset pada threshold ini.</div>';
  }
  const rulesEl = $("apriori-rules");
  if (rulesEl) {
    rulesEl.innerHTML = result.rules.length
      ? `<table><thead><tr><th>RULE</th><th>SUPPORT</th><th>CONFIDENCE</th><th>LIFT</th></tr></thead><tbody>${result.rules
          .slice(0, 50)
          .map(
            (r) =>
              `<tr><td>${escapeHtml(r.antecedent.join(", "))} → ${escapeHtml(
                r.consequent.join(", ")
              )}</td><td>${(r.support * 100).toFixed(2)}%</td><td>${(
                r.confidence * 100
              ).toFixed(2)}%</td><td>${r.lift.toFixed(3)}</td></tr>`
          )
          .join("")}</tbody></table>`
      : '<div class="empty-table">Belum ada rule yang lolos threshold.</div>';
  }
}

/* ---------- Laporan penjualan, Apriori, backup ---------- */

function aprioriItemLabel(item) {
  const variant = itemVariantText(item).replace(/^ \(/, "").replace(/\)$/, "");
  return variant ? `${item.name} (${variant})` : item.name;
}

function addDaysKey(dateKeyValue, days) {
  const [y, m, d] = String(dateKeyValue).split("-").map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  dt.setDate(dt.getDate() + days);
  return dateKey(dt);
}

function getReportPeriodRange(period = $("report-period") ? $("report-period").value : "all") {
  const today = dateKey(new Date());
  if (period === "today") return { from: today, to: today };
  if (period === "yesterday") {
    const y = addDaysKey(today, -1);
    return { from: y, to: y };
  }
  if (period === "last7") return { from: addDaysKey(today, -6), to: today };
  if (period === "this_month") {
    const d = new Date();
    const from = dateKey(new Date(d.getFullYear(), d.getMonth(), 1));
    const to = dateKey(new Date(d.getFullYear(), d.getMonth() + 1, 0));
    return { from, to };
  }
  if (period === "all") return null;
  if (period === "daily") {
    const day = $("report-date")?.value || today;
    return { from: day, to: day };
  }
  if (period === "monthly") {
    const month = $("report-month")?.value || today.slice(0, 7);
    const [y, m] = month.split("-").map(Number);
    if (!y || !m) return null;
    return {
      from: dateKey(new Date(y, m - 1, 1)),
      to: dateKey(new Date(y, m, 0)),
    };
  }
  if (period === "yearly") {
    const y = Number($("report-year")?.value);
    if (!Number.isFinite(y)) return null;
    return { from: `${String(y).padStart(4, "0")}-01-01`, to: `${String(y).padStart(4, "0")}-12-31` };
  }
  if (period === "range") {
    return { from: $("report-from")?.value || "", to: $("report-to")?.value || "" };
  }
  return null;
}

function isReportRangeInvalid() {
  const period = $("report-period") ? $("report-period").value : "all";
  if (period !== "range") return false;
  const from = $("report-from")?.value || "";
  const to = $("report-to")?.value || "";
  return !!(from && to && from > to);
}

function updateReportPeriodFields() {
  if (!$("report-period")) return;
  const period = $("report-period").value;
  const usesDate = period === "daily";
  const usesMonth = period === "monthly";
  const usesYear = period === "yearly";
  const usesRange = period === "range";
  $("report-date-wrap").hidden = !usesDate;
  $("report-month-wrap").hidden = !usesMonth;
  $("report-year-wrap").hidden = !usesYear;
  $("report-from-wrap").hidden = !usesRange;
  $("report-to-wrap").hidden = !usesRange;
  const today = dateKey(new Date());
  if (!$("report-date").value) $("report-date").value = today;
  if (!$("report-month").value) $("report-month").value = today.slice(0, 7);
  if (!$("report-year").value) $("report-year").value = new Date().getFullYear();
  if (!$("report-from").value) $("report-from").value = today;
  if (!$("report-to").value) $("report-to").value = today;

  const hint = $("report-period-hint");
  if (hint) {
    const invalid = isReportRangeInvalid();
    hint.hidden = !invalid;
    hint.textContent = invalid ? "Rentang tanggal tidak valid: tanggal awal tidak boleh melebihi tanggal akhir." : "";
  }
}

function filteredTransactions() {
  const period = $("report-period").value;
  const dayFilter = $("report-date").value;
  const monthFilter = $("report-month").value;
  const yearFilter = Number($("report-year").value);
  const from = $("report-from").value;
  const to = $("report-to").value;
  const payment = $("report-payment").value;
  const source = $("report-source").value;
  const sessionFilter = $("report-session")
    ? $("report-session").value
    : "Semua";
  const presetRange = getReportPeriodRange(period);
  const invalidRange = isReportRangeInvalid();

  return activeTransactions()
    .filter((t) => {
      const opDay = getTransactionOperationalDateKey(t);
      const noSession = isNoSessionTransaction(t);
      const orphan = isOrphanTransaction(t);

      // Filter sesi
      if (sessionFilter === "__NO_SESSION__") {
        if (!noSession) return false;
      } else if (sessionFilter === "__ORPHAN__") {
        if (!orphan) return false;
      } else if (sessionFilter !== "Semua") {
        if (t.sessionId !== sessionFilter) return false;
      } else {
        // "Semua Sesi" (default laporan operasional): hanya transaksi dengan tanggal operasional yang valid.
        // Transaksi tanpa sesi / orphan tetap tersedia lewat filter khusus dan tidak dicampur ke total operasional.
        if (!opDay) return false;
      }

      // Filter periode berdasarkan TANGGAL OPERASIONAL (startedAt sesi), bukan tanggal transaksi.
      // Pengecualian: tampilan khusus Tanpa Sesi / Orphan tidak punya tanggal operasional yang bisa dipastikan,
      // jadi filter periode operasional tidak diterapkan agar data tetap bisa ditinjau.
      const applyOperationalPeriod = sessionFilter !== "__NO_SESSION__" && sessionFilter !== "__ORPHAN__";
      if (applyOperationalPeriod) {
        if (!opDay) return false;
        if (period === "daily" && opDay !== dayFilter) return false;
        if (period === "monthly" && (!monthFilter || opDay.slice(0, 7) !== monthFilter)) return false;
        if (period === "yearly" && (!Number.isFinite(yearFilter) || opDay.slice(0, 4) !== String(yearFilter))) return false;
        if (period === "range") {
          if (invalidRange) return false;
          if (from && opDay < from) return false;
          if (to && opDay > to) return false;
        }
        // Preset periode (Hari Ini/Kemarin/7 Hari Terakhir/Bulan Ini) memakai rentang tanggal lokal operasional.
        if (["today", "yesterday", "last7", "this_month"].includes(period) && presetRange) {
          if (presetRange.from && opDay < presetRange.from) return false;
          if (presetRange.to && opDay > presetRange.to) return false;
        }
      }

      if (payment !== "Semua" && t.payment !== payment) return false;
      if (source !== "Semua" && transactionSource(t) !== source) return false;
      return true;
    })
    .sort(
      (a, b) =>
        transactionTimestamp(b) - transactionTimestamp(a) ||
        String(b.id).localeCompare(String(a.id))
    );
}

function flattenSales(transactions) {
  return transactions.flatMap((t) =>
    (t.items || []).map((i) => {
      const qtyValue = i.qty != null ? i.qty : i.quantity;
      const qty = Number(qtyValue) || 0;
      const price = Number(i.price) || 0;
      const subtotalValue =
        i.subtotal != null ? Number(i.subtotal) : price * qty;
      const opDate = getTransactionOperationalDateKey(t);
      return {
        _timestamp: transactionTimestamp(t),
        "Tanggal Operasional": opDate || "",
        "Tanggal Transaksi": transactionDate(t),
        "Waktu Transaksi": transactionTime(t) || "-",
        "Tanggal Input": formatDateTime(transactionInputAt(t)),
        "ID Transaksi": t.id,
        "Nama Menu": i.name || "",
        Kategori: i.category || "",
        Size: i.size || "",
        Suhu: i.temp || i.temperature || "",
        Jumlah: qty,
        Harga: price,
        Subtotal: Number.isFinite(subtotalValue) ? subtotalValue : price * qty,
        "Metode Pembayaran": t.payment || "",
        Sumber: sourceLabel(transactionSource(t)),
        Sesi: t.sessionId || "Tanpa sesi",
        Catatan: t.note || "",
      };
    })
  );
}

function aprioriRows(transactions) {
  return groupTransactionsById(transactions).map((group) => {
    const t = group.source;
    const items = [];
    const seen = new Set();
    group.items.forEach((item) => {
      const label = aprioriItemLabel(item);
      if (!seen.has(label)) {
        seen.add(label);
        items.push(label);
      }
    });
    return {
      "Tanggal Operasional": getTransactionOperationalDateKey(t) || (isNoSessionTransaction(t) ? "Tanpa sesi" : isOrphanTransaction(t) ? "Sesi tidak ditemukan" : ""),
      "Tanggal Transaksi": transactionDate(t),
      "ID Transaksi": group.id,
      "Sesi": t.sessionId || "Tanpa sesi",
      Itemset: items.join(", "),
      "Jumlah Item Unik": items.length,
      "Total Kuantitas": group.items.reduce(
        (sum, item) => sum + (Number(item.qty) || 0),
        0
      ),
      "Total Pembayaran": Number(t.total) || 0,
      "Metode Pembayaran": t.payment || "",
      Sumber: sourceLabel(transactionSource(t)),
    };
  });
}

function editSessionNote(sessionId) {
  const sess = (state.sessions || []).find((s) => s.id === sessionId);
  if (!sess) return;
  const next = prompt(`Catatan/koreksi untuk sesi ${sess.id} (dicatat di log):`, sess.note || "");
  if (next == null) return;
  const trimmed = String(next).trim();
  const before = sess.note || "";
  if (trimmed === before) return;
  sess.note = trimmed;
  sess.lastEditedAt = new Date().toISOString();
  sess.editLog = Array.isArray(sess.editLog) ? sess.editLog : [];
  sess.editLog.push({ at: sess.lastEditedAt, actor: SESSION_ACTOR, action: "edit-note", before, after: trimmed });
  saveState();
  renderSessionPanel();
  renderSessionReport();
  toast(`Catatan sesi ${sess.id} diperbarui`);
}

/* ---------- Edit transaksi ---------- */

function resolveEditItemMenu(item) {
  if (!item) return null;
  if (item.menuId) {
    const byId = state.menus.find((m) => m.id === item.menuId);
    if (byId) return byId;
  }
  return (
    state.menus.find(
      (m) => m.name === item.name && m.category === item.category
    ) ||
    state.menus.find((m) => m.name === item.name) ||
    null
  );
}

function storedItemVariantKey(item) {
  if (item && item.key && VARIANT_META[item.key]) return item.key;
  const size = item ? item.size : "";
  const temp = item ? item.temp || item.temperature : "";
  const found = VARIANT_KEYS.find(
    (key) => VARIANT_META[key].size === size && VARIANT_META[key].temp === temp
  );
  return found || "";
}

function editLineVariantLabel(line) {
  if (line.key && VARIANT_META[line.key]) return VARIANT_META[line.key].label;
  if (line.size || line.temp)
    return `${line.size || "—"}/${line.temp || "—"}`;
  return "Tanpa varian";
}

function makeEditItemFromTransactionItem(item) {
  const menu = resolveEditItemMenu(item);
  const qtyValue = item.qty != null ? item.qty : item.quantity;
  const storedPrice = Number(item.price) || 0;
  const key = storedItemVariantKey(item);
  return {
    menuId: menu ? menu.id : "__stored__",
    name: item.name || (menu ? menu.name : ""),
    category: item.category || (menu ? menu.category : ""),
    type: menu ? menu.type : item.size || item.temp ? "beverage" : "food",
    key,
    size: item.size || "",
    temp: item.temp || item.temperature || "",
    qty: Math.max(1, Math.floor(Number(qtyValue) || 1)),
    price: storedPrice,
    storedPrice,
    priceMode: "stored",
  };
}

function makeBlankEditItem() {
  const menus = [...state.menus].sort((a, b) =>
    a.name.localeCompare(b.name, "id")
  );
  const menu = menus[0];
  if (!menu) return null;
  if (menu.type === "food") {
    const price = positiveNumber(menu.price) || 0;
    return {
      menuId: menu.id,
      name: menu.name,
      category: menu.category,
      type: "food",
      key: "FOOD",
      size: "",
      temp: "",
      qty: 1,
      price,
      storedPrice: 0,
      priceMode: "catalog",
    };
  }
  const variant = activeVariants(menu)[0];
  return {
    menuId: menu.id,
    name: menu.name,
    category: menu.category,
    type: "beverage",
    key: variant ? variant.key : "",
    size: variant ? variant.size : "",
    temp: variant ? variant.temp : "",
    qty: 1,
    price: variant ? variant.price : 0,
    storedPrice: 0,
    priceMode: "catalog",
  };
}

function editMenuOptions(line) {
  const menus = [...state.menus].sort((a, b) =>
    a.name.localeCompare(b.name, "id")
  );
  const hasCatalog = menus.some((m) => m.id === line.menuId);
  const options = [];
  if (!hasCatalog) {
    options.push(
      `<option value="__stored__" selected>${escapeHtml(
        line.name || "Item tersimpan"
      )} — item tersimpan</option>`
    );
  }
  menus.forEach((menu) => {
    options.push(
      `<option value="${escapeHtml(menu.id)}" ${
        menu.id === line.menuId ? "selected" : ""
      }>${escapeHtml(menu.name)} — ${escapeHtml(menu.category)}${
        isMenuActive(menu) ? "" : " (Nonaktif)"
      }</option>`
    );
  });
  return options.join("");
}

function editVariantOptions(line) {
  const menu = state.menus.find((m) => m.id === line.menuId);
  if (!menu) {
    return `<option value="__stored__" selected>${escapeHtml(
      editLineVariantLabel(line)
    )} — ${money(line.price)} (tersimpan)</option>`;
  }
  if (menu.type === "food") {
    const catalog = positiveNumber(menu.price) || 0;
    if (line.priceMode === "stored" && catalog !== line.price) {
      return `<option value="__stored__" selected>Harga tersimpan — ${money(
        line.price
      )}</option><option value="FOOD">Harga katalog — ${money(catalog)}</option>`;
    }
    return `<option value="FOOD" selected>Harga katalog — ${money(
      catalog
    )}</option>`;
  }
  const variants = activeVariants(menu);
  const activeMatch = variants.some((v) => v.key === line.key);
  const needsStored = !activeMatch || line.priceMode === "stored";
  const options = [];
  if (needsStored) {
    options.push(
      `<option value="__stored__" selected>Harga tersimpan (${escapeHtml(
        editLineVariantLabel(line)
      )}) — ${money(line.price)}</option>`
    );
  }
  variants.forEach((variant) => {
    options.push(
      `<option value="${variant.key}" ${
        !needsStored && line.key === variant.key ? "selected" : ""
      }>${escapeHtml(variant.label)} — ${money(variant.price)}</option>`
    );
  });
  if (!options.length) {
    options.push(
      `<option value="__stored__" selected>Tanpa varian aktif — ${money(
        line.price
      )} (tersimpan)</option>`
    );
  }
  return options.join("");
}

function recalcEditingTotal() {
  return editingItems.reduce(
    (sum, line) => sum + (Number(line.price) || 0) * (Number(line.qty) || 0),
    0
  );
}

function updateEditTotalDisplay() {
  const totalEl = $("edit-tx-total");
  if (totalEl) totalEl.textContent = money(recalcEditingTotal());
}

function renderEditTransactionItems() {
  const container = $("edit-tx-items");
  if (!container) return;
  container.innerHTML = editingItems.length
    ? editingItems
        .map(
          (line, index) => `<div class="edit-item-row" data-edit-row="${index}">
            <label>Menu<select data-edit-menu="${index}">${editMenuOptions(
            line
          )}</select></label>
            <label>Varian / harga<select data-edit-variant="${index}">${editVariantOptions(
            line
          )}</select></label>
            <label>Qty<input type="number" min="1" step="1" value="${
              line.qty
            }" data-edit-qty="${index}"></label>
            <div class="edit-item-price">Harga<strong>${money(line.price)}${
            line.priceMode === "stored"
              ? ' <small class="bt-session-note">tersimpan</small>'
              : ""
          }</strong></div>
            <div class="edit-item-subtotal">Subtotal<strong data-edit-subtotal="${index}">${money(
            (Number(line.price) || 0) * (Number(line.qty) || 0)
          )}</strong></div>
            <button type="button" class="danger-btn" data-edit-remove="${index}">Hapus</button>
          </div>`
        )
        .join("")
    : '<div class="edit-empty">Belum ada item. Klik “Tambah Item” untuk menambahkan menu.</div>';
  updateEditTotalDisplay();
}

function renderEditTransactionMeta(t) {
  const meta = $("edit-tx-meta");
  if (!meta) return;
  const sess = t.sessionId ? sessionById(t.sessionId) : null;
  const opDate = sess ? sessionStartDay(sess) : "";
  const statusText =
    t.status === "DIBATALKAN" ? "Dibatalkan" : "Berhasil";
  const rows = [
    ["ID Transaksi", t.id],
    [
      "Tanggal / Waktu Transaksi",
      `${dateText(transactionDate(t))}${
        transactionTime(t) ? ` · ${transactionTime(t)}` : ""
      }`,
    ],
    ["Tanggal Operasional", opDate ? dateText(opDate) : "Tanpa sesi"],
    ["Sesi", t.sessionId || "Tanpa sesi"],
    ["Sumber", sourceLabel(transactionSource(t))],
    ["Status", statusText],
    ["Total saat ini", money(t.total)],
  ];
  meta.innerHTML = rows
    .map(
      ([label, value]) =>
        `<div><span>${escapeHtml(label)}</span><strong>${escapeHtml(
          value
        )}</strong></div>`
    )
    .join("");
}

function openEditTransaction(id) {
  const t = state.transactions.find((x) => x.id === id);
  if (!t) {
    toast("Transaksi tidak ditemukan");
    return;
  }
  if (t.status === "DIBATALKAN") {
    alert("Transaksi yang sudah dibatalkan tidak dapat diedit.");
    return;
  }
  editingTransactionId = t.id;
  editingItems = (t.items || []).map((item) =>
    makeEditItemFromTransactionItem(item)
  );
  renderEditTransactionMeta(t);
  const paymentEl = $("edit-tx-payment");
  if (paymentEl) paymentEl.value = t.payment === "QRIS" ? "QRIS" : "Cash";
  const reasonEl = $("edit-tx-reason");
  if (reasonEl) reasonEl.value = "";
  const noteEl = $("edit-tx-note");
  if (noteEl) noteEl.value = t.note || "";
  const errorEl = $("edit-tx-error");
  if (errorEl) {
    errorEl.hidden = true;
    errorEl.textContent = "";
  }
  renderEditTransactionItems();
  $("edit-transaction-dialog").showModal();
}

function showEditError(message) {
  const el = $("edit-tx-error");
  if (!el) return;
  el.hidden = false;
  el.textContent = message;
}

function submitEditTransaction(event) {
  event.preventDefault();
  const t = state.transactions.find(
    (x) => x.id === editingTransactionId
  );
  if (!t) {
    $("edit-transaction-dialog").close();
    toast("Transaksi tidak ditemukan");
    return;
  }
  if (!editingItems.length) {
    showEditError("Minimal harus ada satu item dalam transaksi.");
    return;
  }
  const newItems = [];
  for (let index = 0; index < editingItems.length; index += 1) {
    const line = editingItems[index];
    const menu = state.menus.find((m) => m.id === line.menuId) || null;
    const qty = Math.floor(Number(line.qty));
    const price = Number(line.price);
    if (!Number.isFinite(qty) || qty < 1) {
      showEditError(`Qty item #${index + 1} minimal 1.`);
      return;
    }
    if (!Number.isFinite(price) || price < 0) {
      showEditError(`Harga item #${index + 1} tidak valid.`);
      return;
    }
    if (!menu && !String(line.name || "").trim()) {
      showEditError(`Item #${index + 1} tidak memiliki nama menu.`);
      return;
    }
    newItems.push({
      menuId: menu ? menu.id : null,
      name: menu ? menu.name : line.name,
      category: menu ? menu.category : line.category,
      type: menu ? menu.type : line.type,
      size: menu && menu.type === "food" ? "" : line.size || "",
      temp: menu && menu.type === "food" ? "" : line.temp || "",
      price,
      qty,
      subtotal: price * qty,
    });
  }

  const payment = $("edit-tx-payment").value === "QRIS" ? "QRIS" : "Cash";
  const note = $("edit-tx-note").value.trim();
  const reason = $("edit-tx-reason").value.trim();
  const total = newItems.reduce((sum, item) => sum + item.subtotal, 0);

  const before = {
    payment: t.payment || "",
    note: t.note || "",
    total: Number(t.total) || 0,
    items: (t.items || []).map((item) => ({ ...item })),
  };
  const after = {
    payment,
    note,
    total,
    items: newItems.map((item) => ({ ...item })),
  };

  t.payment = payment;
  t.note = note;
  t.items = newItems;
  t.total = total;
  const at = new Date().toISOString();
  t.lastEditedAt = at;
  t.editLog = Array.isArray(t.editLog) ? t.editLog : [];
  t.editLog.push({
    at,
    actor: SESSION_ACTOR,
    action: "edit-transaction",
    reason,
    before,
    after,
  });

  if (!saveState()) return;
  $("edit-transaction-dialog").close();
  editingTransactionId = null;
  editingItems = [];
  toast(`Transaksi ${t.id} diperbarui`);
}

function editLogSnapshotText(snapshot) {
  if (snapshot == null) return "—";
  if (typeof snapshot === "string") return snapshot;
  if (typeof snapshot !== "object") return String(snapshot);
  const parts = [];
  if (snapshot.payment != null)
    parts.push(`Pembayaran ${snapshot.payment || "—"}`);
  if (Array.isArray(snapshot.items)) {
    parts.push(
      snapshot.items
        .map(
          (item) =>
            `${item.name || "Menu"}${itemVariantText(item)} x${
              Number(item.qty) || 0
            }`
        )
        .join(", ") || "Tanpa item"
    );
  }
  if (snapshot.total != null) parts.push(`Total ${money(snapshot.total)}`);
  if (snapshot.note) parts.push(`Catatan: ${snapshot.note}`);
  return parts.join(" · ");
}

function showTransactionLog(id) {
  const t = state.transactions.find((x) => x.id === id);
  const content = $("edit-log-content");
  if (!content) return;
  if (!t) {
    toast("Transaksi tidak ditemukan");
    return;
  }
  const log = Array.isArray(t.editLog) ? t.editLog : [];
  content.innerHTML = log.length
    ? `<div class="summary-grid">
        <div><span>ID transaksi</span><strong>${escapeHtml(t.id)}</strong></div>
        <div><span>Total saat ini</span><strong>${money(t.total)}</strong></div>
        <div><span>Terakhir diedit</span><strong>${formatDateTime(
          t.lastEditedAt
        )}</strong></div>
        <div><span>Jumlah perubahan</span><strong>${log.length}</strong></div>
      </div>
      <div class="edit-items" style="margin-top:10px">${log
        .slice()
        .reverse()
        .map((entry) => {
          const actionLabel =
            entry.action === "edit-transaction"
              ? "Edit transaksi"
              : entry.action || "Perubahan";
          return `<div class="log-entry">
            <div class="log-entry-head"><strong>${escapeHtml(
              actionLabel
            )}</strong><span>${formatDateTime(entry.at)} · ${escapeHtml(
            entry.actor || SESSION_ACTOR
          )}</span></div>
            ${
              entry.reason
                ? `<p><strong>Alasan:</strong> ${escapeHtml(entry.reason)}</p>`
                : ""
            }
            <p class="log-before">Sebelum: ${escapeHtml(
              editLogSnapshotText(entry.before)
            )}</p>
            <p class="log-after">Sesudah: ${escapeHtml(
              editLogSnapshotText(entry.after)
            )}</p>
          </div>`;
        })
        .join("")}</div>`
    : '<div class="hint-box">Belum ada perubahan pada transaksi ini.</div>';
  $("edit-log-dialog").showModal();
}

const editItemsContainer = $("edit-tx-items");
if (editItemsContainer) {
  editItemsContainer.addEventListener("change", (event) => {
    const menuSelect = event.target.closest("[data-edit-menu]");
    const variantSelect = event.target.closest("[data-edit-variant]");
    if (menuSelect) {
      const index = Number(menuSelect.dataset.editMenu);
      const line = editingItems[index];
      if (!line) return;
      if (menuSelect.value === "__stored__") {
        line.menuId = "__stored__";
        line.priceMode = "stored";
        line.price = line.storedPrice;
        renderEditTransactionItems();
        return;
      }
      const menu = state.menus.find((m) => m.id === menuSelect.value);
      if (!menu) return;
      line.menuId = menu.id;
      line.name = menu.name;
      line.category = menu.category;
      line.type = menu.type;
      if (menu.type === "food") {
        line.key = "FOOD";
        line.size = "";
        line.temp = "";
        line.price = positiveNumber(menu.price) || 0;
      } else {
        const variant = activeVariants(menu)[0];
        if (variant) {
          line.key = variant.key;
          line.size = variant.size;
          line.temp = variant.temp;
          line.price = variant.price;
        } else {
          line.key = "";
          line.size = "";
          line.temp = "";
          line.price = 0;
        }
      }
      line.priceMode = "catalog";
      renderEditTransactionItems();
      return;
    }
    if (variantSelect) {
      const index = Number(variantSelect.dataset.editVariant);
      const line = editingItems[index];
      if (!line) return;
      if (variantSelect.value === "__stored__") {
        line.priceMode = "stored";
        line.price = line.storedPrice;
      } else if (variantSelect.value === "FOOD") {
        const menu = state.menus.find((m) => m.id === line.menuId);
        line.key = "FOOD";
        line.size = "";
        line.temp = "";
        line.price = menu ? positiveNumber(menu.price) || 0 : line.price;
        line.priceMode = "catalog";
      } else if (VARIANT_META[variantSelect.value]) {
        const menu = state.menus.find((m) => m.id === line.menuId);
        const key = variantSelect.value;
        line.key = key;
        line.size = VARIANT_META[key].size;
        line.temp = VARIANT_META[key].temp;
        line.price =
          menu && menu.variants && menu.variants[key]
            ? positiveNumber(menu.variants[key].price) || 0
            : line.price;
        line.priceMode = "catalog";
      }
      renderEditTransactionItems();
    }
  });

  editItemsContainer.addEventListener("input", (event) => {
    const qtyInput = event.target.closest("[data-edit-qty]");
    if (!qtyInput) return;
    const index = Number(qtyInput.dataset.editQty);
    const line = editingItems[index];
    if (!line) return;
    const qty = Math.max(0, Math.floor(Number(qtyInput.value) || 0));
    line.qty = qty;
    const subtotalEl = editItemsContainer.querySelector(
      `[data-edit-subtotal="${index}"]`
    );
    if (subtotalEl)
      subtotalEl.textContent = money((Number(line.price) || 0) * qty);
    updateEditTotalDisplay();
  });

  editItemsContainer.addEventListener("click", (event) => {
    const removeBtn = event.target.closest("[data-edit-remove]");
    if (!removeBtn) return;
    const index = Number(removeBtn.dataset.editRemove);
    if (!Number.isFinite(index)) return;
    editingItems.splice(index, 1);
    renderEditTransactionItems();
  });
}

const editAddItemBtn = $("edit-tx-add-item");
if (editAddItemBtn) {
  editAddItemBtn.onclick = () => {
    const line = makeBlankEditItem();
    if (!line) {
      toast("Belum ada menu katalog untuk ditambahkan.");
      return;
    }
    editingItems.push(line);
    renderEditTransactionItems();
  };
}

const editTransactionForm = $("edit-transaction-form");
if (editTransactionForm) {
  editTransactionForm.addEventListener("submit", submitEditTransaction);
}

function renderSessionReport(filteredTx) {
  const container = $("session-report");
  if (!container) return;
  const tx = Array.isArray(filteredTx) ? filteredTx : filteredTransactions();
  const sessionFilter = $("report-session") ? $("report-session").value : "Semua";
  const numberMap = sessionNumberMap();
  const sessions = [...(state.sessions || [])].sort(
    (a, b) => new Date(b.startedAt || 0) - new Date(a.startedAt || 0)
  );

  // Ringkasan per sesi dihitung dari transaksi TERFILTER (sumber sama dengan kartu/preview/export/Apriori).
  const summaryBySession = new Map();
  tx.forEach((t) => {
    if (!t.sessionId) return;
    const cur = summaryBySession.get(t.sessionId) || {
      count: 0,
      total: 0,
      cash: 0,
      qris: 0,
    };
    cur.count += 1;
    const total = Number(t.total) || 0;
    cur.total += total;
    if (t.payment === "Cash") cur.cash += total;
    if (t.payment === "QRIS") cur.qris += total;
    summaryBySession.set(t.sessionId, cur);
  });

  const period = $("report-period") ? $("report-period").value : "all";
  const range = getReportPeriodRange(period);
  const invalidRange = isReportRangeInvalid();
  const visibleSessions = sessions.filter((sess) => {
    if (sessionFilter === "__NO_SESSION__" || sessionFilter === "__ORPHAN__") return false;
    if (sessionFilter !== "Semua") return sess.id === sessionFilter;
    // Semua: batasi sesi berdasarkan tanggal operasional (startedAt) sesuai periode laporan.
    if (invalidRange) return false;
    return sessionOverlapsRange(sess, range);
  });

  const summarizeTx = (list) => list.reduce(
    (acc, t) => {
      acc.count += 1;
      const total = Number(t.total) || 0;
      acc.total += total;
      if (t.payment === "Cash") acc.cash += total;
      if (t.payment === "QRIS") acc.qris += total;
      return acc;
    },
    { count: 0, total: 0, cash: 0, qris: 0 }
  );
  // filteredTransactions() sengaja mengecualikan transaksi tanpa sesi/orphan pada filter
  // "Semua Sesi". Ringkasan khusus keduanya tetap dihitung dari transaksi aktif dengan
  // filter pembayaran/sumber yang sama, tanpa memaksa tanggal operasional.
  const paymentFilter = $("report-payment")?.value || "Semua";
  const sourceFilter = $("report-source")?.value || "Semua";
  const auxiliaryTx = activeTransactions().filter((t) => {
    if (paymentFilter !== "Semua" && t.payment !== paymentFilter) return false;
    if (sourceFilter !== "Semua" && transactionSource(t) !== sourceFilter) return false;
    return true;
  });
  const noSessionTx = auxiliaryTx.filter((t) => isNoSessionTransaction(t));
  const noSessionSummary = summarizeTx(noSessionTx);
  const orphanTx = auxiliaryTx.filter((t) => isOrphanTransaction(t));
  const orphanSummary = summarizeTx(orphanTx);

  const rows = visibleSessions.map((sess, index) => {
    const sum = summaryBySession.get(sess.id) || {
      count: 0,
      total: 0,
      cash: 0,
      qris: 0,
    };
    const startMs = sess.startedAt ? new Date(sess.startedAt).getTime() : 0;
    const endMs = sess.closedAt ? new Date(sess.closedAt).getTime() : Date.now();
    const durationMs = startMs ? Math.max(0, endMs - startMs) : 0;
    const opDate = sessionStartDay(sess);
    return {
      no: numberMap.get(sess.id) || index + 1,
      sessionId: sess.id,
      operationalDate: opDate,
      openedAt: sess.startedAt || "",
      closedAt: sess.closedAt || "",
      durationMs,
      count: sum.count,
      total: sum.total,
      cash: sum.cash,
      qris: sum.qris,
      status: sess.status,
      statusLabel: sess.status === "open" ? "Aktif" : "Tutup",
      note: sess.note || "",
      lastEditedAt: sess.lastEditedAt || null,
      isNoSession: false,
      session: sess,
    };
  });

  const showNoSessionRow =
    sessionFilter === "Semua" || sessionFilter === "__NO_SESSION__";
  if (showNoSessionRow) {
    rows.push({
      no: rows.length + 1,
      sessionId: "Tanpa Sesi",
      operationalDate: "",
      openedAt: "",
      closedAt: "",
      durationMs: 0,
      count: noSessionSummary.count,
      total: noSessionSummary.total,
      cash: noSessionSummary.cash,
      qris: noSessionSummary.qris,
      status: "no-session",
      statusLabel: "Non-sesi",
      note: "Transaksi historis/import tanpa sessionId",
      lastEditedAt: null,
      isNoSession: true,
      session: null,
    });
  }
  const showOrphanRow =
    sessionFilter === "Semua" || sessionFilter === "__ORPHAN__";
  if (showOrphanRow) {
    rows.push({
      no: rows.length + 1,
      sessionId: "Data Bermasalah",
      operationalDate: "",
      openedAt: "",
      closedAt: "",
      durationMs: 0,
      count: orphanSummary.count,
      total: orphanSummary.total,
      cash: orphanSummary.cash,
      qris: orphanSummary.qris,
      status: "orphan",
      statusLabel: "Bermasalah",
      note: "Transaksi dengan sessionId yang tidak memiliki sesi; tanggal operasional tidak dibuat",
      lastEditedAt: null,
      isNoSession: true,
      session: null,
    });
  }

  if (!rows.length) {
    container.innerHTML =
      '<div class="empty-table">Tidak ada sesi yang sesuai dengan filter laporan.</div>';
    return;
  }

  const columns = [
    {
      key: "no",
      label: "No.",
      align: "center",
      value: (r) => r.no,
      sortValue: (r) => r.no,
      render: (r) => `<span class="bt-no">${r.no}</span>`,
    },
    {
      key: "sessionId",
      label: "ID Sesi",
      value: (r) => r.sessionId,
      render: (r) =>
        `<strong>${escapeHtml(r.sessionId)}</strong>${
          r.isNoSession
            ? '<div class="bt-session-note">tanpa sessionId</div>'
            : ""
        }`,
    },
    {
      key: "operationalDate",
      label: "Tanggal Operasional",
      value: (r) => (r.operationalDate ? dateText(r.operationalDate) : "—"),
      sortValue: (r) => r.operationalDate || "",
    },
    {
      key: "openedAt",
      label: "Waktu Buka",
      align: "center",
      value: (r) =>
        r.openedAt ? formatTimeDotFromIso(r.openedAt) : "—",
      sortValue: (r) => r.openedAt || "",
    },
    {
      key: "closedAt",
      label: "Waktu Tutup",
      align: "center",
      value: (r) =>
        r.isNoSession ? "—" : sessionCloseClockLabel(r.session),
      sortValue: (r) => r.closedAt || "",
    },
    {
      key: "duration",
      label: "Durasi",
      align: "center",
      value: (r) =>
        r.isNoSession
          ? "—"
          : r.durationMs
          ? formatDuration(r.durationMs)
          : "—",
      sortValue: (r) => r.durationMs || 0,
    },
    {
      key: "count",
      label: "Transaksi",
      align: "right",
      value: (r) => r.count,
      sortValue: (r) => r.count,
    },
    {
      key: "total",
      label: "Total Penjualan",
      align: "right",
      value: (r) => r.total,
      sortValue: (r) => r.total,
      render: (r) => `<strong>${money(r.total)}</strong>`,
    },
    {
      key: "cash",
      label: "Cash",
      align: "right",
      value: (r) => r.cash,
      sortValue: (r) => r.cash,
      render: (r) => money(r.cash),
    },
    {
      key: "qris",
      label: "QRIS",
      align: "right",
      value: (r) => r.qris,
      sortValue: (r) => r.qris,
      render: (r) => money(r.qris),
    },
    {
      key: "status",
      label: "Status",
      align: "center",
      value: (r) => r.statusLabel,
      render: (r) =>
        `<span class="status ${
          r.status === "open"
            ? ""
            : r.status === "no-session"
            ? "off"
            : "off"
        }">${escapeHtml(r.statusLabel)}</span>`,
    },
    {
      key: "note",
      label: "Catatan",
      value: (r) => r.note,
      render: (r) =>
        `${r.note ? escapeHtml(r.note) : "—"}${
          r.lastEditedAt
            ? ` <small>(diubah ${formatDateTime(r.lastEditedAt)})</small>`
            : ""
        }`,
    },
    {
      key: "action",
      label: "Aksi",
      align: "center",
      sortable: false,
      value: () => "",
      render: (r) =>
        r.isNoSession
          ? "—"
          : `<button type="button" class="secondary-btn" data-edit-session="${escapeHtml(
              r.sessionId
            )}">Catatan</button>`,
    },
  ];

  renderDataTable(container, "session-report", {
    columns,
    rows,
    pageSizes: [10, 25, 50, 100],
    pageSize: 10,
    searchPlaceholder: "Cari sesi, tanggal, status...",
    empty: "Tidak ada sesi yang cocok dengan pencarian.",
    rowClass: (r) => (r.isNoSession ? "bt-row-muted" : ""),
    onPaint: (tbody) => {
      tbody.querySelectorAll("[data-edit-session]").forEach((btn) => {
        btn.onclick = () => editSessionNote(btn.dataset.editSession);
      });
    },
  });
}

function renderSales() {
  if (!$("page-sales")) return;
  updateReportPeriodFields();
  populateSessionFilters();
  const tx = filteredTransactions();
  const rows = flattenSales(tx);
  const cash = tx
    .filter((t) => t.payment === "Cash")
    .reduce((sum, t) => sum + (Number(t.total) || 0), 0);
  const qris = tx
    .filter((t) => t.payment === "QRIS")
    .reduce((sum, t) => sum + (Number(t.total) || 0), 0);
  $("sales-orders").textContent = tx.length;
  $("sales-rows").textContent = rows.length;
  $("sales-revenue").textContent = money(
    tx.reduce((sum, t) => sum + (Number(t.total) || 0), 0)
  );
  if ($("sales-cash-qris"))
    $("sales-cash-qris").textContent = `${money(cash)} / ${money(qris)}`;
  if ($("sales-cash-qris-note"))
    $("sales-cash-qris-note").textContent = `Cash ${money(cash)} · QRIS ${money(
      qris
    )}`;

  const previewColumns = [
    {
      key: "opdate",
      label: "Tanggal Operasional",
      value: (r) => r["Tanggal Operasional"],
      sortValue: (r) => r["Tanggal Operasional"],
      render: (r) => (r["Tanggal Operasional"] ? dateText(r["Tanggal Operasional"]) : "-"),
    },
    {
      key: "tanggal",
      label: "Tanggal Transaksi",
      value: (r) => r["Tanggal Transaksi"],
      sortValue: (r) => r._timestamp,
      render: (r) => dateText(r["Tanggal Transaksi"]),
    },
    {
      key: "waktu",
      label: "Waktu",
      align: "center",
      value: (r) => r["Waktu Transaksi"],
      sortValue: (r) => r["Waktu Transaksi"],
    },
    {
      key: "id",
      label: "ID Transaksi",
      value: (r) => r["ID Transaksi"],
      render: (r) => `<strong>${escapeHtml(r["ID Transaksi"])}</strong>`,
    },
    {
      key: "menu",
      label: "Nama Menu",
      value: (r) => r["Nama Menu"],
    },
    {
      key: "kategori",
      label: "Kategori",
      value: (r) => r.Kategori,
    },
    {
      key: "size",
      label: "Size",
      align: "center",
      value: (r) => r.Size,
    },
    {
      key: "suhu",
      label: "Suhu",
      align: "center",
      value: (r) => r.Suhu,
    },
    {
      key: "harga",
      label: "Harga",
      align: "right",
      value: (r) => r.Harga,
      sortValue: (r) => r.Harga,
      render: (r) => money(r.Harga),
    },
    {
      key: "jumlah",
      label: "Jumlah",
      align: "right",
      value: (r) => r.Jumlah,
      sortValue: (r) => r.Jumlah,
    },
    {
      key: "subtotal",
      label: "Subtotal",
      align: "right",
      value: (r) => r.Subtotal,
      sortValue: (r) => r.Subtotal,
      render: (r) => `<strong>${money(r.Subtotal)}</strong>`,
    },
    {
      key: "metode",
      label: "Metode",
      value: (r) => r["Metode Pembayaran"],
    },
    {
      key: "sumber",
      label: "Sumber",
      value: (r) => r.Sumber,
    },
    {
      key: "catatan",
      label: "Catatan",
      value: (r) => r.Catatan,
      render: (r) => (r.Catatan ? escapeHtml(r.Catatan) : "—"),
    },
    {
      key: "input",
      label: "Tanggal Input",
      value: (r) => r["Tanggal Input"],
      sortValue: (r) => r["Tanggal Input"],
    },
  ];

  renderDataTable($("sales-preview"), "sales-preview", {
    columns: previewColumns,
    rows,
    pageSizes: [10, 25, 50, 100, 250],
    pageSize: 10,
    searchPlaceholder: "Cari menu, ID transaksi, metode...",
    empty: "Tidak ada transaksi yang cocok dengan filter laporan.",
  });

  renderCalendar();
  renderSessionReport(tx);
  renderAprioriAnalysis(tx);
}

$("report-period").addEventListener("change", () => {
  updateReportPeriodFields();
  renderSales();
});
[
  "report-date",
  "report-month",
  "report-year",
  "report-from",
  "report-to",
  "report-payment",
  "report-source",
  "report-session",
].forEach((id) => {
  const el = $(id);
  if (el) el.addEventListener("change", renderSales);
});

const runAprioriBtn = $("run-apriori");
if (runAprioriBtn)
  runAprioriBtn.onclick = () => renderAprioriAnalysis(filteredTransactions());

/* ---------- Kalender penjualan & rekap pemasukan bulanan ---------- */

function pad2(value) {
  return String(Number(value)).padStart(2, "0");
}

function monthLabelFromKey(monthKey, upperCase) {
  const match = /^(\d{4})-(\d{2})$/.exec(String(monthKey || ""));
  if (!match) return "—";
  const year = Number(match[1]);
  const month = Number(match[2]);
  const label = new Intl.DateTimeFormat("id-ID", {
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, 1));
  return upperCase ? label.toUpperCase() : label;
}

function formatDateDmy(dateKeyValue) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateKeyValue || ""));
  if (!match) return dateKeyValue || "—";
  return `${match[3]}/${match[2]}/${match[1]}`;
}

function compactMoney(value) {
  const n = Number(value) || 0;
  if (n >= 1e9)
    return `Rp${(n / 1e9).toLocaleString("id-ID", {
      maximumFractionDigits: 1,
    })} M`;
  if (n >= 1e6)
    return `Rp${(n / 1e6).toLocaleString("id-ID", {
      maximumFractionDigits: 1,
    })} jt`;
  if (n >= 1e3)
    return `Rp${(n / 1e3).toLocaleString("id-ID", {
      maximumFractionDigits: 0,
    })} rb`;
  return `Rp${n.toLocaleString("id-ID")}`;
}

/**
 * Satu-satunya sumber agregasi untuk kalender dan export rekap bulanan.
 * Tanggal operasional = tanggal lokal saat sesi pertama dibuka (startedAt).
 * Transaksi tanpa sessionId / dengan sesi yang tidak ditemukan tidak dihitung.
 */
function buildOperationalMonth(monthKey) {
  const match = /^(\d{4})-(\d{2})$/.exec(String(monthKey || ""));
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (month < 1 || month > 12) return null;

  const daysInMonth = new Date(year, month, 0).getDate();
  const startKey = `${year}-${pad2(month)}-01`;
  const endKey = `${year}-${pad2(month)}-${pad2(daysInMonth)}`;
  const sessions = state.sessions || [];
  const active = activeTransactions();

  const txBySession = new Map();
  active.forEach((t) => {
    if (!t.sessionId) return;
    const list = txBySession.get(t.sessionId) || [];
    list.push(t);
    txBySession.set(t.sessionId, list);
  });

  const byDay = new Map();
  let totalSessions = 0;
  sessions.forEach((sess) => {
    const opDate = sessionStartDay(sess);
    if (!opDate || opDate < startKey || opDate > endKey) return;
    const list = txBySession.get(sess.id) || [];
    let count = 0;
    let total = 0;
    let cash = 0;
    let qris = 0;
    let products = 0;
    list.forEach((t) => {
      const value = Number(t.total) || 0;
      count += 1;
      total += value;
      if (t.payment === "Cash") cash += value;
      if (t.payment === "QRIS") qris += value;
      (t.items || []).forEach((item) => {
        products += Number(item.qty) || 0;
      });
    });
    const entries = byDay.get(opDate) || [];
    entries.push({
      session: sess,
      transactions: list,
      count,
      total,
      cash,
      qris,
      products,
    });
    byDay.set(opDate, entries);
    totalSessions += 1;
  });

  const sessionIds = new Set(sessions.map((s) => s.id));
  let sessionlessCount = 0;
  let sessionlessTotal = 0;
  let orphanCount = 0;
  let orphanTotal = 0;
  // Transaksi tanpa sesi / orphan tidak punya tanggal operasional yang bisa dipastikan.
  // Jangan mengarang tanggal operasional dari tanggal transaksi.
  active.forEach((t) => {
    const value = Number(t.total) || 0;
    if (!t.sessionId) {
      sessionlessCount += 1;
      sessionlessTotal += value;
      return;
    }
    if (!sessionIds.has(t.sessionId)) {
      orphanCount += 1;
      orphanTotal += value;
    }
  });

  const days = [];
  let monthTotal = 0;
  let monthCash = 0;
  let monthQris = 0;
  let monthCount = 0;
  let monthProducts = 0;
  let activeDays = 0;
  let operationalDays = 0;

  for (let dayNumber = 1; dayNumber <= daysInMonth; dayNumber += 1) {
    const key = `${year}-${pad2(month)}-${pad2(dayNumber)}`;
    const daySessions = (byDay.get(key) || []).sort(
      (a, b) =>
        new Date(a.session.startedAt || 0) -
        new Date(b.session.startedAt || 0)
    );
    let total = 0;
    let cash = 0;
    let qris = 0;
    let count = 0;
    let products = 0;
    daySessions.forEach((entry) => {
      total += entry.total;
      cash += entry.cash;
      qris += entry.qris;
      count += entry.count;
      products += entry.products;
    });
    const day = {
      date: key,
      day: dayNumber,
      sessions: daySessions,
      total,
      cash,
      qris,
      count,
      products,
      hasSession: daySessions.length > 0,
      hasSales: total > 0,
    };
    days.push(day);
    monthTotal += total;
    monthCash += cash;
    monthQris += qris;
    monthCount += count;
    monthProducts += products;
    if (total > 0) activeDays += 1;
    if (day.hasSession) operationalDays += 1;
  }

  const maxTotal = days.reduce((max, day) => Math.max(max, day.total), 0);
  const bestDay = days.reduce(
    (best, day) => (day.total > (best ? best.total : 0) ? day : best),
    null
  );
  const lowestDay = days.reduce(
    (low, day) =>
      day.hasSession &&
      (!low || !low.hasSession || day.total < low.total)
        ? day
        : low,
    null
  );

  return {
    monthKey: `${year}-${pad2(month)}`,
    year,
    month,
    daysInMonth,
    days,
    monthTotal,
    monthCash,
    monthQris,
    monthCount,
    monthProducts,
    totalSessions,
    activeDays,
    operationalDays,
    avgPerActiveDay: activeDays ? monthTotal / activeDays : 0,
    avgPerOperationalDay: operationalDays
      ? monthTotal / operationalDays
      : 0,
    maxTotal,
    bestDay,
    lowestDay,
    sessionlessCount,
    sessionlessTotal,
    orphanCount,
    orphanTotal,
  };
}

function calendarLegendHtml() {
  return `<span>Tingkat pemasukan harian:</span>
    <span><span class="legend-swatch high"></span>Tinggi</span>
    <span><span class="legend-swatch mid"></span>Sedang</span>
    <span><span class="legend-swatch low"></span>Rendah</span>
    <span><span class="legend-swatch none"></span>Tidak ada penjualan</span>
    <span><span class="legend-swatch future"></span>Belum beroperasi</span>`;
}

function renderCalendar() {
  const container = $("sales-calendar");
  if (!container) return;
  const data = buildOperationalMonth(calendarMonth);
  if (!data) return;

  const labelEl = $("calendar-month-label");
  if (labelEl) labelEl.textContent = monthLabelFromKey(calendarMonth, true);

  const today = dateKey(new Date());
  if (
    !calendarSelectedDate ||
    !calendarSelectedDate.startsWith(data.monthKey)
  ) {
    calendarSelectedDate =
      data.monthKey === today.slice(0, 7) ? today : null;
    calendarDetailSessionId = null;
  }

  const summaryEl = $("calendar-summary");
  if (summaryEl) {
    const cards = [
      {
        label: "Total Penjualan Bulanan",
        value: money(data.monthTotal),
        highlight: true,
      },
      {
        label: "Jumlah Transaksi",
        value: data.monthCount.toLocaleString("id-ID"),
      },
      {
        label: "Total Produk Terjual",
        value: data.monthProducts.toLocaleString("id-ID"),
      },
      {
        label: "Hari Operasional",
        value: data.operationalDays.toLocaleString("id-ID"),
      },
      {
        label: "Jumlah Sesi Operasional",
        value: data.totalSessions.toLocaleString("id-ID"),
      },
      {
        label: "Rata-rata / Hari Operasional",
        value: compactMoney(data.avgPerOperationalDay),
      },
      {
        label: "Penjualan Tertinggi",
        value: data.maxTotal ? compactMoney(data.maxTotal) : "—",
      },
      {
        label: "Penjualan Terendah",
        value: data.lowestDay
          ? compactMoney(data.lowestDay.total)
          : "—",
      },
    ];
    summaryEl.innerHTML = cards
      .map(
        (card) =>
          `<article class="calendar-stat${card.highlight ? " highlight" : ""}"><span>${escapeHtml(
            card.label
          )}</span><strong>${escapeHtml(card.value)}</strong></article>`
      )
      .join("");
  }

  const legendEl = $("calendar-legend");
  if (legendEl) legendEl.innerHTML = calendarLegendHtml();

  const firstDate = new Date(data.year, data.month - 1, 1);
  const leading = (firstDate.getDay() + 6) % 7; // Senin = 0
  const cells = [];
  for (let i = 0; i < leading; i += 1) {
    cells.push('<div class="cal-day cal-day-empty" aria-hidden="true"></div>');
  }
  data.days.forEach((day) => {
    let levelClass = "cal-none";
    if (day.total > 0) {
      const ratio = data.maxTotal ? day.total / data.maxTotal : 0;
      levelClass =
        ratio >= 0.66 ? "cal-high" : ratio >= 0.33 ? "cal-mid" : "cal-low";
    }
    const isFuture = day.date > today;
    const classes = ["cal-day", levelClass];
    if (isFuture) classes.push("cal-future");
    if (day.date === today) classes.push("today");
    if (day.date === calendarSelectedDate) classes.push("selected");
    const meta = day.hasSession
      ? `${day.count} trx · ${day.sessions.length} sesi`
      : isFuture
      ? "Belum beroperasi"
      : "Tidak ada sesi";
    const value =
      isFuture && !day.hasSession ? "—" : compactMoney(day.total);
    cells.push(
      `<button type="button" class="${classes.join(" ")}" data-calendar-date="${
        day.date
      }" aria-label="${escapeHtml(
        `${formatDateIdLong(day.date)} — ${money(day.total)}, ${day.count} transaksi`
      )}">
        <span class="cal-day-num">${day.day}</span>
        <span class="cal-day-value">${escapeHtml(value)}</span>
        <span class="cal-day-meta">${escapeHtml(meta)}</span>
      </button>`
    );
  });
  while (cells.length % 7 !== 0) {
    cells.push('<div class="cal-day cal-day-empty" aria-hidden="true"></div>');
  }
  container.innerHTML = cells.join("");
  container.querySelectorAll("[data-calendar-date]").forEach((btn) => {
    btn.onclick = () => {
      calendarSelectedDate = btn.dataset.calendarDate;
      calendarDetailSessionId = null;
      renderCalendar();
    };
  });

  const noteEl = $("calendar-no-session-note");
  if (noteEl) {
    const parts = [];
    if (data.sessionlessCount) {
      parts.push(
        `${data.sessionlessCount} transaksi tanpa sesi (${money(
          data.sessionlessTotal
        )})`
      );
    }
    if (data.orphanCount) {
      parts.push(
        `${data.orphanCount} transaksi dengan sesi tidak ditemukan (${money(
          data.orphanTotal
        )})`
      );
    }
    if (parts.length) {
      noteEl.hidden = false;
      noteEl.textContent = `${parts.join(" dan ")} tidak memiliki tanggal operasional yang valid sehingga tidak dihitung dalam kalender/rekap operasional. Gunakan filter laporan "Tanpa Sesi" atau "Data Bermasalah" untuk meninjau.`;
    } else {
      noteEl.hidden = true;
      noteEl.textContent = "";
    }
  }

  renderCalendarDayDetail(data);
}

function renderCalendarDayDetail(data) {
  const wrap = $("calendar-day-detail");
  if (!wrap) return;
  if (!calendarSelectedDate) {
    wrap.innerHTML =
      '<div class="hint-box">Pilih tanggal pada kalender untuk melihat rekap harian dan daftar sesi operasional.</div>';
    return;
  }
  const day = data.days.find((item) => item.date === calendarSelectedDate);
  if (!day) {
    wrap.innerHTML =
      '<div class="hint-box">Tanggal tidak ditemukan pada bulan ini.</div>';
    return;
  }

  const sessionRows = day.sessions.length
    ? day.sessions
        .map((entry) => {
          const sess = entry.session;
          const isOpen = calendarDetailSessionId === sess.id;
          return `<tr>
            <td><strong>${escapeHtml(sess.id)}</strong></td>
            <td>${escapeHtml(
              sess.startedAt ? formatTimeDotFromIso(sess.startedAt) : "—"
            )}</td>
            <td>${escapeHtml(
              sess.closedAt
                ? sessionCloseClockLabel(sess)
                : sess.status === "open"
                ? "Belum ditutup"
                : "—"
            )}</td>
            <td class="align-right">${entry.count}</td>
            <td class="align-right"><strong>${money(entry.total)}</strong></td>
            <td><span class="status ${
              sess.status === "open" ? "" : "off"
            }">${sess.status === "open" ? "Aktif" : "Tutup"}</span></td>
            <td class="align-center"><button type="button" class="secondary-btn" data-cal-session="${escapeHtml(
              sess.id
            )}">${isOpen ? "Tutup" : "Lihat Transaksi"}</button></td>
          </tr>`;
        })
        .join("")
    : `<tr><td colspan="7" class="bt-empty">Tidak ada sesi operasional pada tanggal ini.</td></tr>`;

  let sessionDetail = "";
  const openEntry = day.sessions.find(
    (entry) => entry.session.id === calendarDetailSessionId
  );
  if (openEntry) {
    const txRows = openEntry.transactions
      .slice()
      .sort((a, b) => transactionTimestamp(a) - transactionTimestamp(b))
      .map(
        (t) => `<tr>
          <td><strong>${escapeHtml(t.id)}</strong></td>
          <td>${dateText(transactionDate(t))}${
          transactionTime(t) ? ` · ${escapeHtml(transactionTime(t))}` : ""
        }</td>
          <td>${(t.items || [])
            .map(
              (item) =>
                `${escapeHtml(item.name)}${escapeHtml(
                  itemVariantText(item)
                )} ×${Number(item.qty) || 0}`
            )
            .join("<br>")}</td>
          <td>${escapeHtml(t.payment || "—")}</td>
          <td class="align-right"><strong>${money(t.total)}</strong></td>
        </tr>`
      )
      .join("");
    sessionDetail = `<div class="calendar-session-tx">
      <h4>Transaksi sesi ${escapeHtml(openEntry.session.id)} — ${
      openEntry.count
    } transaksi · ${money(openEntry.total)}</h4>
      <div class="table-wrap"><table><thead><tr><th>ID Transaksi</th><th>Tanggal / Waktu</th><th>Item</th><th>Pembayaran</th><th class="align-right">Total</th></tr></thead><tbody>${
        txRows ||
        '<tr><td colspan="5" class="bt-empty">Sesi ini belum memiliki transaksi.</td></tr>'
      }</tbody></table></div>
    </div>`;
  }

  wrap.innerHTML = `<div class="calendar-detail-title">
      <h4>${formatDateIdLong(day.date)}</h4>
      <span>Tanggal operasional</span>
    </div>
    <div class="calendar-detail-summary">
      <div><span>Total Pemasukan</span><strong>${money(day.total)}</strong></div>
      <div><span>Transaksi</span><strong>${day.count}</strong></div>
      <div><span>Produk Terjual</span><strong>${day.products}</strong></div>
      <div><span>Sesi</span><strong>${day.sessions.length}</strong></div>
      <div><span>Cash / QRIS</span><strong>${money(day.cash)} / ${money(
    day.qris
  )}</strong></div>
    </div>
    <div class="calendar-detail-table table-wrap"><table><thead><tr><th>ID Sesi</th><th>Buka</th><th>Tutup</th><th class="align-right">Transaksi</th><th class="align-right">Total</th><th>Status</th><th class="align-center">Aksi</th></tr></thead><tbody>${sessionRows}</tbody></table></div>
    ${sessionDetail}`;

  wrap.querySelectorAll("[data-cal-session]").forEach((btn) => {
    btn.onclick = () => {
      calendarDetailSessionId =
        calendarDetailSessionId === btn.dataset.calSession
          ? null
          : btn.dataset.calSession;
      renderCalendar();
    };
  });
}

function shiftCalendarMonth(delta) {
  const match = /^(\d{4})-(\d{2})$/.exec(calendarMonth);
  if (!match) return;
  const date = new Date(Number(match[1]), Number(match[2]) - 1 + delta, 1);
  calendarMonth = `${date.getFullYear()}-${pad2(date.getMonth() + 1)}`;
  calendarSelectedDate = null;
  calendarDetailSessionId = null;
  renderCalendar();
}

function buildMonthlyIncomeSheet(data) {
  const ws = {};
  const monthName = monthLabelFromKey(data.monthKey, false);
  const title = `REKAP PEMASUKAN STUDIO TEA — ${monthName.toUpperCase()}`;

  xlsxSetCell(ws, 0, 0, title, xlsxStyleTitle());
  xlsxSetCell(
    ws,
    1,
    0,
    "Dasar perhitungan: tanggal operasional (tanggal lokal saat sesi pertama dibuka).",
    xlsxStyleSub()
  );
  xlsxSetCell(
    ws,
    2,
    0,
    `Total pemasukan bulan: ${money(data.monthTotal)}`,
    xlsxStyleSub()
  );
  xlsxSetCell(
    ws,
    3,
    0,
    `Diekspor pada: ${formatDateTimeIdLong(new Date().toISOString())}`,
    xlsxStyleSub()
  );

  const headerRow = 5;
  const headers = [
    "No.",
    "Tanggal",
    "Hari",
    "Sesi",
    "Transaksi",
    "Cash",
    "QRIS",
    "Total Pemasukan",
  ];
  headers.forEach((header, column) =>
    xlsxSetCell(ws, headerRow, column, header, xlsxStyleHeader())
  );

  const dayFormatter = new Intl.DateTimeFormat("id-ID", { weekday: "long" });
  data.days.forEach((day, index) => {
    const row = headerRow + 1 + index;
    const date = new Date(data.year, data.month - 1, day.day);
    xlsxSetCell(ws, row, 0, index + 1, xlsxStyleInt());
    xlsxSetCell(
      ws,
      row,
      1,
      formatDateDmy(day.date),
      xlsxStyleValue()
    );
    xlsxSetCell(ws, row, 2, dayFormatter.format(date), xlsxStyleValue());
    xlsxSetCell(ws, row, 3, day.sessions.length, xlsxStyleInt());
    xlsxSetCell(ws, row, 4, day.count, xlsxStyleInt());
    xlsxSetCell(ws, row, 5, day.cash, xlsxStyleMoney());
    xlsxSetCell(ws, row, 6, day.qris, xlsxStyleMoney());
    xlsxSetCell(ws, row, 7, day.total, xlsxStyleMoney());
  });

  const totalRow = headerRow + 1 + data.days.length;
  xlsxSetCell(ws, totalRow, 0, "", xlsxStyleTotal());
  xlsxSetCell(ws, totalRow, 1, "TOTAL", xlsxStyleTotal());
  xlsxSetCell(ws, totalRow, 2, monthName, xlsxStyleTotal());
  xlsxSetCell(ws, totalRow, 3, data.totalSessions, xlsxStyleIntTotal());
  xlsxSetCell(ws, totalRow, 4, data.monthCount, xlsxStyleIntTotal());
  xlsxSetCell(ws, totalRow, 5, data.monthCash, xlsxStyleMoneyTotal());
  xlsxSetCell(ws, totalRow, 6, data.monthQris, xlsxStyleMoneyTotal());
  xlsxSetCell(ws, totalRow, 7, data.monthTotal, xlsxStyleMoneyTotal());

  let lastRow = totalRow;
  if (data.sessionlessCount || data.orphanCount) {
    const notes = [];
    if (data.sessionlessCount)
      notes.push(
        `${data.sessionlessCount} transaksi tanpa sesi (${money(
          data.sessionlessTotal
        )})`
      );
    if (data.orphanCount)
      notes.push(
        `${data.orphanCount} transaksi dengan sesi tidak ditemukan (${money(
          data.orphanTotal
        )})`
      );
    lastRow = totalRow + 2;
    xlsxSetCell(
      ws,
      lastRow,
      0,
      `Catatan: ${notes.join(" dan ")} tidak memiliki tanggal operasional yang valid sehingga tidak dihitung dalam rekap operasional ini.`, 
      xlsxStyleSub()
    );
  }

  xlsxApplyRef(ws, lastRow + 1, headers.length);
  ws["!cols"] = [
    { wch: 6 },
    { wch: 14 },
    { wch: 12 },
    { wch: 8 },
    { wch: 12 },
    { wch: 18 },
    { wch: 18 },
    { wch: 20 },
  ];
  ws["!merges"] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: 7 } },
    { s: { r: 1, c: 0 }, e: { r: 1, c: 7 } },
    { s: { r: 2, c: 0 }, e: { r: 2, c: 7 } },
    { s: { r: 3, c: 0 }, e: { r: 3, c: 7 } },
  ];
  if (data.sessionlessCount || data.orphanCount) {
    ws["!merges"].push({ s: { r: lastRow, c: 0 }, e: { r: lastRow, c: 7 } });
  }
  ws["!freeze"] = {
    xSplit: 0,
    ySplit: headerRow + 1,
    topLeftCell: `A${headerRow + 2}`,
    activePane: "bottomLeft",
    state: "frozen",
  };
  ws["!autofilter"] = {
    ref: XLSX.utils.encode_range({
      s: { r: headerRow, c: 0 },
      e: { r: headerRow + data.days.length, c: headers.length - 1 },
    }),
  };
  return ws;
}

function exportMonthlyIncome() {
  const data = buildOperationalMonth(calendarMonth);
  if (!data) {
    alert("Bulan rekap tidak valid.");
    return;
  }
  if (typeof XLSX === "undefined") {
    alert(
      "Pustaka Excel belum termuat. Periksa koneksi internet lalu muat ulang halaman."
    );
    return;
  }
  try {
    const wb = XLSX.utils.book_new();
    const ws = buildMonthlyIncomeSheet(data);
    XLSX.utils.book_append_sheet(wb, ws, "Rekap Pemasukan");
    const monthName = monthLabelFromKey(calendarMonth, false);
    const filename = `Rekap_Pemasukan_Studio_Tea_${safeFileNamePart(
      monthName
    )}.xlsx`;
    XLSX.writeFile(wb, filename);
    toast(`Rekap pemasukan ${monthName} berhasil diunduh`);
  } catch (error) {
    console.error(error);
    alert(
      "Gagal membuat file rekap pemasukan. Coba muat ulang halaman lalu ekspor kembali."
    );
  }
}

const calendarPrevBtn = $("calendar-prev");
if (calendarPrevBtn) calendarPrevBtn.onclick = () => shiftCalendarMonth(-1);
const calendarNextBtn = $("calendar-next");
if (calendarNextBtn) calendarNextBtn.onclick = () => shiftCalendarMonth(1);
const exportMonthlyBtn = $("export-monthly");
if (exportMonthlyBtn) exportMonthlyBtn.onclick = exportMonthlyIncome;

function formatDateIdShort(dateKeyValue) {
  if (!dateKeyValue || !/^\d{4}-\d{2}-\d{2}$/.test(dateKeyValue)) return dateKeyValue || "-";
  const [y,m,d] = dateKeyValue.split("-");
  return `${d}-${m}-${y}`;
}
function formatDateIdLong(dateKeyValue) {
  if (!dateKeyValue || !/^\d{4}-\d{2}-\d{2}$/.test(dateKeyValue)) return dateKeyValue || "-";
  const [y,m,d] = dateKeyValue.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return new Intl.DateTimeFormat("id-ID", { day:"numeric", month:"long", year:"numeric" }).format(dt);
}
function formatTimeDotFromIso(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "-";
  const hh = String(d.getHours()).padStart(2,"0");
  const mm = String(d.getMinutes()).padStart(2,"0");
  return `${hh}.${mm}`;
}
function formatDateTimeIdLong(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "-";
  const dk = dateKey(d);
  return `${formatDateIdLong(dk)} ${formatTimeDotFromIso(iso)}`;
}
function safeFileNamePart(str) {
  return String(str || "")
    .replace(/[\\/:*?"<>|]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\s/g, "_");
}
function getReportPeriodMeta() {
  const period = $("report-period") ? $("report-period").value : "all";
  const today = dateKey(new Date());
  const range = getReportPeriodRange(period);
  let title = "LAPORAN PENJUALAN STUDIO TEA";
  let periodText = "Semua periode";
  let filePeriod = "Semua_Periode";

  if (period === "today") {
    title = "LAPORAN PENJUALAN HARIAN STUDIO TEA";
    periodText = `Hari ini (${formatDateIdLong(today)})`;
    filePeriod = `Hari_Ini_${formatDateIdShort(today)}`;
  } else if (period === "yesterday") {
    const y = addDaysKey(today, -1);
    title = "LAPORAN PENJUALAN HARIAN STUDIO TEA";
    periodText = `Kemarin (${formatDateIdLong(y)})`;
    filePeriod = `Kemarin_${formatDateIdShort(y)}`;
  } else if (period === "last7") {
    title = "LAPORAN PENJUALAN 7 HARI TERAKHIR STUDIO TEA";
    periodText = `${formatDateIdLong(range?.from)} s/d ${formatDateIdLong(range?.to)}`;
    filePeriod = `7_Hari_Terakhir_${formatDateIdShort(range?.from)}_sd_${formatDateIdShort(range?.to)}`;
  } else if (period === "this_month") {
    const d = new Date();
    const monthName = new Intl.DateTimeFormat("id-ID", { month:"long", year:"numeric" }).format(d);
    title = "LAPORAN PENJUALAN BULANAN STUDIO TEA";
    periodText = `Bulan ini (${monthName})`;
    filePeriod = `Bulan_Ini_${String(d.getMonth()+1).padStart(2,"0")}-${d.getFullYear()}`;
  } else if (period === "all") {
    title = "LAPORAN KESELURUHAN PENJUALAN STUDIO TEA";
    periodText = "Semua periode";
    filePeriod = "Semua_Periode";
  } else if (period === "daily") {
    const day = $("report-date")?.value || today;
    title = "LAPORAN PENJUALAN HARIAN STUDIO TEA";
    periodText = formatDateIdLong(day);
    filePeriod = formatDateIdShort(day);
  } else if (period === "monthly") {
    const month = $("report-month")?.value || today.slice(0,7);
    const [y,m] = month.split("-").map(Number);
    const dt = new Date(y, (m||1)-1, 1);
    const monthName = new Intl.DateTimeFormat("id-ID", { month:"long", year:"numeric" }).format(dt);
    title = "LAPORAN PENJUALAN BULANAN STUDIO TEA";
    periodText = monthName;
    filePeriod = `Bulanan_${String(m).padStart(2,"0")}-${y}`;
  } else if (period === "yearly") {
    const y = $("report-year")?.value || new Date().getFullYear();
    title = "LAPORAN PENJUALAN TAHUNAN STUDIO TEA";
    periodText = `Tahun ${y}`;
    filePeriod = `Tahun_${y}`;
  } else if (period === "range") {
    const from = $("report-from")?.value || "";
    const to = $("report-to")?.value || "";
    title = "LAPORAN PENJUALAN PERIODE TERTENTU STUDIO TEA";
    periodText = (from && to) ? `${formatDateIdLong(from)} s/d ${formatDateIdLong(to)}` : "Rentang tanggal";
    filePeriod = (from && to) ? `${formatDateIdShort(from)}_sd_${formatDateIdShort(to)}` : "Periode_Tertentu";
  }
  return { period, title, periodText, filePeriod, range };
}

function getReportSessionMeta() {
  const sessionFilter = $("report-session") ? $("report-session").value : "Semua";
  const numberMap = sessionNumberMap();
  if (sessionFilter === "__NO_SESSION__") {
    return { mode:"no_session", label:"Tanpa Sesi (transaksi historis/import tanpa sesi)", filePart:"Tanpa_Sesi", session:null, sessionNo:null };
  }
  if (sessionFilter === "__ORPHAN__") {
    return { mode:"orphan", label:"Data Bermasalah (sessionId tidak ditemukan; tanggal operasional tidak dibuat)", filePart:"Data_Bermasalah", session:null, sessionNo:null };
  }
  if (sessionFilter === "Semua") {
    return { mode:"all", label:"Semua Sesi (sesuai filter aktif)", filePart:"", session:null, sessionNo:null };
  }
  const sess = sessionById(sessionFilter);
  if (!sess) return { mode:"all", label:"Semua Sesi (sesuai filter aktif)", filePart:"", session:null, sessionNo:null };
  const no = numberMap.get(sess.id);
  const noLabel = no ? `Sesi ${no}` : `Sesi (${sess.id})`;
  const status = sess.status === "open" ? "Aktif (belum ditutup)" : "Ditutup";
  const start = sess.startedAt ? formatDateTimeIdLong(sess.startedAt) : "-";
  const end = sess.closedAt ? formatDateTimeIdLong(sess.closedAt) : "Belum ditutup";
  const label = `${noLabel} | ID: ${sess.id} | Mulai: ${start} | Selesai: ${end} | Status: ${status}`;
  let filePart = no ? `Sesi_${no}` : safeFileNamePart(sess.id);
  if (sess.startedAt) {
    const sd = formatDateIdShort(dateKey(sess.startedAt));
    const st = formatTimeDotFromIso(sess.startedAt);
    if (sess.closedAt) {
      const ed = formatDateIdShort(dateKey(sess.closedAt));
      const et = formatTimeDotFromIso(sess.closedAt);
      filePart = `${filePart}_${sd}_${st}_sd_${ed}_${et}`;
    } else {
      filePart = `${filePart}_${sd}_Mulai_${st}`;
    }
  }
  return { mode:"single", label, filePart, session:sess, sessionNo:no };
}

function buildExportFilename(periodMeta, sessionMeta) {
  let name = "Laporan_Studio_Tea";
  if (sessionMeta.mode === "single") {
    name = `Laporan_Studio_Tea_${sessionMeta.filePart}`;
  } else if (sessionMeta.mode === "no_session" || sessionMeta.mode === "orphan") {
    name = `Laporan_Studio_Tea_${sessionMeta.filePart}_${periodMeta.filePeriod}`;
  } else {
    name = `Laporan_Studio_Tea_${periodMeta.filePeriod}`;
  }
  name = safeFileNamePart(name).replace(/_+/g,"_");
  if (name.length > 150) name = name.slice(0,150);
  return `${name}.xlsx`;
}

function xlsxSetCell(ws, r, c, value, style) {
  const addr = XLSX.utils.encode_cell({r,c});
  const cell = { v: value == null ? "" : value };
  if (typeof cell.v === "number") cell.t = "n";
  else if (typeof cell.v === "boolean") cell.t = "b";
  else cell.t = "s";
  if (style) cell.s = style;
  ws[addr] = cell;
}
function xlsxApplyRef(ws, rows, cols) {
  ws["!ref"] = XLSX.utils.encode_range({s:{r:0,c:0}, e:{r:Math.max(0,rows-1), c:Math.max(0,cols-1)}});
}
function xlsxStyleHeader() {
  return { font:{bold:true,color:{rgb:"FFFFFF"}}, fill:{fgColor:{rgb:"1F5E43"}}, alignment:{vertical:"center",horizontal:"center",wrapText:true}, border:{top:{style:"thin",color:{rgb:"D7E5DD"}},bottom:{style:"thin",color:{rgb:"D7E5DD"}},left:{style:"thin",color:{rgb:"D7E5DD"}},right:{style:"thin",color:{rgb:"D7E5DD"}}} };
}
function xlsxStyleTitle() { return { font:{bold:true,sz:16,color:{rgb:"1F5E43"}}, alignment:{vertical:"center"} }; }
function xlsxStyleSub() { return { font:{sz:10,color:{rgb:"5F6F68"}}, alignment:{vertical:"center"} }; }
function xlsxStyleLabel() { return { font:{bold:true,color:{rgb:"24312C"}}, fill:{fgColor:{rgb:"F5FAF7"}}, border:{top:{style:"thin",color:{rgb:"DCE8E2"}},bottom:{style:"thin",color:{rgb:"DCE8E2"}},left:{style:"thin",color:{rgb:"DCE8E2"}},right:{style:"thin",color:{rgb:"DCE8E2"}}} }; }
function xlsxStyleValue() { return { font:{color:{rgb:"24312C"}}, border:{top:{style:"thin",color:{rgb:"DCE8E2"}},bottom:{style:"thin",color:{rgb:"DCE8E2"}},left:{style:"thin",color:{rgb:"DCE8E2"}},right:{style:"thin",color:{rgb:"DCE8E2"}}} }; }
function xlsxStyleTotal() { return { font:{bold:true,color:{rgb:"24312C"}}, fill:{fgColor:{rgb:"EDF7F1"}}, border:{top:{style:"thin",color:{rgb:"BFD8CB"}},bottom:{style:"thin",color:{rgb:"BFD8CB"}},left:{style:"thin",color:{rgb:"BFD8CB"}},right:{style:"thin",color:{rgb:"BFD8CB"}}} }; }
function xlsxStyleMoney() { return { font:{color:{rgb:"24312C"}}, numFmt:'"Rp" #,##0', alignment:{horizontal:"right"}, border:{top:{style:"thin",color:{rgb:"DCE8E2"}},bottom:{style:"thin",color:{rgb:"DCE8E2"}},left:{style:"thin",color:{rgb:"DCE8E2"}},right:{style:"thin",color:{rgb:"DCE8E2"}}} }; }
function xlsxStyleMoneyTotal() { return { font:{bold:true,color:{rgb:"24312C"}}, fill:{fgColor:{rgb:"EDF7F1"}}, numFmt:'"Rp" #,##0', alignment:{horizontal:"right"}, border:{top:{style:"thin",color:{rgb:"BFD8CB"}},bottom:{style:"thin",color:{rgb:"BFD8CB"}},left:{style:"thin",color:{rgb:"BFD8CB"}},right:{style:"thin",color:{rgb:"BFD8CB"}}} }; }
function xlsxStyleInt() { return { font:{color:{rgb:"24312C"}}, numFmt:'0', alignment:{horizontal:"right"}, border:{top:{style:"thin",color:{rgb:"DCE8E2"}},bottom:{style:"thin",color:{rgb:"DCE8E2"}},left:{style:"thin",color:{rgb:"DCE8E2"}},right:{style:"thin",color:{rgb:"DCE8E2"}}} }; }
function xlsxStyleIntTotal() { return { font:{bold:true,color:{rgb:"24312C"}}, fill:{fgColor:{rgb:"EDF7F1"}}, numFmt:'0', alignment:{horizontal:"right"}, border:{top:{style:"thin",color:{rgb:"BFD8CB"}},bottom:{style:"thin",color:{rgb:"BFD8CB"}},left:{style:"thin",color:{rgb:"BFD8CB"}},right:{style:"thin",color:{rgb:"BFD8CB"}}} }; }

function buildStyledDataSheet(rows, headerOrder) {
  const ws = {};
  const headers = headerOrder && headerOrder.length ? headerOrder : Object.keys(rows[0] || {});
  headers.forEach((h, c) => xlsxSetCell(ws, 0, c, h, xlsxStyleHeader()));
  rows.forEach((row, idx) => {
    const r = idx + 1;
    headers.forEach((h, c) => {
      const v = row[h];
      let style = xlsxStyleValue();
      const isMoney = ["Harga","Subtotal","Total Pembayaran"].includes(h);
      const isInt = ["Jumlah","Jumlah Item Unik","Total Kuantitas"].includes(h);
      if (typeof v === "number" && isMoney) style = xlsxStyleMoney();
      else if (typeof v === "number" && isInt) style = xlsxStyleInt();
      else if (typeof v === "number") style = xlsxStyleInt();
      xlsxSetCell(ws, r, c, v == null ? "" : v, style);
    });
  });
  xlsxApplyRef(ws, Math.max(1, rows.length + 1), Math.max(1, headers.length));
  ws["!cols"] = headers.map((h) => ({ wch: Math.min(36, Math.max(12, h.length + 2)) }));
  ws["!autofilter"] = { ref: XLSX.utils.encode_range({s:{r:0,c:0}, e:{r:Math.max(0, rows.length), c:Math.max(0, headers.length-1)}}) };
  ws["!freeze"] = { xSplit: 0, ySplit: 1, topLeftCell: "A2", activePane: "bottomLeft", state: "frozen" };
  return ws;
}

function buildRingkasanPenjualanSheet(periodMeta, sessionMeta, tx) {
  const ws = {};
  const totalRevenue = tx.reduce((s,t)=>s + (Number(t.total)||0), 0);
  const totalTx = tx.length;
  const totalQty = tx.reduce((s,t)=>s + (t.items||[]).reduce((a,i)=>a + (Number(i.qty)||0),0), 0);
  const cashTx = tx.filter(t=>t.payment==="Cash");
  const qrisTx = tx.filter(t=>t.payment==="QRIS");
  const cashTotal = cashTx.reduce((s,t)=>s + (Number(t.total)||0),0);
  const qrisTotal = qrisTx.reduce((s,t)=>s + (Number(t.total)||0),0);

  xlsxSetCell(ws,0,0, periodMeta.title, xlsxStyleTitle());
    xlsxSetCell(ws,1,0,"Studio Tea POS - Ringkasan Penjualan (dasar: tanggal operasional sesi / startedAt)", xlsxStyleSub());
  xlsxSetCell(ws,2,0,`Periode: ${periodMeta.periodText}`, xlsxStyleSub());
  xlsxSetCell(ws,3,0,`Filter sesi: ${sessionMeta.label}`, xlsxStyleSub());
  xlsxSetCell(ws,4,0,`Diekspor pada: ${formatDateTimeIdLong(new Date().toISOString())}`, xlsxStyleSub());

  const infoRows = [
    ["Total Pendapatan", totalRevenue, "money"],
    ["Jumlah Transaksi", totalTx, "int"],
    ["Total Produk Terjual (qty)", totalQty, "int"],
    ["Total Pembayaran Cash", cashTotal, "money"],
    ["Total Pembayaran QRIS", qrisTotal, "money"],
  ];
  const startInfo = 6;
  xlsxSetCell(ws,startInfo,0,"Metrik",xlsxStyleHeader());
  xlsxSetCell(ws,startInfo,1,"Nilai",xlsxStyleHeader());
  infoRows.forEach((row, i) => {
    const r = startInfo + 1 + i;
    xlsxSetCell(ws,r,0,row[0], i===0 ? xlsxStyleTotal() : xlsxStyleLabel());
    if (row[2]==="money") xlsxSetCell(ws,r,1,row[1], i===0?xlsxStyleMoneyTotal():xlsxStyleMoney());
    else xlsxSetCell(ws,r,1,row[1], i===0?xlsxStyleIntTotal():xlsxStyleInt());
  });

  const payStart = startInfo + infoRows.length + 3;
  xlsxSetCell(ws,payStart,0,"Ringkasan Metode Pembayaran", xlsxStyleSub());
  const payHeaderR = payStart + 1;
  ["Metode Pembayaran","Jumlah Transaksi","Total Penjualan"].forEach((h,c)=>xlsxSetCell(ws,payHeaderR,c,h,xlsxStyleHeader()));
  const payRows = [
    ["Cash", cashTx.length, cashTotal],
    ["QRIS", qrisTx.length, qrisTotal],
    ["Total", totalTx, totalRevenue],
  ];
  payRows.forEach((row,i)=>{
    const r = payHeaderR + 1 + i;
    const isTotal = row[0] === "Total";
    xlsxSetCell(ws,r,0,row[0], isTotal ? xlsxStyleTotal() : xlsxStyleLabel());
    xlsxSetCell(ws,r,1,row[1], isTotal ? xlsxStyleIntTotal() : xlsxStyleInt());
    xlsxSetCell(ws,r,2,row[2], isTotal ? xlsxStyleMoneyTotal() : xlsxStyleMoney());
  });

  xlsxApplyRef(ws, payHeaderR + 1 + payRows.length, 3);
  ws["!cols"] = [{wch:34},{wch:20},{wch:22}];
  ws["!merges"] = [
    {s:{r:0,c:0},e:{r:0,c:2}},
    {s:{r:1,c:0},e:{r:1,c:2}},
    {s:{r:2,c:0},e:{r:2,c:2}},
    {s:{r:3,c:0},e:{r:3,c:2}},
    {s:{r:4,c:0},e:{r:4,c:2}},
    {s:{r:payStart,c:0},e:{r:payStart,c:2}},
  ];
  ws["!freeze"] = { xSplit:0, ySplit:payHeaderR+1, topLeftCell:`A${payHeaderR+2}`, activePane:"bottomLeft", state:"frozen" };
  return ws;
}

const exportExcelBtn = $("export-excel");

if (exportExcelBtn) {
  exportExcelBtn.onclick = () => {
    const tx = filteredTransactions();
    const detail = flattenSales(tx);

    if (!detail.length) {
      alert("Belum ada data transaksi untuk diekspor pada filter ini.");
      return;
    }
    if (typeof XLSX === "undefined") {
      alert("Pustaka Excel belum termuat. Periksa koneksi internet lalu muat ulang halaman.");
      return;
    }

    try {
      const periodMeta = getReportPeriodMeta();
      const sessionMeta = getReportSessionMeta();
      const summary = tx.map((t) => ({
        "Tanggal Operasional": getTransactionOperationalDateKey(t) || (isNoSessionTransaction(t) ? "Tanpa sesi" : isOrphanTransaction(t) ? "Sesi tidak ditemukan" : ""),
        "Tanggal Transaksi": transactionDate(t),
        "Waktu Transaksi": transactionTime(t) || "-",
        "Tanggal Input": formatDateTime(transactionInputAt(t)),
        "ID Transaksi": t.id,
        "Sesi": t.sessionId || "Tanpa sesi",
        "Jumlah Item Unik": (t.items || []).length,
        "Total Kuantitas": (t.items || []).reduce(
          (s, i) => s + (Number(i.qty) || 0), 0
        ),
        "Total Pembayaran": Number(t.total) || 0,
        "Metode Pembayaran": t.payment || "",
        Sumber: sourceLabel(transactionSource(t)),
        Catatan: t.note || "",
      }));
      const apriori = aprioriRows(tx);

      const wb = XLSX.utils.book_new();
      const wsSummary = buildRingkasanPenjualanSheet(periodMeta, sessionMeta, tx);
      XLSX.utils.book_append_sheet(wb, wsSummary, "Ringkasan Penjualan");

      const wsDetail = buildStyledDataSheet(detail, ["Tanggal Operasional","Tanggal Transaksi","Waktu Transaksi","Tanggal Input","ID Transaksi","Sesi","Nama Menu","Kategori","Size","Suhu","Jumlah","Harga","Subtotal","Metode Pembayaran","Sumber","Catatan"]);
      XLSX.utils.book_append_sheet(wb, wsDetail, "Detail Penjualan");

      const wsTx = buildStyledDataSheet(summary, ["Tanggal Operasional","Tanggal Transaksi","Waktu Transaksi","Tanggal Input","ID Transaksi","Sesi","Jumlah Item Unik","Total Kuantitas","Total Pembayaran","Metode Pembayaran","Sumber","Catatan"]);
      XLSX.utils.book_append_sheet(wb, wsTx, "Ringkasan Transaksi");

      const wsApriori = buildStyledDataSheet(apriori, ["Tanggal Operasional","Tanggal Transaksi","ID Transaksi","Sesi","Itemset","Jumlah Item Unik","Total Kuantitas","Total Pembayaran","Metode Pembayaran","Sumber"]);
      XLSX.utils.book_append_sheet(wb, wsApriori, "Apriori");

      const filename = buildExportFilename(periodMeta, sessionMeta);
      XLSX.writeFile(wb, filename);
      toast("Export Excel berhasil diunduh");
    } catch (error) {
      console.error(error);
      alert("Gagal membuat file Excel. Coba muat ulang halaman lalu ekspor kembali.");
    }
  };
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
function buildBackupFilename(date = new Date()) {
  const day = dateKey(date);
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  const ss = String(date.getSeconds()).padStart(2, "0");
  return `Backup_Studio_Tea_${day}_${hh}-${mm}-${ss}.json`;
}

function createBackupSnapshot() {
  const clone = JSON.parse(JSON.stringify(state && typeof state === "object" ? state : {}));
  if (!Array.isArray(clone.menus)) clone.menus = [];
  if (!Array.isArray(clone.categories)) clone.categories = getCategories();
  if (!Array.isArray(clone.transactions)) clone.transactions = [];
  if (!Array.isArray(clone.sessions)) clone.sessions = [];
  if (!Array.isArray(clone.importBatches)) clone.importBatches = [];
  if (!clone.schemaVersion) clone.schemaVersion = SCHEMA_VERSION;
  return clone;
}

function createBackupPayload(now = new Date()) {
  const snapshot = createBackupSnapshot();
  const exportedAt = now.toISOString();
  return {
    app: "Studio Tea POS",
    appVersion: "1.0",
    backupFormatVersion: 1,
    schemaVersion: Number(snapshot.schemaVersion) || SCHEMA_VERSION,
    storageKey: STORAGE_KEY,
    exportedAt,
    exportedAtLocal: formatDateTimeIdLong(exportedAt),
    counts: {
      menus: snapshot.menus.length,
      categories: snapshot.categories.length,
      transactions: snapshot.transactions.length,
      sessions: snapshot.sessions.length,
      importBatches: snapshot.importBatches.length,
    },
    note: "Cadangan lengkap data Studio Tea POS. Jangan mengubah isi file secara manual.",
    data: snapshot,
  };
}

function exportBackupJson() {
  try {
    const now = new Date();
    const payload = createBackupPayload(now);
    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    downloadBlob(blob, buildBackupFilename(now));
    toast("Backup JSON berhasil diunduh");
  } catch (error) {
    console.error(error);
    alert("Backup gagal dibuat. Coba lagi atau periksa izin unduhan browser.");
  }
}

const backupDataBtn = $("backup-data");
if (backupDataBtn) {
  backupDataBtn.addEventListener("click", exportBackupJson);
}
/* ---------- Inisialisasi ---------- */

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();

    const dialogId = button.dataset.close;
    const dialog = document.getElementById(dialogId);

    if (dialog && dialog.open) {
      dialog.close();
    }
  });
});

updateReportPeriodFields();
resetPreviousForm();
renderAll();
