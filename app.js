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
  {
    name: "Tea Original",
    category: "Tea",
    prices: { "M-ICE": 5000, "L-ICE": 8000 },
  },
  {
    name: "Lemon Tea",
    category: "Tea",
    prices: { "M-ICE": 8000, "L-ICE": 10000 },
  },
  {
    name: "Leci Tea",
    category: "Tea",
    prices: { "M-ICE": 8000, "L-ICE": 10000 },
  },
  {
    name: "Milk Tea",
    category: "Tea",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },
  {
    name: "Thai Tea",
    category: "Tea",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },
  {
    name: "Green Tea",
    category: "Tea",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },

  {
    name: "Sunset Lover",
    category: "Mocktail",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },
  {
    name: "Golden Hour",
    category: "Mocktail",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },
  {
    name: "Fusion Hulk",
    category: "Mocktail",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },
  {
    name: "Blue Ocean",
    category: "Mocktail",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },
  {
    name: "Happy Soda",
    category: "Mocktail",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },

  {
    name: "Americano",
    category: "Coffee",
    prices: { "M-ICE": 15000, "M-HOT": 12000 },
  },
  {
    name: "Kopi Aren",
    category: "Coffee",
    prices: { "M-ICE": 15000, "M-HOT": 12000 },
  },
  {
    name: "Kopi Latte",
    category: "Coffee",
    prices: { "M-ICE": 15000, "M-HOT": 12000 },
  },
  {
    name: "Kopi Signature",
    category: "Coffee",
    prices: { "M-ICE": 15000, "M-HOT": 12000 },
  },
  {
    name: "Matcha Kopi Latte",
    category: "Coffee",
    prices: { "M-ICE": 15000, "M-HOT": 12000 },
  },
  {
    name: "Avocado Coffee",
    category: "Coffee",
    prices: { "M-ICE": 15000, "M-HOT": 12000 },
  },
  { name: "Kopi Caramel", category: "Coffee", prices: { "M-ICE": 18000 } },
  { name: "Americano Peach", category: "Coffee", prices: { "M-ICE": 18000 } },

  {
    name: "Matcha Milk",
    category: "Milk",
    prices: { "M-ICE": 15000, "L-ICE": 18000 },
  },
  {
    name: "Milo Milk",
    category: "Milk",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },
  {
    name: "Chocolate Milk",
    category: "Milk",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },
  {
    name: "Red Milk",
    category: "Milk",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },
  {
    name: "Taro Milk",
    category: "Milk",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },
  {
    name: "Brown Sugar",
    category: "Milk",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },
  {
    name: "Avocado Milk",
    category: "Milk",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },
  {
    name: "Manggo Milk",
    category: "Milk",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },
  {
    name: "Strawberry Milk",
    category: "Milk",
    prices: { "M-ICE": 12000, "L-ICE": 15000 },
  },

  { name: "Teh Hangat", category: "Milk", prices: { "M-HOT": 5000 } },
  { name: "Milk Tea Hangat", category: "Milk", prices: { "M-HOT": 8000 } },
  { name: "Coklat Milk Hangat", category: "Milk", prices: { "M-HOT": 12000 } },
  { name: "Milo Milk Hangat", category: "Milk", prices: { "M-HOT": 12000 } },
  { name: "Green Tea Hangat", category: "Milk", prices: { "M-HOT": 12000 } },
  { name: "Thai Tea Hangat", category: "Milk", prices: { "M-HOT": 12000 } },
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
  const tx = activeTransactions().filter((t) => transactionDate(t) === today);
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
  const variants = defaultVariants();
  Object.entries(entry.prices).forEach(([key, price]) => {
    variants[key] = { active: true, price };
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
  const existing = new Set(state.menus.map((m) => normalizeName(m.name)));
  const addable = REFERENCE_CATALOG.filter(
    (entry) => !existing.has(normalizeName(entry.name))
  );
  const skipped = REFERENCE_CATALOG.length - addable.length;
  if (!addable.length) {
    toast(
      `Semua ${REFERENCE_CATALOG.length} menu referensi sudah ada. Tidak ada duplikasi.`
    );
    return;
  }
  if (
    !confirm(
      `Tambahkan ${addable.length} menu referensi Studio Tea? ${
        skipped ? `${skipped} menu dilewati karena sudah ada. ` : ""
      }Menu yang sudah ada tidak akan diubah.`
    )
  )
    return;
  addable.forEach((entry) => state.menus.push(buildReferenceMenu(entry)));
  saveState();
  toast(
    `Katalog referensi: ${addable.length} menu ditambahkan, ${skipped} dilewati.`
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

function sessionOverlapsRange(session, range) {
  if (!range) return true; // Semua Periode
  const from = range.from || "";
  const to = range.to || "";
  // If range invalid/incomplete, do not exclude by session range here (transaction filter handles date inputs)
  if (!from && !to) return true;
  const start = sessionStartDay(session);
  const end = sessionEndDay(session);
  if (!start) return false;
  const fromBound = from || "0000-01-01";
  const toBound = to || "9999-12-31";
  return start <= toBound && end >= fromBound;
}

function sessionClockLabel(session) {
  const start = timeText(session?.startedAt);
  if (session?.status === "open") return `${start}–Sedang berlangsung`;
  const end = session?.closedAt ? timeText(session.closedAt) : "-";
  return `${start}–${end}`;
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

  const options = [
    '<option value="Semua">Semua Sesi — Seluruh sesi operasional</option>',
    '<option value="__NO_SESSION__">Tanpa Sesi — Transaksi historis/import tanpa sesi</option>',
  ].concat(
    visibleSessions.map((sess) => {
      const no = numberMap.get(sess.id);
      const labelNo = no ? `Sesi ${no}` : "Sesi";
      const dateLabel = sessionStartDay(sess) ? dateText(sessionStartDay(sess)) : "-";
      const sum = sessionSummary(sess); // transaksi aktif (non-batal) dengan sessionId sesuai sesi
      const meta = `${labelNo} — ${dateLabel} — ${sessionClockLabel(sess)} — ${sessionStatusLabel(sess)} — ${sum.count} transaksi — ${money(sum.total)}`;
      return `<option value="${escapeHtml(sess.id)}">${escapeHtml(meta)}</option>`;
    })
  );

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
      if (
        sessionFilter !== "Semua" &&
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
            }</span></td><td>${
              t.status === "DIBATALKAN"
                ? "-"
                : `<button class="danger-btn" data-cancel="${escapeHtml(
                    t.id
                  )}">Batalkan</button>`
            }</td></tr>`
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
  tanggal: ["tanggal", "tgl", "date", "transaction date"],
  waktu: ["waktu", "jam", "time", "transaction time"],
  "id transaksi": [
    "id transaksi",
    "id",
    "transaction id",
    "kode transaksi",
    "no transaksi",
  ],
  "nama menu": ["nama menu", "menu", "nama produk", "produk", "item"],
  kategori: ["kategori", "category"],
  size: ["size", "ukuran"],
  suhu: ["suhu", "temp", "temperature"],
  jumlah: ["jumlah", "qty", "quantity", "kuantitas"],
  harga: ["harga", "harga satuan", "price", "unit price"],
  subtotal: ["subtotal", "total harga", "line total"],
  pembayaran: [
    "pembayaran",
    "metode pembayaran",
    "payment method",
    "payment",
    "metode bayar",
  ],
  catatan: ["catatan", "note", "notes", "keterangan"],
};
const IMPORT_REQUIRED_HEADERS = [
  "tanggal",
  "id transaksi",
  "nama menu",
  "jumlah",
  "harga",
  "pembayaran",
];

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
    const sheetName = workbook.SheetNames[0];
    if (!sheetName) throw new Error("File Excel tidak memiliki sheet data.");
    const matrix = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], {
      header: 1,
      defval: "",
      raw: true,
    });
    const headerIndex = matrix.findIndex(
      (row) =>
        Array.isArray(row) &&
        row.some((cell) => String(cell == null ? "" : cell).trim() !== "")
    );
    if (headerIndex < 0)
      throw new Error(
        "File kosong. Tidak ada baris judul/data yang dapat dibaca."
      );

    const headerRow = matrix[headerIndex] || [];
    const headerMap = {};
    headerRow.forEach((cell, index) => {
      const key = normalizeHeader(cell);
      if (!key) return;
      for (const [canonical, aliases] of Object.entries(
        IMPORT_HEADER_ALIASES
      )) {
        if (aliases.includes(key) && headerMap[canonical] == null)
          headerMap[canonical] = index;
      }
    });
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
          rawTime < 1 &&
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
        raw,
        rawText: rawRowText(raw),
      });
    });

    if (!validRows.length && !invalidRows.length)
      throw new Error(
        "File tidak berisi baris data. Isi minimal satu transaksi pada template."
      );

    const grouped = groupImportRows(validRows);
    const allInvalid = invalidRows.concat(grouped.invalidRows);
    const hashSeen =
      (state.importBatches || []).find((batch) => batch.hash === hash) || null;
    importPreview = {
      fileName: file.name,
      fileSize: file.size,
      hash,
      hashSeen,
      rowCount: validRows.length + invalidRows.length,
      validRows,
      invalidRows: allInvalid,
      transactions: grouped.transactions,
    };

    renderImportPreview();
    if (allInvalid.length) {
      setImportStatus(
        `Validasi selesai: ${grouped.transactions.length} transaksi valid, tetapi ada ${allInvalid.length} baris bermasalah. Import diblokir sampai file diperbaiki.`,
        "error"
      );
    } else if (hashSeen) {
      setImportStatus(
        `File ini pernah diimpor pada ${formatDateTime(
          hashSeen.importedAt
        )} (batch ${
          hashSeen.id
        }). Import ulang dicegah agar tidak menggandakan data.`,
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
  groups.forEach((rows, id) => {
    const first = rows[0];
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
      if (
        (row.time || "") !== (first.time || "") &&
        (row.time || "") &&
        (first.time || "")
      ) {
        invalidRows.push({
          rowNumber: row.rowNumber,
          raw: row.raw,
          rawText: row.rawText,
          reason: `Waktu berbeda dari baris lain dengan ID ${id}.`,
          suggestion: `Samakan waktu (${first.time}) untuk seluruh baris dengan ID yang sama.`,
        });
        return false;
      }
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
    const txTime = keep.find((r) => r.time)?.time || "";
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
      items,
      total: items.reduce((sum, item) => sum + item.subtotal, 0),
      importMeta: {
        rowStart: Math.min(...keep.map((row) => row.rowNumber)),
        rowEnd: Math.max(...keep.map((row) => row.rowNumber)),
      },
    });
  });
  transactions.sort((a, b) => a.importMeta.rowStart - b.importMeta.rowStart);
  return { transactions, invalidRows };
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
  const skip = $("skip-duplicates").checked;
  const existing = new Set(
    state.transactions.map((t) => String(t.id).trim().toLowerCase())
  );
  const details = importConflictDetails();
  // never overwrite different-content conflicts automatically
  const blockedIds = new Set(
    details.different.map((d) => String(d.incoming.id).trim().toLowerCase())
  );
  return importPreview.transactions.filter((t) => {
    const key = String(t.id).trim().toLowerCase();
    if (blockedIds.has(key)) return false;
    if (!existing.has(key)) return true;
    return !!skip; // identical/duplicate existing: only when user chooses skip (i.e. do not import)
  });
}

function updateImportControls() {
  if (!importPreview) return;
  const conflicts = importConflicts();
  const details = importConflictDetails();
  const skip = $("skip-duplicates").checked;
  const selected = importTransactionsToSave();
  const hidden = conflicts.length === 0 && !importPreview.hashSeen;
  $("skip-duplicates-wrap").hidden = hidden;
  $("import-actions").hidden = false;
  $("download-errors").hidden = importPreview.invalidRows.length === 0;

  let disabled = true;
  let message = "";
  let type = "warn";
  if (importPreview.invalidRows.length) {
    message = `Import diblokir: ${importPreview.invalidRows.length} baris bermasalah. Perbaiki file lalu unggah ulang. Tidak ada data yang disimpan sebagian.`;
    type = "error";
  } else if (details.different.length) {
    message = `Ditemukan ${
      details.different.length
    } ID konflik dengan isi berbeda (${details.different
      .slice(0, 5)
      .map((d) => d.incoming.id)
      .join(
        ", "
      )}). Import diblokir untuk ID tersebut agar data lama tidak tertimpa. Perbaiki ID/isi file atau hapus baris konflik.`;
    type = "error";
  } else if (!selected.length) {
    message = conflicts.length
      ? "Tidak ada transaksi baru untuk disimpan. Semua ID bentrok adalah duplikat identik/ID sudah ada dan dilewati."
      : "Tidak ada transaksi baru untuk disimpan.";
    type = "error";
  } else if (importPreview.hashSeen && !skip && conflicts.length) {
    message = `File ini pernah diimpor (hash sama). Ditemukan ${conflicts.length} ID yang sudah ada. Centang "Lewati ID yang sudah ada" untuk melanjutkan tanpa menimpa data lama.`;
    type = "warn";
  } else if (conflicts.length && !skip) {
    message = `Ditemukan ${conflicts.length} ID yang sudah ada (${details.identical.length} identik, ${details.different.length} berbeda isi). Centang "Lewati ID yang sudah ada" untuk melewati duplikat identik.`;
    type = "warn";
  } else {
    disabled = false;
    message = `Siap mengimpor ${selected.length} transaksi baru${
      conflicts.length
        ? ` dan melewati ${conflicts.length} ID duplikat/yang sudah ada`
        : ""
    }. Data belum disimpan sebelum tombol konfirmasi ditekan.`;
    type = "success";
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
  const conflicts = importConflicts();
  const details = importConflictDetails();
  const txPreview = importPreview.transactions.slice(0, 25);
  $("import-preview").innerHTML = `
    <div class="import-stats">
      <div class="import-stat"><span>Baris dibaca</span><strong>${
        importPreview.rowCount
      }</strong></div>
      <div class="import-stat"><span>Transaksi valid</span><strong>${
        importPreview.transactions.length
      }</strong></div>
      <div class="import-stat"><span>Baris bermasalah</span><strong>${
        importPreview.invalidRows.length
      }</strong></div>
      <div class="import-stat"><span>ID sudah ada</span><strong>${
        conflicts.length
      }</strong></div>
      <div class="import-stat"><span>Duplikat identik</span><strong>${
        details.identical.length
      }</strong></div>
      <div class="import-stat"><span>Konflik isi berbeda</span><strong>${
        details.different.length
      }</strong></div>
    </div>
    <p class="batch-meta">File: <strong>${escapeHtml(
      importPreview.fileName
    )}</strong> · Hash: <code>${escapeHtml(
    importPreview.hash.slice(0, 16)
  )}…</code></p>
    <h4 class="preview-title">Transaksi hasil pengelompokan ID</h4>
    ${
      txPreview.length
        ? `<div class="table-wrap wrap"><table><thead><tr><th>BARIS</th><th>ID TRANSAKSI</th><th>TANGGAL</th><th>ITEM</th><th>PEMBAYARAN</th><th>TOTAL</th></tr></thead><tbody>${txPreview
            .map(
              (t) =>
                `<tr><td>${t.importMeta.rowStart}${
                  t.importMeta.rowEnd !== t.importMeta.rowStart
                    ? `–${t.importMeta.rowEnd}`
                    : ""
                }</td><td><strong>${escapeHtml(
                  t.id
                )}</strong></td><td>${dateText(
                  t.transactionDate
                )}</td><td>${t.items
                  .map(
                    (i) =>
                      `${escapeHtml(i.name)}${
                        i.size
                          ? ` (${escapeHtml(i.size)}/${escapeHtml(i.temp)})`
                          : ""
                      } ×${i.qty}`
                  )
                  .join("<br>")}</td><td>${escapeHtml(
                  t.payment
                )}</td><td>${money(t.total)}</td></tr>`
            )
            .join("")}</tbody></table></div>${
            importPreview.transactions.length > 25
              ? '<p class="footnote">Menampilkan 25 transaksi pertama. Seluruh transaksi valid akan disimpan setelah konfirmasi.</p>'
              : ""
          }`
        : '<div class="empty-table">Tidak ada transaksi valid.</div>'
    }
    ${
      importPreview.invalidRows.length
        ? `<h4 class="preview-title error-text">Baris bermasalah (${
            importPreview.invalidRows.length
          })</h4><div class="table-wrap wrap"><table class="error-table"><thead><tr><th>BARIS EXCEL</th><th>DATA</th><th>ALASAN</th><th>SARAN PERBAIKAN</th></tr></thead><tbody>${importPreview.invalidRows
            .map(
              (row) =>
                `<tr><td><strong>${row.rowNumber}</strong></td><td>${escapeHtml(
                  row.rawText
                )}</td><td>${escapeHtml(row.reason)}</td><td>${escapeHtml(
                  row.suggestion
                )}</td></tr>`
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
  ];
  const sheet = XLSX.utils.aoa_to_sheet([headers]);
  sheet["!cols"] = headers.map(() => ({ wch: 18 }));
  const guide = XLSX.utils.aoa_to_sheet([
    ["PETUNJUK IMPORT TRANSAKSI STUDIO TEA"],
    [
      "1. Isi satu baris untuk setiap jenis item. Baris dengan ID transaksi sama digabung menjadi satu transaksi.",
    ],
    ["2. Tanggal: DD/MM/YYYY atau YYYY-MM-DD, contoh 08/12/2026."],
    [
      "3. ID Transaksi wajib unik, contoh TRX001. ID yang sudah ada tidak akan ditimpa.",
    ],
    [
      "4. Nama Menu harus sama dengan katalog Studio Tea. Menu tidak dibuat otomatis.",
    ],
    [
      "5. Size: M atau L. Suhu: ICE atau HOT. Kosongkan keduanya untuk menu Food.",
    ],
    [
      "6. Jumlah: bilangan bulat > 0. Harga: angka 0 atau lebih (tanpa titik ribuan lebih aman).",
    ],
    ["7. Pembayaran: Cash atau QRIS."],
    ["8. Catatan opsional."],
    ["9. Jangan mengubah nama kolom pada sheet Transaksi."],
  ]);
  const example = XLSX.utils.aoa_to_sheet([
    headers,
    [
      "08/12/2026",
      "10:15",
      "TRX001",
      "Thai Tea",
      "Tea",
      "M",
      "ICE",
      2,
      12000,
      24000,
      "Cash",
      "Contoh",
    ],
    [
      "08/12/2026",
      "10:15",
      "TRX001",
      "Chocolate Milk",
      "Milk",
      "M",
      "ICE",
      1,
      12000,
      12000,
      "Cash",
      "Contoh",
    ],
    [
      "08/12/2026",
      "11:00",
      "TRX002",
      "Tea Original",
      "Tea",
      "M",
      "ICE",
      1,
      5000,
      5000,
      "QRIS",
      "Contoh",
    ],
  ]);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, sheet, "Transaksi");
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
      "Masih ada baris bermasalah. Perbaiki file dan unggah ulang. Import tidak dijalankan sebagian."
    );
    return;
  }
  const conflicts = importConflicts();
  const details = importConflictDetails();
  if (details.different.length) {
    alert(
      "Ada ID transaksi yang sudah ada tetapi isinya berbeda. Perbaiki ID/isi file terlebih dahulu. Data lama tidak akan ditimpa."
    );
    return;
  }
  if (conflicts.length && !$("skip-duplicates").checked) {
    alert(
      'Ada ID transaksi yang sudah ada. Centang "Lewati ID yang sudah ada" untuk memutuskan, atau perbaiki file.'
    );
    return;
  }
  const selected = importTransactionsToSave();
  if (!selected.length) {
    alert("Tidak ada transaksi baru untuk disimpan.");
    return;
  }
  if (
    !confirm(
      `Simpan ${selected.length} transaksi dari file "${
        importPreview.fileName
      }"? ${
        conflicts.length
          ? `${conflicts.length} ID yang sudah ada akan dilewati.`
          : ""
      }`
    )
  )
    return;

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
    transactionTime: "",
    createdAt: t.createdAt,
    inputAt: now.toISOString(),
    source: "import",
    note: t.note || "",
    payment: t.payment,
    status: "BERHASIL",
    items: t.items.map((item) => ({ ...item })),
    total: t.total,
    importBatch: batchId,
  }));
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
  };
  const txSnapshot = state.transactions.slice();
  const batchSnapshot = (state.importBatches || []).slice();
  state.transactions.push(...payload);
  state.importBatches.push(batch);
  if (!persistState()) {
    state.transactions = txSnapshot;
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
  $("import-actions").hidden = true;
  $(
    "import-preview"
  ).innerHTML = `<div class="success-box"><strong>Import berhasil.</strong><br>${
    payload.length
  } transaksi disimpan dalam batch <strong>${escapeHtml(
    batchId
  )}</strong>. Tidak ada transaksi lama yang diubah atau ditimpa.</div>`;
  setImportStatus(
    `Berhasil menyimpan ${payload.length} transaksi. Batch ${batchId} tercatat dan hash file disimpan untuk mencegah import ulang.`,
    "success"
  );
  saveState();
  toast(`${payload.length} transaksi berhasil diimpor`);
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
function getAprioriTransactions(sourceTransactions) {
  return sourceTransactions
    .map((t) => {
      const labels = [];
      const seen = new Set();
      (t.items || []).forEach((item) => {
        const label = aprioriItemLabel(item);
        const key = normalizeName(label);
        if (!key || seen.has(key)) return;
        seen.add(key);
        labels.push(label);
      });
      return {
        id: t.id,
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
      const day = transactionDate(t);
      if (!day) return false;
      if (period === "daily" && day !== dayFilter) return false;
      if (
        period === "monthly" &&
        (!monthFilter || day.slice(0, 7) !== monthFilter)
      )
        return false;
      if (
        period === "yearly" &&
        (!Number.isFinite(yearFilter) || day.slice(0, 4) !== String(yearFilter))
      )
        return false;
      if (period === "range") {
        if (invalidRange) return false;
        if (from && day < from) return false;
        if (to && day > to) return false;
      }
      // Preset periode baru (Hari Ini/Kemarin/7 Hari Terakhir/Bulan Ini) memakai rentang tanggal lokal.
      if (["today", "yesterday", "last7", "this_month"].includes(period) && presetRange) {
        if (presetRange.from && day < presetRange.from) return false;
        if (presetRange.to && day > presetRange.to) return false;
      }
      // "all" / Semua Periode: tanpa batas tanggal.
      if (payment !== "Semua" && t.payment !== payment) return false;
      if (source !== "Semua" && transactionSource(t) !== source) return false;
      if (sessionFilter === "__NO_SESSION__" && t.sessionId) return false;
      if (
        sessionFilter !== "Semua" &&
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
}

function flattenSales(transactions) {
  return transactions.flatMap((t) =>
    (t.items || []).map((i) => {
      const qtyValue = i.qty != null ? i.qty : i.quantity;
      const qty = Number(qtyValue) || 0;
      const price = Number(i.price) || 0;
      const subtotalValue =
        i.subtotal != null ? Number(i.subtotal) : price * qty;
      return {
        "Tanggal Transaksi": transactionDate(t),
        "Waktu Transaksi": transactionTime(t) || "—",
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
        Catatan: t.note || "",
      };
    })
  );
}

function aprioriRows(transactions) {
  return transactions.map((t) => {
    const items = [];
    const seen = new Set();
    (t.items || []).forEach((item) => {
      const label = aprioriItemLabel(item);
      if (!seen.has(label)) {
        seen.add(label);
        items.push(label);
      }
    });
    return {
      "Tanggal Transaksi": transactionDate(t),
      "ID Transaksi": t.id,
      Itemset: items.join(", "),
      "Jumlah Item Unik": items.length,
      "Total Kuantitas": (t.items || []).reduce(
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

function renderSessionReport(filteredTx) {
  if (!$("session-report")) return;
  const tx = Array.isArray(filteredTx) ? filteredTx : filteredTransactions();
  const sessionFilter = $("report-session") ? $("report-session").value : "Semua";
  const sessions = [...(state.sessions || [])].sort(
    (a, b) => new Date(b.startedAt || 0) - new Date(a.startedAt || 0)
  );
  if (!sessions.length) {
    $("session-report").innerHTML =
      '<div class="empty-table">Belum ada sesi operasional. Transaksi historis tanpa sesi tetap muncul di laporan kalender.</div>';
    return;
  }

  // Ringkasan per sesi dihitung dari transaksi TERFILTER (sumber sama dengan kartu/preview/export/Apriori).
  const summaryBySession = new Map();
  tx.forEach((t) => {
    if (!t.sessionId) return;
    const cur = summaryBySession.get(t.sessionId) || { count: 0, total: 0, cash: 0, qris: 0 };
    cur.count += 1;
    const total = Number(t.total) || 0;
    cur.total += total;
    if (t.payment === "Cash") cur.cash += total;
    if (t.payment === "QRIS") cur.qris += total;
    summaryBySession.set(t.sessionId, cur);
  });

  const visibleSessions = sessions.filter((sess) => {
    if (sessionFilter === "Semua") return true;
    if (sessionFilter === "__NO_SESSION__") return false;
    return sess.id === sessionFilter;
  });

  const noSessionTx = tx.filter((t) => !t.sessionId);
  const noSessionSummary = noSessionTx.reduce((acc, t) => {
    acc.count += 1;
    const total = Number(t.total) || 0;
    acc.total += total;
    if (t.payment === "Cash") acc.cash += total;
    if (t.payment === "QRIS") acc.qris += total;
    return acc;
  }, { count: 0, total: 0, cash: 0, qris: 0 });

  const rows = visibleSessions.map((sess) => {
    const sum = summaryBySession.get(sess.id) || { count: 0, total: 0, cash: 0, qris: 0 };
    const end = sess.closedAt
      ? new Date(sess.closedAt).getTime()
      : Date.now();
    const dur = sess.startedAt
      ? formatDuration(end - new Date(sess.startedAt).getTime())
      : "-";
    const note = sess.note ? escapeHtml(sess.note) : "-";
    const edited = sess.lastEditedAt ? ` <small>(diubah ${formatDateTime(sess.lastEditedAt)})</small>` : "";
    return `<tr><td><strong>${escapeHtml(sess.id)}</strong></td><td>${
      sess.startedAt ? formatDateTime(sess.startedAt) : "-"
    }</td><td>${
      sess.closedAt ? formatDateTime(sess.closedAt) : "-"
    }</td><td>${dur}</td><td>${sum.count}</td><td>${money(
      sum.total
    )}</td><td>${money(sum.cash)}</td><td>${money(
      sum.qris
    )}</td><td><span class="status ${sess.status === "open" ? "" : "off"}">${
      sess.status === "open" ? "Aktif" : "Tutup"
    }</span></td><td>${note}${edited}</td><td><button class="secondary-btn" data-edit-session="${escapeHtml(sess.id)}">Catatan</button></td></tr>`;
  });

  const showNoSessionRow = sessionFilter === "Semua" || sessionFilter === "__NO_SESSION__";
  const noSessionRow = showNoSessionRow
    ? `<tr><td><strong>Tanpa Sesi</strong></td><td>-</td><td>-</td><td>-</td><td>${noSessionSummary.count}</td><td>${money(noSessionSummary.total)}</td><td>${money(noSessionSummary.cash)}</td><td>${money(noSessionSummary.qris)}</td><td><span class="status off">Non-sesi</span></td><td>Transaksi historis/import tanpa sessionId</td><td>-</td></tr>`
    : "";

  const body = (rows.join("") + noSessionRow);
  if (!body) {
    $("session-report").innerHTML =
      '<div class="empty-table">Tidak ada sesi yang sesuai dengan filter laporan.</div>';
    return;
  }

  $(
    "session-report"
  ).innerHTML = `<table><thead><tr><th>ID SESI</th><th>MULAI</th><th>SELESAI</th><th>DURASI</th><th>JUMLAH TRANSAKSI</th><th>TOTAL</th><th>CASH</th><th>QRIS</th><th>STATUS</th><th>CATATAN</th><th>AKSI</th></tr></thead><tbody>${body}</tbody></table>`;
  $("session-report").querySelectorAll("[data-edit-session]").forEach((btn) => {
    btn.onclick = () => editSessionNote(btn.dataset.editSession);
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
  $("sales-preview").innerHTML = rows.length
    ? `<table><thead><tr><th>TANGGAL TRANSAKSI</th><th>ID TRANSAKSI</th><th>NAMA MENU</th><th>KATEGORI</th><th>SIZE</th><th>SUHU</th><th>HARGA</th><th>JUMLAH</th><th>SUBTOTAL</th><th>METODE</th><th>SUMBER</th></tr></thead><tbody>${rows
        .slice(0, 10)
        .map(
          (r) =>
            `<tr><td>${r["Tanggal Transaksi"]}</td><td><strong>${escapeHtml(
              r["ID Transaksi"]
            )}</strong></td><td>${escapeHtml(
              r["Nama Menu"]
            )}</td><td>${escapeHtml(r.Kategori)}</td><td>${escapeHtml(
              r.Size
            )}</td><td>${escapeHtml(r.Suhu)}</td><td>${money(
              r.Harga
            )}</td><td>${r.Jumlah}</td><td>${money(
              r.Subtotal
            )}</td><td>${escapeHtml(
              r["Metode Pembayaran"]
            )}</td><td>${escapeHtml(r.Sumber)}</td></tr>`
        )
        .join("")}</tbody></table>`
    : '<div class="empty-table">Tidak ada transaksi yang cocok dengan filter laporan.</div>';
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
  } else if (sessionMeta.mode === "no_session") {
    name = `Laporan_Studio_Tea_Tanpa_Sesi_${periodMeta.filePeriod}`;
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
  xlsxSetCell(ws,1,0,"Studio Tea POS — Ringkasan Penjualan", xlsxStyleSub());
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
        "Tanggal Transaksi": transactionDate(t),
        "Waktu Transaksi": transactionTime(t) || "—",
        "Tanggal Input": formatDateTime(transactionInputAt(t)),
        "ID Transaksi": t.id,
        "Jumlah Item Unik": (t.items || []).length,
        "Total Kuantitas": (t.items || []).reduce(
          (s, i) => s + (Number(i.qty) || 0), 0
        ),
        "Total Pembayaran": Number(t.total) || 0,
        "Metode Pembayaran": t.payment || "",
        Sumber: sourceLabel(transactionSource(t)),
        Sesi: t.sessionId || "Tanpa sesi",
        Catatan: t.note || "",
      }));
      const apriori = aprioriRows(tx);

      const wb = XLSX.utils.book_new();
      const wsSummary = buildRingkasanPenjualanSheet(periodMeta, sessionMeta, tx);
      XLSX.utils.book_append_sheet(wb, wsSummary, "Ringkasan Penjualan");

      const wsDetail = buildStyledDataSheet(detail, ["Tanggal Transaksi","Waktu Transaksi","Tanggal Input","ID Transaksi","Nama Menu","Kategori","Size","Suhu","Jumlah","Harga","Subtotal","Metode Pembayaran","Sumber","Catatan"]);
      XLSX.utils.book_append_sheet(wb, wsDetail, "Detail Penjualan");

      const wsTx = buildStyledDataSheet(summary, ["Tanggal Transaksi","Waktu Transaksi","Tanggal Input","ID Transaksi","Jumlah Item Unik","Total Kuantitas","Total Pembayaran","Metode Pembayaran","Sumber","Sesi","Catatan"]);
      XLSX.utils.book_append_sheet(wb, wsTx, "Ringkasan Transaksi");

      const wsApriori = buildStyledDataSheet(apriori, ["Tanggal Transaksi","ID Transaksi","Itemset","Jumlah Item Unik","Total Kuantitas","Total Pembayaran","Metode Pembayaran","Sumber"]);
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
if ($("backup-data")) $("backup-data").onclick = () => {
$("backup-data").onclick = () => {
  try {
    const payload = {
      app: "Studio Tea POS",
      storageKey: STORAGE_KEY,
      exportedAt: new Date().toISOString(),
      note: "Cadangan lengkap menu dan transaksi. Jangan mengubah isi file.",
      data: state,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    downloadBlob(blob, `Backup_Studio_Tea_${dateKey(new Date())}.json`);
    toast("Backup JSON berhasil diunduh");
  } catch {
    alert("Backup gagal dibuat. Coba lagi atau periksa izin unduhan browser.");
  }
};
};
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
