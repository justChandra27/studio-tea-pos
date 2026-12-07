const $ = (id) => document.getElementById(id);
const STORAGE_KEY = 'studioTeaTemporaryPOS_v1';
const VARIANT_KEYS = ['M-ICE', 'M-HOT', 'L-ICE', 'L-HOT'];
const VARIANT_META = {
  'M-ICE': { size: 'M', temp: 'ICE', label: 'M — ICE' },
  'M-HOT': { size: 'M', temp: 'HOT', label: 'M — HOT' },
  'L-ICE': { size: 'L', temp: 'ICE', label: 'L — ICE' },
  'L-HOT': { size: 'L', temp: 'HOT', label: 'L — HOT' }
};
const CATEGORIES = ['Semua', 'Tea', 'Coffee', 'Milk', 'Mocktail', 'Food'];
let activeCategory = 'Semua';
let selectedPayment = 'Cash';
let cart = [];
let toastTimer;

function positiveNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : null;
}

function storedPrice(value) {
  if (value === '' || value == null) return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

function defaultVariants() {
  return {
    'M-ICE': { active: false, price: null },
    'M-HOT': { active: false, price: null },
    'L-ICE': { active: false, price: null },
    'L-HOT': { active: false, price: null }
  };
}

function cleanVariant(source) {
  return {
    active: !!(source && source.active),
    price: source ? storedPrice(source.price) : null
  };
}

function normalizeMenu(menu) {
  if (!menu || typeof menu !== 'object') return null;
  const category = menu.category || 'Tea';
  const isFood = menu.type === 'food' || category === 'Food';
  if (isFood) {
    const next = { ...menu, category: 'Food', type: 'food', price: positiveNumber(menu.price) };
    delete next.variants;
    delete next.prices;
    delete next.ice;
    delete next.hot;
    return next;
  }
  const variants = defaultVariants();
  if (menu.variants && typeof menu.variants === 'object') {
    VARIANT_KEYS.forEach((key) => {
      if (menu.variants[key]) variants[key] = cleanVariant(menu.variants[key]);
    });
  } else if (menu.prices && typeof menu.prices === 'object') {
    const ice = menu.ice !== false;
    const hot = menu.hot !== false;
    const medium = positiveNumber(menu.prices.M);
    const large = positiveNumber(menu.prices.L);
    variants['M-ICE'] = { active: ice && medium != null, price: medium };
    variants['M-HOT'] = { active: hot && medium != null, price: medium };
    variants['L-ICE'] = { active: ice && large != null, price: large };
    variants['L-HOT'] = { active: hot && large != null, price: large };
  }
  return { ...menu, category, type: 'beverage', variants };
}

function loadState() {
  let data;
  try {
    data = JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    data = null;
  }
  if (!data || typeof data !== 'object') data = { menus: [], transactions: [] };
  if (!Array.isArray(data.menus)) data.menus = [];
  if (!Array.isArray(data.transactions)) data.transactions = [];

  let changed = false;
  const original = JSON.stringify(data.menus);
  data.menus = data.menus.map((menu) => normalizeMenu(menu)).filter(Boolean);
  if (JSON.stringify(data.menus) !== original) changed = true;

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

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  renderAll();
}

function money(n) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(n) || 0);
}

function dateKey(value) {
  const d = new Date(value);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function dateText(value) {
  return new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value));
}

function timeText(value) {
  return new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' }).format(new Date(value));
}

function activeTransactions() {
  return state.transactions.filter((t) => t.status !== 'DIBATALKAN');
}

function toast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function activeVariants(menu) {
  if (!menu || menu.type === 'food' || !menu.variants) return [];
  return VARIANT_KEYS
    .map((key) => {
      const config = menu.variants[key] || {};
      const price = positiveNumber(config.price);
      return { key, ...VARIANT_META[key], active: !!config.active, price };
    })
    .filter((variant) => variant.active && variant.price != null);
}

const pageInfo = {
  dashboard: ['RINGKASAN', 'Dashboard'],
  pos: ['PENJUALAN', 'Transaksi'],
  menus: ['KATALOG PRODUK', 'Manajemen Menu'],
  history: ['AKTIVITAS KASIR', 'Riwayat Transaksi'],
  sales: ['DATASET PENELITIAN', 'Data Penjualan']
};

function go(page) {
  document.querySelectorAll('.page').forEach((p) => p.classList.toggle('active', p.id === `page-${page}`));
  document.querySelectorAll('.nav-link').forEach((b) => b.classList.toggle('active', b.dataset.page === page));
  $('page-eyebrow').textContent = pageInfo[page][0];
  $('page-title').textContent = pageInfo[page][1];
  if (page === 'pos') renderPOS();
  if (page === 'menus') renderMenus();
  if (page === 'history') renderHistory();
  if (page === 'sales') renderSales();
  window.scrollTo(0, 0);
}

document.querySelectorAll('.nav-link').forEach((b) => b.addEventListener('click', () => go(b.dataset.page)));
document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => go(b.dataset.go)));
$('quick-sale').onclick = () => go('pos');
$('today-label').textContent = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
$('cart-date').textContent = dateText(new Date());

function renderAll() {
  renderDashboard();
  if ($('page-pos').classList.contains('active')) renderPOS();
  if ($('page-menus').classList.contains('active')) renderMenus();
  if ($('page-history').classList.contains('active')) renderHistory();
  if ($('page-sales').classList.contains('active')) renderSales();
}

function renderDashboard() {
  const today = dateKey(new Date());
  const tx = activeTransactions().filter((t) => dateKey(t.createdAt) === today);
  $('stat-revenue').textContent = money(tx.reduce((s, t) => s + t.total, 0));
  $('stat-orders').textContent = tx.length;
  $('stat-items').textContent = tx.reduce((s, t) => s + t.items.reduce((a, i) => a + i.qty, 0), 0);
  $('stat-menus').textContent = state.menus.length;

  const recent = [...state.transactions].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 6);
  $('dashboard-recent').innerHTML = recent.length
    ? `<table><thead><tr><th>ID TRANSAKSI</th><th>WAKTU</th><th>TOTAL</th><th>STATUS</th></tr></thead><tbody>${recent.map((t) => `<tr><td><strong>${t.id}</strong></td><td>${timeText(t.createdAt)}</td><td>${money(t.total)}</td><td><span class="status ${t.status === 'DIBATALKAN' ? 'cancelled' : ''}">${t.status === 'DIBATALKAN' ? 'Dibatalkan' : 'Berhasil'}</span></td></tr>`).join('')}</tbody></table>`
    : '<div class="empty-table">Belum ada transaksi yang dicatat.</div>';

  const cash = tx.filter((t) => t.payment === 'Cash').reduce((s, t) => s + t.total, 0);
  const qris = tx.filter((t) => t.payment === 'QRIS').reduce((s, t) => s + t.total, 0);
  $('payment-summary').innerHTML = `<div class="payment-line"><span>Cash</span><strong>${money(cash)}</strong></div><div class="payment-line"><span>QRIS</span><strong>${money(qris)}</strong></div><div class="payment-line"><span>Total omzet</span><strong>${money(cash + qris)}</strong></div>`;
}

function menuCardPrice(menu) {
  if (menu.type === 'food') return menu.price ? `Makanan · ${money(menu.price)}` : 'Harga belum diatur';
  const variants = activeVariants(menu);
  return variants.length
    ? variants.map((v) => `${escapeHtml(v.label)} · ${money(v.price)}`).join('<br>')
    : 'Tidak ada varian aktif';
}

function renderPOS() {
  const q = $('menu-search').value.toLowerCase();
  const menus = state.menus.filter((m) => (activeCategory === 'Semua' || m.category === activeCategory) && m.name.toLowerCase().includes(q));
  $('menu-count').textContent = `${state.menus.length} menu`;
  $('category-tabs').innerHTML = CATEGORIES.map((c) => `<button class="category-tab ${activeCategory === c ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('');
  document.querySelectorAll('[data-cat]').forEach((b) => {
    b.onclick = () => {
      activeCategory = b.dataset.cat;
      renderPOS();
    };
  });
  $('pos-menu-grid').innerHTML = menus.length
    ? menus.map((m) => `<button class="menu-card" data-pick="${m.id}"><span class="category">${escapeHtml(m.category)}${m.type === 'food' ? ' · MAKANAN' : ''}</span><strong>${escapeHtml(m.name)}</strong><small>${menuCardPrice(m)}</small></button>`).join('')
    : '<div class="empty-table">Menu tidak ditemukan. Tambahkan menu melalui Manajemen Menu.</div>';
  document.querySelectorAll('[data-pick]').forEach((b) => {
    b.onclick = () => {
      const menu = state.menus.find((m) => m.id === b.dataset.pick);
      if (!menu) return;
      if (menu.type === 'food') addFoodToCart(menu);
      else openVariant(menu.id);
    };
  });
  renderCart();
}

$('menu-search').addEventListener('input', renderPOS);

function addToCart(item) {
  const found = cart.find((i) => i.key === item.key);
  if (found) found.qty += 1;
  else cart.push({ ...item, qty: 1 });
  renderCart();
}

function addFoodToCart(menu) {
  const price = positiveNumber(menu.price);
  if (!price) {
    toast('Harga menu Food belum diatur.');
    return;
  }
  addToCart({
    key: `${menu.id}|FOOD`,
    menuId: menu.id,
    name: menu.name,
    category: menu.category,
    type: 'food',
    size: '',
    temp: '',
    price
  });
  toast('Menu ditambahkan ke pesanan');
}

function openVariant(id) {
  const menu = state.menus.find((x) => x.id === id);
  if (!menu) return;
  const variants = activeVariants(menu);
  if (!variants.length) {
    toast('Menu ini belum memiliki varian aktif.');
    return;
  }
  $('variant-menu-id').value = id;
  $('variant-title').textContent = menu.name;
  $('variant-options').innerHTML = variants.map((v, index) => `<label class="variant-option"><input type="radio" name="variant-choice" value="${v.key}" ${index === 0 ? 'checked' : ''}><span><strong>${v.label}</strong><small>${money(v.price)}</small></span></label>`).join('');
  document.querySelectorAll('input[name="variant-choice"]').forEach((radio) => {
    radio.onchange = updateVariantPrice;
  });
  updateVariantPrice();
  $('variant-dialog').showModal();
}

function selectedVariantKey() {
  const selected = document.querySelector('input[name="variant-choice"]:checked');
  return selected ? selected.value : null;
}

function updateVariantPrice() {
  const menu = state.menus.find((x) => x.id === $('variant-menu-id').value);
  const key = selectedVariantKey();
  if (!menu || !key) {
    $('variant-price').textContent = money(0);
    return;
  }
  const config = menu.variants ? menu.variants[key] : null;
  $('variant-price').textContent = money(config ? config.price : 0);
}

$('variant-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const menu = state.menus.find((x) => x.id === $('variant-menu-id').value);
  const key = selectedVariantKey();
  if (!menu || !key || !VARIANT_META[key]) return;
  const price = positiveNumber(menu.variants[key] && menu.variants[key].price);
  if (!price) {
    toast('Harga varian belum diatur.');
    return;
  }
  addToCart({
    key: `${menu.id}|${key}`,
    menuId: menu.id,
    name: menu.name,
    category: menu.category,
    type: 'beverage',
    size: VARIANT_META[key].size,
    temp: VARIANT_META[key].temp,
    price
  });
  $('variant-dialog').close();
  toast('Menu ditambahkan ke pesanan');
});

function renderCart() {
  const el = $('cart-items');
  el.innerHTML = cart.length
    ? cart.map((i, n) => {
        const meta = i.type === 'food' ? 'Makanan' : `${escapeHtml(i.size)} · ${escapeHtml(i.temp)}`;
        return `<div class="cart-row"><div class="cart-row-top"><div><strong>${escapeHtml(i.name)}</strong><small>${meta} · ${money(i.price)}</small></div><strong>${money(i.price * i.qty)}</strong></div><div class="cart-row-bottom"><div class="qty-control"><button data-qty="${n}" data-delta="-1">−</button><span>${i.qty}</span><button data-qty="${n}" data-delta="1">＋</button></div><button class="remove-item" data-remove="${n}">Hapus</button></div></div>`;
      }).join('')
    : '<div class="empty-state">Keranjang masih kosong.<br><small>Pilih menu untuk memulai pesanan.</small></div>';
  document.querySelectorAll('[data-qty]').forEach((b) => {
    b.onclick = () => {
      const i = cart[Number(b.dataset.qty)];
      i.qty += Number(b.dataset.delta);
      if (i.qty <= 0) cart.splice(Number(b.dataset.qty), 1);
      renderCart();
    };
  });
  document.querySelectorAll('[data-remove]').forEach((b) => {
    b.onclick = () => {
      cart.splice(Number(b.dataset.remove), 1);
      renderCart();
    };
  });
  $('cart-total').textContent = money(cart.reduce((s, i) => s + i.price * i.qty, 0));
  $('save-transaction').disabled = !cart.length;
}

document.querySelectorAll('[data-payment]').forEach((b) => {
  b.onclick = () => {
    selectedPayment = b.dataset.payment;
    document.querySelectorAll('[data-payment]').forEach((x) => x.classList.toggle('selected', x === b));
  };
});

$('clear-cart').onclick = () => {
  if (cart.length && !confirm('Kosongkan seluruh item pesanan?')) return;
  cart = [];
  renderCart();
};

$('save-transaction').onclick = () => {
  if (!cart.length) return;
  const now = new Date();
  const id = `TRX-${dateKey(now).replaceAll('-', '')}-${String(state.transactions.length + 1).padStart(4, '0')}`;
  const items = cart.map(({ key, ...item }) => ({ ...item, subtotal: item.price * item.qty }));
  state.transactions.push({
    id,
    createdAt: now.toISOString(),
    payment: selectedPayment,
    status: 'BERHASIL',
    items,
    total: items.reduce((s, i) => s + i.price * i.qty, 0)
  });
  cart = [];
  saveState();
  toast(`Transaksi ${id} berhasil disimpan`);
};

/* ---------- Manajemen menu ---------- */

function menuInputId(prefix, key) {
  return `${prefix}-${key.toLowerCase()}`;
}

function updateMenuFormMode() {
  const isFood = $('menu-category').value === 'Food';
  $('beverage-fields').hidden = isFood;
  $('food-fields').hidden = !isFood;
}

$('menu-category').addEventListener('change', updateMenuFormMode);

$('add-menu').onclick = () => openMenuForm();

function openMenuForm(menu = null) {
  const normalized = menu ? normalizeMenu(menu) : null;
  $('menu-form').reset();
  $('menu-id').value = menu ? menu.id : '';
  $('menu-dialog-title').textContent = menu ? 'Edit Menu' : 'Tambah Menu';
  $('menu-name').value = menu ? menu.name : '';
  $('menu-category').value = menu ? menu.category : 'Tea';

  const variants = normalized && normalized.type === 'beverage' ? normalized.variants : defaultVariants();
  VARIANT_KEYS.forEach((key) => {
    const config = variants[key] || { active: false, price: null };
    $(menuInputId('has', key)).checked = !!config.active;
    $(menuInputId('price', key)).value = config.price == null ? '' : config.price;
  });

  $('price-food').value = normalized && normalized.type === 'food' && normalized.price != null ? normalized.price : '';
  updateMenuFormMode();
  $('menu-dialog').showModal();
}

function readVariantInputs() {
  const variants = {};
  VARIANT_KEYS.forEach((key) => {
    const active = $(menuInputId('has', key)).checked;
    const raw = $(menuInputId('price', key)).value.trim();
    const price = raw === '' ? null : Number(raw);
    variants[key] = {
      active,
      price: Number.isFinite(price) && price >= 0 ? price : null
    };
  });
  return variants;
}

$('menu-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = $('menu-id').value;
  const name = $('menu-name').value.trim();
  const category = $('menu-category').value;

  if (category === 'Food') {
    const price = Number($('price-food').value);
    if (!Number.isFinite(price) || price <= 0) {
      alert('Isi harga makanan dengan nilai lebih dari 0.');
      return;
    }
    const menu = { id: id || `MNU-${Date.now()}`, name, category: 'Food', type: 'food', price };
    if (id) {
      const index = state.menus.findIndex((m) => m.id === id);
      if (index >= 0) state.menus[index] = menu;
      else state.menus.push(menu);
    } else {
      state.menus.push(menu);
    }
    $('menu-dialog').close();
    saveState();
    toast(id ? 'Menu diperbarui' : 'Menu ditambahkan');
    return;
  }

  const variants = readVariantInputs();
  const activeKeys = VARIANT_KEYS.filter((key) => variants[key].active);
  if (!activeKeys.length) {
    alert('Centang minimal satu varian minuman.');
    return;
  }
  const invalidKey = activeKeys.find((key) => !(Number.isFinite(variants[key].price) && variants[key].price > 0));
  if (invalidKey) {
    alert(`Isi harga lebih dari 0 untuk varian ${VARIANT_META[invalidKey].label}.`);
    return;
  }

  const menu = { id: id || `MNU-${Date.now()}`, name, category, type: 'beverage', variants };
  if (id) {
    const index = state.menus.findIndex((m) => m.id === id);
    if (index >= 0) state.menus[index] = menu;
    else state.menus.push(menu);
  } else {
    state.menus.push(menu);
  }
  $('menu-dialog').close();
  saveState();
  toast(id ? 'Menu diperbarui' : 'Menu ditambahkan');
});

function menuVariantSummary(menu) {
  if (menu.type === 'food') return menu.price ? money(menu.price) : '—';
  const variants = activeVariants(menu);
  return variants.length
    ? variants.map((v) => `${v.label} · ${money(v.price)}`).join('<br>')
    : '—';
}

function renderMenus() {
  $('menu-table').innerHTML = state.menus.length
    ? `<table><thead><tr><th>NAMA MENU</th><th>KATEGORI</th><th>TIPE</th><th>VARIAN / HARGA</th><th>AKSI</th></tr></thead><tbody>${state.menus.map((m) => `<tr><td><strong>${escapeHtml(m.name)}</strong></td><td>${escapeHtml(m.category)}</td><td>${m.type === 'food' ? '<span class="type-badge food">Makanan</span>' : '<span class="type-badge">Minuman</span>'}</td><td>${menuVariantSummary(m)}</td><td><button class="edit-btn" data-edit="${m.id}">Edit</button><button class="danger-btn" data-delete="${m.id}">Hapus</button></td></tr>`).join('')}</tbody></table>`
    : '<div class="empty-table">Belum ada menu. Klik “Tambah Menu” untuk mulai mengisi katalog.</div>';

  document.querySelectorAll('[data-edit]').forEach((b) => {
    b.onclick = () => openMenuForm(state.menus.find((m) => m.id === b.dataset.edit));
  });
  document.querySelectorAll('[data-delete]').forEach((b) => {
    b.onclick = () => {
      const id = b.dataset.delete;
      if (state.transactions.some((t) => t.items.some((i) => i.menuId === id))) {
        alert('Menu ini sudah digunakan dalam transaksi. Menu tidak dapat dihapus agar riwayat penjualan tetap utuh.');
        return;
      }
      if (confirm('Hapus menu ini?')) {
        state.menus = state.menus.filter((m) => m.id !== id);
        saveState();
        toast('Menu dihapus');
      }
    };
  });
}

/* ---------- Riwayat ---------- */

function itemVariantText(item) {
  return item.size && item.temp ? ` (${item.size}/${item.temp})` : '';
}

function renderHistory() {
  const from = $('history-from').value;
  const to = $('history-to').value;
  const tx = [...state.transactions]
    .filter((t) => (!from || dateKey(t.createdAt) >= from) && (!to || dateKey(t.createdAt) <= to))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  $('history-table').innerHTML = tx.length
    ? `<table><thead><tr><th>ID TRANSAKSI</th><th>TANGGAL & WAKTU</th><th>ITEM</th><th>PEMBAYARAN</th><th>TOTAL</th><th>STATUS</th><th>AKSI</th></tr></thead><tbody>${tx.map((t) => `<tr><td><strong>${t.id}</strong></td><td>${dateText(t.createdAt)} · ${timeText(t.createdAt)}</td><td>${t.items.map((i) => `${escapeHtml(i.name)}${escapeHtml(itemVariantText(i))} ×${i.qty}`).join('<br>')}</td><td>${t.payment}</td><td><strong>${money(t.total)}</strong></td><td><span class="status ${t.status === 'DIBATALKAN' ? 'cancelled' : ''}">${t.status === 'DIBATALKAN' ? 'Dibatalkan' : 'Berhasil'}</span></td><td>${t.status === 'DIBATALKAN' ? '—' : `<button class="danger-btn" data-cancel="${t.id}">Batalkan</button>`}</td></tr>`).join('')}</tbody></table>`
    : '<div class="empty-table">Tidak ada transaksi pada rentang tanggal tersebut.</div>';

  document.querySelectorAll('[data-cancel]').forEach((b) => {
    b.onclick = () => {
      if (confirm(`Batalkan transaksi ${b.dataset.cancel}? Transaksi tetap disimpan sebagai catatan, tetapi tidak dihitung dalam omzet.`)) {
        const t = state.transactions.find((x) => x.id === b.dataset.cancel);
        t.status = 'DIBATALKAN';
        saveState();
        toast('Transaksi dibatalkan');
      }
    };
  });
}

$('history-from').onchange = renderHistory;
$('history-to').onchange = renderHistory;
$('reset-history').onclick = () => {
  $('history-from').value = '';
  $('history-to').value = '';
  renderHistory();
};

/* ---------- Data penjualan & Excel ---------- */

function flattenSales() {
  return activeTransactions().flatMap((t) =>
    (t.items || []).map((i) => {
      const qtyValue = i.qty != null ? i.qty : i.quantity;
      const qty = Number(qtyValue) || 0;
      const price = Number(i.price) || 0;
      const subtotalValue = i.subtotal != null ? Number(i.subtotal) : price * qty;
      return {
        Tanggal: dateKey(t.createdAt),
        Waktu: timeText(t.createdAt),
        'ID Transaksi': t.id,
        'Nama Menu': i.name || '',
        Kategori: i.category || '',
        Size: i.size || '',
        Suhu: i.temp || i.temperature || '',
        Harga: price,
        Quantity: qty,
        Subtotal: Number.isFinite(subtotalValue) ? subtotalValue : price * qty,
        'Metode Pembayaran': t.payment || ''
      };
    })
  );
}

function renderSales() {
  const rows = flattenSales();
  const tx = activeTransactions();
  $('sales-orders').textContent = tx.length;
  $('sales-rows').textContent = rows.length;
  $('sales-revenue').textContent = money(tx.reduce((s, t) => s + t.total, 0));
  $('sales-preview').innerHTML = rows.length
    ? `<table><thead><tr><th>TANGGAL</th><th>ID TRANSAKSI</th><th>NAMA MENU</th><th>KATEGORI</th><th>SIZE</th><th>SUHU</th><th>HARGA</th><th>QUANTITY</th><th>SUBTOTAL</th><th>METODE</th></tr></thead><tbody>${rows.slice(0, 10).map((r) => `<tr><td>${r.Tanggal}</td><td><strong>${r['ID Transaksi']}</strong></td><td>${escapeHtml(r['Nama Menu'])}</td><td>${escapeHtml(r.Kategori)}</td><td>${escapeHtml(r.Size)}</td><td>${escapeHtml(r.Suhu)}</td><td>${money(r.Harga)}</td><td>${r.Quantity}</td><td>${money(r.Subtotal)}</td><td>${escapeHtml(r['Metode Pembayaran'])}</td></tr>`).join('')}</tbody></table>`
    : '<div class="empty-table">Belum ada data penjualan untuk diekspor.</div>';
}

$('export-excel').onclick = () => {
  const rows = flattenSales();
  if (!rows.length) {
    alert('Belum ada data transaksi untuk diekspor.');
    return;
  }
  if (typeof XLSX === 'undefined') {
    alert('Pustaka Excel belum termuat. Periksa koneksi internet lalu muat ulang halaman.');
    return;
  }
  const tx = activeTransactions().map((t) => ({
    Tanggal: dateKey(t.createdAt),
    Waktu: timeText(t.createdAt),
    'ID Transaksi': t.id,
    'Jumlah Jenis Menu': t.items.length,
    'Total Kuantitas': t.items.reduce((s, i) => s + (Number(i.qty) || 0), 0),
    'Total Pembayaran': t.total,
    'Metode Pembayaran': t.payment,
    Status: t.status
  }));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), 'Detail Penjualan');
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(tx), 'Ringkasan Transaksi');
  XLSX.writeFile(wb, `Dataset_Studio_Tea_${dateKey(new Date())}.xlsx`);
  toast('File Excel berhasil dibuat');
};

document.querySelectorAll('[data-close]').forEach((b) => {
  b.onclick = () => $(b.dataset.close).close();
});

renderAll();
