(() => {
  const STORAGE_KEY = "harun-pos-data-ku-v1";
  const SESSION_KEY = "harun-pos-session-ku-v1";
  const logoPath = "assets/harun-logo.svg";
  const soraniMonths = [
    "کانونی دووەم",
    "شوبات",
    "ئازار",
    "نیسان",
    "ئایار",
    "حوزەیران",
    "تەممووز",
    "ئاب",
    "ئەیلوول",
    "تشرینی یەکەم",
    "تشرینی دووەم",
    "کانونی یەکەم"
  ];

  const users = [
    { username: "admin", password: "1234", name: "بەڕێوەبەر", role: "بەڕێوەبەر" },
    { username: "cashier", password: "1234", name: "کاشێر", role: "فرۆشیار" }
  ];

  const navItems = [
    { id: "pos", label: "فرۆشتن", icon: "cart" },
    { id: "products", label: "کاڵاکان", icon: "box" },
    { id: "customers", label: "کڕیاران", icon: "users" },
    { id: "debts", label: "قەرزەکان", icon: "wallet" },
    { id: "receipts", label: "پسووڵەکان", icon: "receipt" },
    { id: "reports", label: "ڕاپۆرت", icon: "chart" },
    { id: "settings", label: "ڕێکخستن", icon: "settings" }
  ];

  const seedProducts = [
    { id: "p-cable-25", code: "CBL25", name: "کێبڵی مەسی ٢.٥ ملم - ڕۆڵ", category: "کێبڵ", unit: "ڕۆڵ", price: 45000, cost: 36000, stock: 18, reorder: 5 },
    { id: "p-cable-15", code: "CBL15", name: "کێبڵی مەسی ١.٥ ملم - ڕۆڵ", category: "کێبڵ", unit: "ڕۆڵ", price: 35000, cost: 27500, stock: 23, reorder: 6 },
    { id: "p-breaker-32", code: "BRK32", name: "بریکر ٣٢ ئەمپێر", category: "کارەبا", unit: "دانە", price: 7500, cost: 5200, stock: 70, reorder: 12 },
    { id: "p-led-12", code: "LED12", name: "گڵۆپی LED ١٢ وات سپی", category: "ڕووناکی", unit: "دانە", price: 2500, cost: 1650, stock: 130, reorder: 24 },
    { id: "p-panel", code: "PNL12", name: "تابلۆی کارەبا ١٢ خانە", category: "کارەبا", unit: "دانە", price: 42000, cost: 31500, stock: 9, reorder: 3 },
    { id: "p-socket", code: "SCK01", name: "سۆکێتی دیوار سپی", category: "سوێچ و سۆکێت", unit: "دانە", price: 3000, cost: 1900, stock: 95, reorder: 18 },
    { id: "p-switch", code: "SWT01", name: "سوێچی ڕووناکی تاک", category: "سوێچ و سۆکێت", unit: "دانە", price: 2500, cost: 1500, stock: 88, reorder: 18 },
    { id: "p-pump", code: "PMP05", name: "پەمپی ئاو ٠.٥ هێز", category: "پێداویستی خانوو", unit: "دانە", price: 85000, cost: 68000, stock: 5, reorder: 2 },
    { id: "p-pvc", code: "PVC20", name: "بۆری PVC ٢٠ ملم", category: "پێداویستی خانوو", unit: "دانە", price: 1500, cost: 900, stock: 160, reorder: 30 },
    { id: "p-tape", code: "TAP01", name: "تەیپی کارەبا", category: "ئامراز", unit: "دانە", price: 1000, cost: 550, stock: 210, reorder: 40 },
    { id: "p-jbox", code: "JBX04", name: "قوتوی پەیوەندی ٤ ڕێ", category: "کارەبا", unit: "دانە", price: 1800, cost: 1000, stock: 75, reorder: 16 },
    { id: "p-meter", code: "MTR01", name: "پێوانەی دیجیتاڵی ڤۆڵت", category: "ئامراز", unit: "دانە", price: 18000, cost: 12500, stock: 12, reorder: 4 }
  ];

  const seedCustomers = [
    { id: "cash", name: "کڕیاری کاش", phone: "", address: "", limit: 0, isCash: true },
    { id: "c-ahmed", name: "پرۆژەی خانووی ئەحمەد", phone: "0750 111 2233", address: "شوێنی بیناسازی نوێ", limit: 500000, isCash: false },
    { id: "c-sara", name: "سارا کارەباکار", phone: "0770 555 1900", address: "گرێبەستکاری ناوخۆ", limit: 350000, isCash: false },
    { id: "c-karwan", name: "فرۆشگای کاروان", phone: "0751 909 1112", address: "لقی بازاڕ", limit: 750000, isCash: false }
  ];

  const defaultData = {
    settings: {
      storeName: "پێشەنگای هارون - کارەبا و بیناسازی",
      storeNameLocal: "پێشەنگای هارون",
      phone: "0750 000 0000",
      address: "کەلوپەلی کارەبا و پێداویستی بیناسازی",
      currency: "د.ع",
      footer: "سوپاس بۆ کڕینتان"
    },
    products: seedProducts,
    customers: seedCustomers,
    receipts: [],
    payments: []
  };

  const app = document.getElementById("app");
  const printRoot = document.getElementById("print-root");

  const ui = {
    session: loadSession(),
    view: "pos",
    productSearch: "",
    category: "all",
    cart: [],
    selectedCustomerId: "cash",
    saleMode: "paid",
    discount: "",
    paidAmount: "",
    productEditId: null,
    customerEditId: null,
    debtCustomerId: null,
    receiptSearch: "",
    customerSearch: "",
    modal: null,
    message: null,
    loginError: ""
  };

  let data = loadData();

  document.addEventListener("submit", handleSubmit);
  document.addEventListener("click", handleClick);
  document.addEventListener("input", handleInput);
  document.addEventListener("change", handleChange);
  window.addEventListener("afterprint", () => {
    printRoot.innerHTML = "";
    printRoot.setAttribute("aria-hidden", "true");
  });

  render();

  function loadData() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved || !Array.isArray(saved.products)) return clone(defaultData);
      return {
        settings: { ...defaultData.settings, ...(saved.settings || {}) },
        products: saved.products || [],
        customers: saved.customers || seedCustomers,
        receipts: saved.receipts || [],
        payments: saved.payments || []
      };
    } catch {
      return clone(defaultData);
    }
  }

  function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function loadSession() {
    try {
      return JSON.parse(sessionStorage.getItem(SESSION_KEY));
    } catch {
      return null;
    }
  }

  function saveSession(session) {
    if (session) sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    else sessionStorage.removeItem(SESSION_KEY);
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function render() {
    app.innerHTML = ui.session ? renderShell() : renderLogin();
  }

  function renderLogin() {
    return `
      <main class="login-screen">
        <section class="login-brand">
          <img src="${logoPath}" alt="لۆگۆی پێشەنگای هارون">
          <div>
            <h1>سیستەمی هارون</h1>
            <p class="arabic">${escapeHtml(data.settings.storeNameLocal)}</p>
          </div>
        </section>
        <section class="login-panel">
          <form class="login-card" id="login-form">
            <h2>چوونەژوورەوە</h2>
            <p class="muted">${escapeHtml(data.settings.storeName)}</p>
            <div class="field-grid">
              <label class="field">
                <span>ناوی بەکارهێنەر</span>
                <input class="input" name="username" autocomplete="username" placeholder="admin" required>
              </label>
              <label class="field">
                <span>وشەی نهێنی</span>
                <input class="input" name="password" type="password" autocomplete="current-password" placeholder="1234" required>
              </label>
              ${ui.loginError ? `<div class="error-box">${escapeHtml(ui.loginError)}</div>` : ""}
              <button class="btn primary" type="submit">${icon("login")} چوونەژوورەوە</button>
            </div>
          </form>
        </section>
      </main>
    `;
  }

  function renderShell() {
    return `
      <div class="app-shell">
        <aside class="sidebar">
          <div class="brand-block">
            <img src="${logoPath}" alt="لۆگۆی پێشەنگای هارون">
            <div class="brand-title">
              <strong>${escapeHtml(data.settings.storeName)}</strong>
              <span class="arabic">${escapeHtml(data.settings.storeNameLocal)}</span>
            </div>
          </div>
          <nav class="nav-list" aria-label="لیستی سەرەکی">
            ${navItems.map((item) => `
              <button class="nav-button ${ui.view === item.id ? "active" : ""}" data-action="nav" data-view="${item.id}">
                ${icon(item.icon)} <span>${item.label}</span>
              </button>
            `).join("")}
          </nav>
          <div class="sidebar-footer">
            <strong>${escapeHtml(ui.session.name)} - ${escapeHtml(ui.session.role)}</strong>
            <span>${formatDate(new Date())}</span>
          </div>
        </aside>
        <main class="main">
          ${renderTopbar()}
          ${renderMessage()}
          ${renderView()}
        </main>
        ${renderModal()}
      </div>
    `;
  }

  function renderTopbar() {
    const title = navItems.find((item) => item.id === ui.view)?.label || "فرۆشتن";
    return `
      <header class="topbar">
        <div class="page-title">
          <h2>${title}</h2>
          <p>${pageMeta()}</p>
        </div>
        <div class="topbar-actions">
          <span class="cashier-pill">${escapeHtml(ui.session.name)}</span>
          <button class="btn ghost" data-action="logout">${icon("logout")} چوونەدەرەوە</button>
        </div>
      </header>
    `;
  }

  function pageMeta() {
    if (ui.view === "products") return `${data.products.length} کاڵا لە کۆگا`;
    if (ui.view === "customers") return `${data.customers.filter((c) => !c.isCash).length} ئەکاونتی کڕیار`;
    if (ui.view === "debts") return `کۆی قەرزە کراوەکان: ${money(totalDebt())}`;
    if (ui.view === "receipts") return `${data.receipts.length} پسووڵەی پاشەکەوتکراو`;
    if (ui.view === "reports") return formatDate(new Date());
    if (ui.view === "settings") return data.settings.phone || data.settings.address || "زانیاری فرۆشگا";
    return `${formatDate(new Date())} - ${data.settings.currency}`;
  }

  function renderMessage() {
    if (!ui.message) return "";
    return `<div class="${ui.message.type === "error" ? "error-box" : "success-box"}" style="margin-bottom: 16px;">${escapeHtml(ui.message.text)}</div>`;
  }

  function renderView() {
    if (ui.view === "products") return renderProducts();
    if (ui.view === "customers") return renderCustomers();
    if (ui.view === "debts") return renderDebts();
    if (ui.view === "receipts") return renderReceipts();
    if (ui.view === "reports") return renderReports();
    if (ui.view === "settings") return renderSettings();
    return renderPos();
  }

  function renderPos() {
    const categories = ["all", ...new Set(data.products.map((product) => product.category).filter(Boolean))];
    const products = filteredProducts();
    const totals = cartTotals();
    const customerOptions = data.customers.map((customer) => `
      <option value="${customer.id}" ${customer.id === ui.selectedCustomerId ? "selected" : ""}>${escapeHtml(customer.name)}${customer.isCash ? "" : ` - ${money(customerBalance(customer.id))}`}</option>
    `).join("");

    return `
      ${renderStats([
        ["فرۆشتنی ئەمڕۆ", money(todaySales()), "green"],
        ["قەرزی کراوە", money(totalDebt()), "red"],
        ["کۆی سەبەتە", money(totals.total), "blue"],
        ["کاڵای کەم", lowStockProducts().length, "yellow"]
      ])}
      <section class="pos-layout">
        <div class="surface">
          <div class="toolbar">
            <h3>کاڵاکان</h3>
            <div class="search-row">
              <input class="input" data-input="productSearch" value="${escapeAttr(ui.productSearch)}" placeholder="گەڕان بە ناوی کاڵا یان کۆد">
              <select class="select" data-change="category">
                ${categories.map((category) => `<option value="${escapeAttr(category)}" ${ui.category === category ? "selected" : ""}>${escapeHtml(category === "all" ? "هەموو جۆرەکان" : category)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="product-grid">
            ${products.length ? products.map(renderProductTile).join("") : `<div class="empty-state">هیچ کاڵایەک نەدۆزرایەوە</div>`}
          </div>
        </div>
        <aside class="surface cart-panel">
          <div class="toolbar">
            <h3>سەبەتە</h3>
            <button class="mini-btn danger" data-action="clear-cart">${icon("trash")} پاککردنەوە</button>
          </div>
          <div class="cart-list">
            ${ui.cart.length ? ui.cart.map(renderCartRow).join("") : `<div class="empty-state">سەبەتە بەتاڵە</div>`}
          </div>
          <div class="checkout-block">
            <label class="field">
              <span>کڕیار</span>
              <select class="select" data-change="selectedCustomer">${customerOptions}</select>
            </label>
            <div class="segmented">
              <button type="button" class="${ui.saleMode === "paid" ? "active" : ""}" data-action="sale-mode" data-mode="paid">پارەدراو</button>
              <button type="button" class="${ui.saleMode === "debt" ? "active" : ""}" data-action="sale-mode" data-mode="debt">قەرز</button>
            </div>
            <div class="form-grid">
              <label class="field">
                <span>داشکاندن</span>
                <input class="input" data-input="discount" type="number" min="0" value="${escapeAttr(ui.discount)}">
              </label>
              <label class="field">
                <span>پارەی ئێستا</span>
                <input class="input" data-input="paidAmount" type="number" min="0" value="${escapeAttr(ui.saleMode === "paid" ? totals.total : ui.paidAmount)}" ${ui.saleMode === "paid" ? "disabled" : ""}>
              </label>
            </div>
            <div class="totals">
              <div class="total-line"><span>کۆی لاوەکی</span><strong>${money(totals.subtotal)}</strong></div>
              <div class="total-line"><span>داشکاندن</span><strong>${money(totals.discount)}</strong></div>
              <div class="total-line"><span>پارەدراو</span><strong>${money(totals.paid)}</strong></div>
              <div class="total-line"><span>قەرز</span><strong>${money(totals.debt)}</strong></div>
              <div class="total-line grand"><span>کۆی گشتی</span><strong>${money(totals.total)}</strong></div>
            </div>
            <button class="btn red" data-action="checkout" ${ui.cart.length ? "" : "disabled"}>${icon("receipt")} فرۆشتن و پسووڵە</button>
          </div>
        </aside>
      </section>
      <section class="wide-grid" style="margin-top: 18px;">
        <div class="surface">
          <div class="toolbar"><h3>چاودێری قەرز</h3></div>
          <div class="content-pad">
            ${renderDebtWatch()}
          </div>
        </div>
        <div class="surface">
          <div class="toolbar"><h3>دوایین پسووڵەکان</h3></div>
          ${renderReceiptTable(data.receipts.slice(-6).reverse(), true)}
        </div>
      </section>
    `;
  }

  function renderProductTile(product) {
    const stockClass = stockStatus(product);
    return `
      <button class="product-tile ${product.stock <= 0 ? "out" : ""}" data-action="add-product" data-product-id="${product.id}" ${product.stock <= 0 ? "disabled" : ""}>
        <span class="product-name">${escapeHtml(product.name)}</span>
        <span class="product-meta">
          <span>${escapeHtml(product.code)}</span>
          <span class="stock-pill ${stockClass}">${product.stock} ${escapeHtml(product.unit)}</span>
        </span>
        <span class="price">${money(product.price)}</span>
      </button>
    `;
  }

  function renderCartRow(item) {
    const product = findProduct(item.productId);
    if (!product) return "";
    return `
      <div class="cart-row">
        <div>
          <strong>${escapeHtml(product.name)}</strong>
          <small>${item.qty} × ${money(product.price)} = ${money(item.qty * product.price)}</small>
        </div>
        <div class="qty-tools">
          <button type="button" data-action="qty-minus" data-product-id="${product.id}" aria-label="کەمکردن">-</button>
          <strong>${item.qty}</strong>
          <button type="button" data-action="qty-plus" data-product-id="${product.id}" aria-label="زیادکردن">+</button>
          <button type="button" data-action="remove-cart" data-product-id="${product.id}" aria-label="لابردن">×</button>
        </div>
      </div>
    `;
  }

  function renderDebtWatch() {
    const debtors = data.customers
      .filter((customer) => !customer.isCash)
      .map((customer) => ({ ...customer, balance: customerBalance(customer.id) }))
      .filter((customer) => customer.balance > 0)
      .sort((a, b) => b.balance - a.balance)
      .slice(0, 5);
    if (!debtors.length) return `<div class="empty-state">هیچ قەرزێکی کراوە نییە</div>`;
    return `<div class="ledger">${debtors.map((customer) => `
      <div class="ledger-row debt">
        <strong>${escapeHtml(customer.name)}</strong>
        <span>${escapeHtml(customer.phone || "بێ ژمارە")}</span>
        <span class="amount">${money(customer.balance)}</span>
      </div>
    `).join("")}</div>`;
  }

  function renderProducts() {
    const edit = ui.productEditId ? findProduct(ui.productEditId) : null;
    return `
      ${renderStats([
        ["کاڵاکان", data.products.length, "blue"],
        ["نرخی کۆگا", money(inventoryValue()), "green"],
        ["کاڵای کەم", lowStockProducts().length, "yellow"],
        ["کاڵای تەواوبوو", data.products.filter((p) => p.stock <= 0).length, "red"]
      ])}
      <section class="wide-grid">
        <form class="surface" id="product-form">
          <div class="toolbar"><h3>${edit ? "دەستکاری کاڵا" : "زیادکردنی کاڵا"}</h3></div>
          <div class="content-pad field-grid">
            <input type="hidden" name="id" value="${escapeAttr(edit?.id || "")}">
            <div class="form-grid">
              ${inputField("ناوی کاڵا", "name", edit?.name || "", "text", true)}
              ${inputField("کۆد", "code", edit?.code || "", "text", true)}
              ${inputField("جۆر", "category", edit?.category || "", "text", true)}
              ${inputField("یەکە", "unit", edit?.unit || "دانە", "text", true)}
              ${inputField("نرخی فرۆشتن", "price", edit?.price || "", "number", true)}
              ${inputField("تێچوو", "cost", edit?.cost || "", "number", true)}
              ${inputField("بڕی کۆگا", "stock", edit?.stock ?? "", "number", true)}
              ${inputField("ئاگادارکردن لە", "reorder", edit?.reorder ?? "", "number", true)}
            </div>
            <div class="action-row">
              <button class="btn primary" type="submit">${icon(edit ? "save" : "plus")} ${edit ? "پاشەکەوتکردنی کاڵا" : "زیادکردنی کاڵا"}</button>
              ${edit ? `<button class="btn ghost" type="button" data-action="cancel-product-edit">پاشگەزبوونەوە</button>` : ""}
            </div>
          </div>
        </form>
        <div class="surface">
          <div class="toolbar">
            <h3>کۆگا</h3>
            <input class="input" data-input="productSearch" value="${escapeAttr(ui.productSearch)}" placeholder="گەڕان لە کۆگا">
          </div>
          ${renderProductTable(filteredProducts())}
        </div>
      </section>
    `;
  }

  function renderProductTable(products) {
    return `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>کاڵا</th><th>کۆد</th><th>جۆر</th><th class="num">نرخ</th><th class="num">تێچوو</th><th class="num">کۆگا</th><th>دۆخ</th><th>کردار</th>
            </tr>
          </thead>
          <tbody>
            ${products.map((product) => `
              <tr>
                <td>${escapeHtml(product.name)}</td>
                <td>${escapeHtml(product.code)}</td>
                <td>${escapeHtml(product.category)}</td>
                <td class="num">${money(product.price)}</td>
                <td class="num">${money(product.cost)}</td>
                <td class="num">${product.stock} ${escapeHtml(product.unit)}</td>
                <td><span class="status-pill ${stockStatus(product) === "ok" ? "ok" : stockStatus(product) === "low" ? "warn" : "bad"}">${stockLabel(product)}</span></td>
                <td>
                  <div class="action-row">
                    <button class="mini-btn" data-action="edit-product" data-product-id="${product.id}">${icon("edit")} دەستکاری</button>
                    <button class="mini-btn danger" data-action="delete-product" data-product-id="${product.id}">${icon("trash")} سڕینەوە</button>
                  </div>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderCustomers() {
    const edit = ui.customerEditId ? findCustomer(ui.customerEditId) : null;
    const customers = filteredCustomers();
    return `
      ${renderStats([
        ["ئەکاونتەکان", data.customers.filter((c) => !c.isCash).length, "blue"],
        ["قەرزداری هەیە", customersWithDebt().length, "red"],
        ["کۆی قەرز", money(totalDebt()), "yellow"],
        ["پارەدانەکان", money(totalPayments()), "green"]
      ])}
      <section class="wide-grid">
        <form class="surface" id="customer-form">
          <div class="toolbar"><h3>${edit ? "دەستکاری کڕیار" : "زیادکردنی کڕیار"}</h3></div>
          <div class="content-pad field-grid">
            <input type="hidden" name="id" value="${escapeAttr(edit?.id || "")}">
            <div class="form-grid">
              ${inputField("ناو", "name", edit?.name || "", "text", true)}
              ${inputField("ژمارەی مۆبایل", "phone", edit?.phone || "", "text", false)}
              ${inputField("سنووری قەرز", "limit", edit?.limit || "", "number", false)}
              <label class="field full">
                <span>ناونیشان</span>
                <textarea class="textarea" name="address">${escapeHtml(edit?.address || "")}</textarea>
              </label>
            </div>
            <div class="action-row">
              <button class="btn primary" type="submit">${icon(edit ? "save" : "plus")} ${edit ? "پاشەکەوتکردنی کڕیار" : "زیادکردنی کڕیار"}</button>
              ${edit ? `<button class="btn ghost" type="button" data-action="cancel-customer-edit">پاشگەزبوونەوە</button>` : ""}
            </div>
          </div>
        </form>
        <div class="surface">
          <div class="toolbar">
            <h3>لیستی کڕیاران</h3>
            <input class="input" data-input="customerSearch" value="${escapeAttr(ui.customerSearch)}" placeholder="گەڕان بە ناوی کڕیار">
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>ناو</th><th>ژمارە</th><th>ناونیشان</th><th class="num">سنوور</th><th class="num">باڵانس</th><th>کردار</th></tr>
              </thead>
              <tbody>
                ${customers.filter((customer) => !customer.isCash).map((customer) => `
                  <tr>
                    <td>${escapeHtml(customer.name)}</td>
                    <td>${escapeHtml(customer.phone || "")}</td>
                    <td>${escapeHtml(customer.address || "")}</td>
                    <td class="num">${money(customer.limit || 0)}</td>
                    <td class="num">${money(customerBalance(customer.id))}</td>
                    <td>
                      <div class="action-row">
                        <button class="mini-btn" data-action="edit-customer" data-customer-id="${customer.id}">${icon("edit")} دەستکاری</button>
                        <button class="mini-btn danger" data-action="delete-customer" data-customer-id="${customer.id}">${icon("trash")} سڕینەوە</button>
                      </div>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `;
  }

  function renderDebts() {
    const debtCustomers = data.customers.filter((customer) => !customer.isCash);
    const selectedId = ui.debtCustomerId || customersWithDebt()[0]?.id || debtCustomers[0]?.id || null;
    ui.debtCustomerId = selectedId;
    const selected = selectedId ? findCustomer(selectedId) : null;
    const balance = selected ? customerBalance(selected.id) : 0;
    const ledger = selected ? customerLedger(selected.id) : [];

    return `
      ${renderStats([
        ["قەرزی ماوە", money(totalDebt()), "red"],
        ["قەرزدار", customersWithDebt().length, "yellow"],
        ["پارەی وەرگیراو", money(totalPayments()), "green"],
        ["زۆرترین قەرز", money(Math.max(0, ...customersWithDebt().map((c) => c.balance))), "blue"]
      ])}
      <section class="debt-layout">
        <div class="surface">
          <div class="toolbar"><h3>ئەکاونتەکان</h3></div>
          <div class="customer-list">
            ${debtCustomers.map((customer) => `
              <button class="customer-card ${customer.id === selectedId ? "active" : ""}" data-action="select-debt-customer" data-customer-id="${customer.id}">
                <strong>${escapeHtml(customer.name)}</strong>
                <span>${escapeHtml(customer.phone || "بێ ژمارە")}</span>
                <span class="price">${money(customerBalance(customer.id))}</span>
              </button>
            `).join("") || `<div class="empty-state">هیچ ئەکاونتی کڕیار نییە</div>`}
          </div>
        </div>
        <div class="surface">
          <div class="toolbar">
            <h3>${selected ? escapeHtml(selected.name) : "تۆماری قەرز"}</h3>
            ${selected ? `<button class="btn soft" data-action="print-statement" data-customer-id="${selected.id}">${icon("printer")} ڕاپۆرتی قەرز</button>` : ""}
          </div>
          <div class="content-pad field-grid">
            ${selected ? `
              <div class="totals">
                <div class="total-line grand"><span>باڵانسی ئێستا</span><strong>${money(balance)}</strong></div>
                <div class="total-line"><span>سنووری قەرز</span><strong>${money(selected.limit || 0)}</strong></div>
                <div class="total-line"><span>ژمارە</span><strong>${escapeHtml(selected.phone || "-")}</strong></div>
              </div>
              <form class="form-grid" id="payment-form">
                <input type="hidden" name="customerId" value="${selected.id}">
                <label class="field">
                  <span>بڕی پارەدان</span>
                  <input class="input" name="amount" type="number" min="1" max="${Math.max(balance, 0)}" required>
                </label>
                <label class="field">
                  <span>تێبینی</span>
                  <input class="input" name="note" placeholder="پارەدانی کاش">
                </label>
                <button class="btn primary full" type="submit" ${balance <= 0 ? "disabled" : ""}>${icon("wallet")} پارەدان و پسووڵە پاشەکەوت بکە</button>
              </form>
              <div class="ledger">
                ${ledger.length ? ledger.map(renderLedgerRow).join("") : `<div class="empty-state">هیچ تۆمارێکی قەرز نییە</div>`}
              </div>
            ` : `<div class="empty-state">هیچ کڕیارێک دیاری نەکراوە</div>`}
          </div>
        </div>
      </section>
    `;
  }

  function renderLedgerRow(row) {
    const isPayment = row.kind === "payment";
    return `
      <div class="ledger-row ${isPayment ? "payment" : "debt"}">
        <strong>${formatShortDate(row.date)}</strong>
        <div>
          <strong>${escapeHtml(row.title)}</strong>
          <span>${escapeHtml(row.note || row.ref)}</span>
        </div>
        <span class="amount">${isPayment ? "-" : "+"}${money(row.amount)}</span>
      </div>
    `;
  }

  function renderReceipts() {
    const query = ui.receiptSearch.toLowerCase().trim();
    const receipts = data.receipts
      .filter((receipt) => {
        if (!query) return true;
        return [receipt.id, receipt.customerName, receipt.paymentType, formatDate(receipt.date)]
          .join(" ")
          .toLowerCase()
          .includes(query);
      })
      .slice()
      .reverse();

    return `
      ${renderStats([
        ["کۆی فرۆشتن", money(data.receipts.reduce((sum, receipt) => sum + receipt.total, 0)), "green"],
        ["پسووڵەکان", data.receipts.length, "blue"],
        ["پسووڵەی قەرز", data.receipts.filter((receipt) => receipt.debt > 0).length, "red"],
        ["پسووڵەی ئەمڕۆ", data.receipts.filter((receipt) => isToday(receipt.date)).length, "yellow"]
      ])}
      <section class="surface">
        <div class="toolbar">
          <h3>ئەرشیفی پسووڵە</h3>
          <input class="input" data-input="receiptSearch" value="${escapeAttr(ui.receiptSearch)}" placeholder="گەڕان لە پسووڵەکان">
        </div>
        ${renderReceiptTable(receipts, false)}
      </section>
    `;
  }

  function renderReceiptTable(receipts, compact) {
    if (!receipts.length) return `<div class="content-pad"><div class="empty-state">هێشتا هیچ پسووڵەیەک نییە</div></div>`;
    return `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>پسووڵە</th><th>بەروار</th><th>کڕیار</th><th class="num">کۆ</th><th class="num">قەرز</th><th>دۆخ</th><th>کردار</th></tr>
          </thead>
          <tbody>
            ${receipts.map((receipt) => `
              <tr>
                <td>${escapeHtml(receipt.id)}</td>
                <td>${formatShortDate(receipt.date)}</td>
                <td>${escapeHtml(receipt.customerName)}</td>
                <td class="num">${money(receipt.total)}</td>
                <td class="num">${money(receipt.debt)}</td>
                <td><span class="status-pill ${receipt.debt > 0 ? "warn" : "ok"}">${receipt.debt > 0 ? "قەرز" : "پارەدراو"}</span></td>
                <td>
                  <div class="action-row">
                    <button class="mini-btn" data-action="open-receipt" data-receipt-id="${receipt.id}">${icon("receipt")} بینین</button>
                    ${compact ? "" : `<button class="mini-btn" data-action="print-receipt" data-receipt-id="${receipt.id}">${icon("printer")} چاپکردن</button>`}
                  </div>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderReports() {
    const categorySales = categorySalesReport();
    const maxCategory = Math.max(1, ...categorySales.map((row) => row.total));
    return `
      ${renderStats([
        ["فرۆشتنی ئەمڕۆ", money(todaySales()), "green"],
        ["فرۆشتنی ئەم مانگە", money(monthSales()), "blue"],
        ["قازانج", money(totalProfit()), "yellow"],
        ["باڵانسی قەرز", money(totalDebt()), "red"]
      ])}
      <section class="wide-grid">
        <div class="surface">
          <div class="toolbar"><h3>باشترین جۆرەکان</h3></div>
          <div class="content-pad report-bars">
            ${categorySales.length ? categorySales.map((row) => `
              <div class="bar-row">
                <strong>${escapeHtml(row.category)}</strong>
                <div class="bar-shell"><div class="bar-fill" style="width: ${Math.max(6, (row.total / maxCategory) * 100)}%;"></div></div>
                <span class="num">${money(row.total)}</span>
              </div>
            `).join("") : `<div class="empty-state">هیچ زانیاری فرۆشتن نییە</div>`}
          </div>
        </div>
        <div class="surface">
          <div class="toolbar"><h3>کاڵای کەم لە کۆگا</h3></div>
          ${renderProductTable(lowStockProducts())}
        </div>
      </section>
    `;
  }

  function renderSettings() {
    return `
      <section class="wide-grid">
        <form class="surface" id="settings-form">
          <div class="toolbar"><h3>زانیاری فرۆشگا</h3></div>
          <div class="content-pad field-grid">
            <img class="settings-logo" src="${logoPath}" alt="لۆگۆی پێشەنگای هارون">
            <div class="form-grid">
              ${inputField("ناوی فرۆشگا", "storeName", data.settings.storeName, "text", true)}
              ${inputField("ناوی کوردی", "storeNameLocal", data.settings.storeNameLocal, "text", true, "arabic")}
              ${inputField("ژمارە", "phone", data.settings.phone, "text", false)}
              ${inputField("دراو", "currency", data.settings.currency, "text", true)}
              <label class="field full">
                <span>ناونیشان</span>
                <textarea class="textarea" name="address">${escapeHtml(data.settings.address || "")}</textarea>
              </label>
              <label class="field full">
                <span>کۆتایی پسووڵە</span>
                <textarea class="textarea" name="footer">${escapeHtml(data.settings.footer || "")}</textarea>
              </label>
            </div>
            <button class="btn primary" type="submit">${icon("save")} پاشەکەوتکردنی ڕێکخستن</button>
          </div>
        </form>
        <div class="surface">
          <div class="toolbar"><h3>ئامرازەکانی داتا</h3></div>
          <div class="content-pad field-grid">
            <button class="btn soft" data-action="backup-data">${icon("download")} وەرگرتنی کۆپی داتا</button>
            <label class="btn ghost" for="restore-file">${icon("upload")} گەڕاندنەوەی داتا</label>
            <input class="hidden" id="restore-file" type="file" accept="application/json" data-change="restoreFile">
            <button class="btn danger" data-action="reset-data">${icon("trash")} گەڕاندنەوەی داتای نموونە</button>
            <div class="totals">
              <div class="total-line"><span>کاڵاکان</span><strong>${data.products.length}</strong></div>
              <div class="total-line"><span>کڕیاران</span><strong>${data.customers.filter((customer) => !customer.isCash).length}</strong></div>
              <div class="total-line"><span>پسووڵەکان</span><strong>${data.receipts.length}</strong></div>
              <div class="total-line"><span>پارەدانەکان</span><strong>${data.payments.length}</strong></div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderStats(items) {
    const colorClass = { blue: "", red: "red", yellow: "yellow", green: "green" };
    return `
      <section class="stat-grid">
        ${items.map(([label, value, color]) => `
          <div class="stat ${colorClass[color] || ""}">
            <span>${escapeHtml(label)}</span>
            <strong>${typeof value === "number" ? value : escapeHtml(String(value))}</strong>
          </div>
        `).join("")}
      </section>
    `;
  }

  function inputField(label, name, value, type = "text", required = false, extraClass = "") {
    return `
      <label class="field">
        <span>${escapeHtml(label)}</span>
        <input class="input ${extraClass}" name="${escapeAttr(name)}" type="${escapeAttr(type)}" value="${escapeAttr(value)}" ${required ? "required" : ""}>
      </label>
    `;
  }

  function renderModal() {
    if (!ui.modal) return "";
    let title = "پسووڵە";
    let body = "";
    let printType = "";
    let printId = "";

    if (ui.modal.type === "receipt") {
      const receipt = findReceipt(ui.modal.id);
      if (!receipt) return "";
      title = `پسووڵە ${receipt.id}`;
      body = `<div class="receipt-preview">${receiptMarkup(receipt)}</div>`;
      printType = "receipt";
      printId = receipt.id;
    }

    if (ui.modal.type === "payment") {
      const payment = findPayment(ui.modal.id);
      if (!payment) return "";
      title = `پارەدان ${payment.id}`;
      body = `<div class="receipt-preview">${paymentMarkup(payment)}</div>`;
      printType = "payment";
      printId = payment.id;
    }

    if (ui.modal.type === "statement") {
      const customer = findCustomer(ui.modal.id);
      if (!customer) return "";
      title = `ڕاپۆرتی قەرز - ${customer.name}`;
      body = `<div class="receipt-preview">${statementMarkup(customer)}</div>`;
      printType = "statement";
      printId = customer.id;
    }

    return `
      <div class="modal-backdrop">
        <div class="modal" role="dialog" aria-modal="true">
          <div class="modal-head">
            <h3>${escapeHtml(title)}</h3>
            <div class="action-row">
              <button class="btn primary" data-action="modal-print" data-print-type="${printType}" data-id="${printId}">${icon("printer")} چاپکردن</button>
              <button class="btn ghost" data-action="close-modal">داخستن</button>
            </div>
          </div>
          <div class="modal-body">${body}</div>
        </div>
      </div>
    `;
  }

  function handleSubmit(event) {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    event.preventDefault();
    const formData = new FormData(form);

    if (form.id === "login-form") {
      const username = String(formData.get("username") || "").trim();
      const password = String(formData.get("password") || "").trim();
      const user = users.find((item) => item.username === username && item.password === password);
      if (!user) {
        ui.loginError = "ناوی بەکارهێنەر یان وشەی نهێنی هەڵەیە";
        render();
        return;
      }
      ui.session = { username: user.username, name: user.name, role: user.role };
      saveSession(ui.session);
      ui.loginError = "";
      render();
      return;
    }

    if (form.id === "product-form") {
      saveProduct(formData);
      return;
    }

    if (form.id === "customer-form") {
      saveCustomer(formData);
      return;
    }

    if (form.id === "payment-form") {
      savePayment(formData);
      return;
    }

    if (form.id === "settings-form") {
      data.settings = {
        ...data.settings,
        storeName: textValue(formData, "storeName"),
        storeNameLocal: textValue(formData, "storeNameLocal"),
        phone: textValue(formData, "phone"),
        currency: textValue(formData, "currency") || "د.ع",
        address: textValue(formData, "address"),
        footer: textValue(formData, "footer")
      };
      saveData();
      flash("ڕێکخستنەکان پاشەکەوت کران");
      render();
    }
  }

  function handleClick(event) {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;

    if (action === "nav") {
      ui.view = button.dataset.view || "pos";
      ui.message = null;
      render();
    }

    if (action === "logout") {
      ui.session = null;
      saveSession(null);
      render();
    }

    if (action === "add-product") addToCart(button.dataset.productId);
    if (action === "qty-minus") changeQty(button.dataset.productId, -1);
    if (action === "qty-plus") changeQty(button.dataset.productId, 1);
    if (action === "remove-cart") removeFromCart(button.dataset.productId);
    if (action === "clear-cart") {
      ui.cart = [];
      render();
    }

    if (action === "sale-mode") {
      ui.saleMode = button.dataset.mode || "paid";
      if (ui.saleMode === "paid") ui.paidAmount = "";
      render();
    }

    if (action === "checkout") checkout();

    if (action === "edit-product") {
      ui.productEditId = button.dataset.productId;
      ui.view = "products";
      render();
    }

    if (action === "delete-product") deleteProduct(button.dataset.productId);
    if (action === "cancel-product-edit") {
      ui.productEditId = null;
      render();
    }

    if (action === "edit-customer") {
      ui.customerEditId = button.dataset.customerId;
      render();
    }

    if (action === "delete-customer") deleteCustomer(button.dataset.customerId);
    if (action === "cancel-customer-edit") {
      ui.customerEditId = null;
      render();
    }

    if (action === "select-debt-customer") {
      ui.debtCustomerId = button.dataset.customerId;
      render();
    }

    if (action === "open-receipt") {
      ui.modal = { type: "receipt", id: button.dataset.receiptId };
      render();
    }

    if (action === "print-receipt") printReceipt(button.dataset.receiptId);
    if (action === "print-statement") {
      ui.modal = { type: "statement", id: button.dataset.customerId };
      render();
    }

    if (action === "modal-print") {
      if (button.dataset.printType === "receipt") printReceipt(button.dataset.id);
      if (button.dataset.printType === "payment") printPayment(button.dataset.id);
      if (button.dataset.printType === "statement") printStatement(button.dataset.id);
    }

    if (action === "close-modal") {
      ui.modal = null;
      render();
    }

    if (action === "backup-data") backupData();
    if (action === "reset-data") resetData();
  }

  function handleInput(event) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    const key = target.dataset.input;
    if (!key) return;
    ui[key] = target.value;
    if (["productSearch", "receiptSearch", "customerSearch", "discount", "paidAmount"].includes(key)) {
      render();
    }
  }

  function handleChange(event) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement)) return;
    const key = target.dataset.change;
    if (!key) return;

    if (key === "category") ui.category = target.value;
    if (key === "selectedCustomer") ui.selectedCustomerId = target.value;
    if (key === "restoreFile" && target instanceof HTMLInputElement) restoreFile(target.files?.[0]);
    render();
  }

  function saveProduct(formData) {
    const id = textValue(formData, "id");
    const product = {
      id: id || uid("p"),
      name: textValue(formData, "name"),
      code: textValue(formData, "code").toUpperCase(),
      category: textValue(formData, "category"),
      unit: textValue(formData, "unit") || "دانە",
      price: numberValue(formData, "price"),
      cost: numberValue(formData, "cost"),
      stock: numberValue(formData, "stock"),
      reorder: numberValue(formData, "reorder")
    };

    if (!product.name || !product.code) {
      flash("ناوی کاڵا و کۆد پێویستن", "error");
      render();
      return;
    }

    const duplicate = data.products.find((item) => item.code.toLowerCase() === product.code.toLowerCase() && item.id !== product.id);
    if (duplicate) {
      flash("کاڵایەکی تر ئەم کۆدەی بەکارهێناوە", "error");
      render();
      return;
    }

    if (id) {
      data.products = data.products.map((item) => item.id === id ? product : item);
      flash("کاڵا نوێکرایەوە");
    } else {
      data.products.push(product);
      flash("کاڵا زیادکرا");
    }
    ui.productEditId = null;
    saveData();
    render();
  }

  function saveCustomer(formData) {
    const id = textValue(formData, "id");
    const customer = {
      id: id || uid("c"),
      name: textValue(formData, "name"),
      phone: textValue(formData, "phone"),
      address: textValue(formData, "address"),
      limit: numberValue(formData, "limit"),
      isCash: false
    };

    if (!customer.name) {
      flash("ناوی کڕیار پێویستە", "error");
      render();
      return;
    }

    if (id) {
      data.customers = data.customers.map((item) => item.id === id ? customer : item);
      flash("کڕیار نوێکرایەوە");
    } else {
      data.customers.push(customer);
      flash("کڕیار زیادکرا");
    }
    ui.customerEditId = null;
    saveData();
    render();
  }

  function savePayment(formData) {
    const customerId = textValue(formData, "customerId");
    const amount = numberValue(formData, "amount");
    const customer = findCustomer(customerId);
    if (!customer || amount <= 0) {
      flash("بڕی پارەدان پێویستە", "error");
      render();
      return;
    }
    const balance = customerBalance(customerId);
    if (amount > balance) {
      flash("بڕی پارەدان نابێت لە باڵانسی کڕیار زیاتر بێت", "error");
      render();
      return;
    }

    const payment = {
      id: nextNumber("PAY", data.payments.length + 1),
      date: new Date().toISOString(),
      customerId,
      customerName: customer.name,
      amount,
      note: textValue(formData, "note") || "پارەدان",
      cashier: ui.session.name
    };
    data.payments.push(payment);
    saveData();
    flash("پارەدان پاشەکەوت کرا");
    ui.modal = { type: "payment", id: payment.id };
    render();
  }

  function deleteProduct(productId) {
    const used = data.receipts.some((receipt) => receipt.items.some((item) => item.productId === productId));
    if (used) {
      flash("ئەم کاڵایە لە پسووڵەدا بەکارهاتووە و ناتوانرێت بسڕدرێتەوە", "error");
      render();
      return;
    }
    if (!confirm("ئەم کاڵایە بسڕدرێتەوە؟")) return;
    data.products = data.products.filter((product) => product.id !== productId);
    saveData();
    flash("کاڵا سڕایەوە");
    render();
  }

  function deleteCustomer(customerId) {
    const customer = findCustomer(customerId);
    if (!customer || customer.isCash) return;
    if (customerBalance(customerId) !== 0) {
      flash("ئەم کڕیارە باڵانسی هەیە و ناتوانرێت بسڕدرێتەوە", "error");
      render();
      return;
    }
    const used = data.receipts.some((receipt) => receipt.customerId === customerId);
    if (used) {
      flash("ئەم کڕیارە لە پسووڵەدا بەکارهاتووە و ناتوانرێت بسڕدرێتەوە", "error");
      render();
      return;
    }
    if (!confirm("ئەم کڕیارە بسڕدرێتەوە؟")) return;
    data.customers = data.customers.filter((item) => item.id !== customerId);
    saveData();
    flash("کڕیار سڕایەوە");
    render();
  }

  function addToCart(productId) {
    const product = findProduct(productId);
    if (!product || product.stock <= 0) return;
    const existing = ui.cart.find((item) => item.productId === productId);
    if (existing) {
      if (existing.qty >= product.stock) {
        flash("کاڵای پێویست لە کۆگا نییە", "error");
      } else {
        existing.qty += 1;
      }
    } else {
      ui.cart.push({ productId, qty: 1 });
    }
    render();
  }

  function changeQty(productId, delta) {
    const item = ui.cart.find((entry) => entry.productId === productId);
    const product = findProduct(productId);
    if (!item || !product) return;
    const nextQty = item.qty + delta;
    if (nextQty <= 0) {
      removeFromCart(productId);
      return;
    }
    if (nextQty > product.stock) {
      flash("کاڵای پێویست لە کۆگا نییە", "error");
      render();
      return;
    }
    item.qty = nextQty;
    render();
  }

  function removeFromCart(productId) {
    ui.cart = ui.cart.filter((item) => item.productId !== productId);
    render();
  }

  function checkout() {
    if (!ui.cart.length) return;
    const totals = cartTotals();
    const customer = findCustomer(ui.selectedCustomerId);
    if (!customer) {
      flash("کڕیارێک دیاری بکە", "error");
      render();
      return;
    }
    if (totals.debt > 0 && customer.isCash) {
      flash("فرۆشتنی قەرز پێویستی بە ئەکاونتی کڕیار هەیە", "error");
      render();
      return;
    }
    for (const item of ui.cart) {
      const product = findProduct(item.productId);
      if (!product || item.qty > product.stock) {
        flash("بڕی کۆگا گۆڕاوە. تکایە سەبەتە پشکنینەوە", "error");
        render();
        return;
      }
    }

    const receipt = {
      id: nextNumber("R", data.receipts.length + 1),
      date: new Date().toISOString(),
      customerId: customer.id,
      customerName: customer.name,
      cashier: ui.session.name,
      items: ui.cart.map((item) => {
        const product = findProduct(item.productId);
        return {
          productId: product.id,
          code: product.code,
          name: product.name,
          category: product.category,
          unit: product.unit,
          qty: item.qty,
          price: product.price,
          cost: product.cost,
          total: item.qty * product.price
        };
      }),
      subtotal: totals.subtotal,
      discount: totals.discount,
      total: totals.total,
      paid: totals.paid,
      debt: totals.debt,
      paymentType: totals.debt > 0 ? "قەرز" : "پارەدراو"
    };

    receipt.items.forEach((item) => {
      const product = findProduct(item.productId);
      product.stock -= item.qty;
    });
    data.receipts.push(receipt);
    saveData();

    ui.cart = [];
    ui.discount = "";
    ui.paidAmount = "";
    ui.saleMode = "paid";
    ui.selectedCustomerId = "cash";
    ui.modal = { type: "receipt", id: receipt.id };
    flash("فرۆشتن پاشەکەوت کرا");
    render();
  }

  function backupData() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `harun-pos-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function restoreFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const restored = JSON.parse(String(reader.result));
        if (!Array.isArray(restored.products) || !Array.isArray(restored.customers)) {
          throw new Error("Bad file");
        }
        data = {
          settings: { ...defaultData.settings, ...(restored.settings || {}) },
          products: restored.products,
          customers: restored.customers,
          receipts: restored.receipts || [],
          payments: restored.payments || []
        };
        saveData();
        flash("داتا گەڕێندرایەوە");
        render();
      } catch {
        flash("نەتوانرا ئەم فایلە بگەڕێندرێتەوە", "error");
        render();
      }
    };
    reader.readAsText(file);
  }

  function resetData() {
    if (!confirm("هەموو داتای پاشەکەوتکراو بگەڕێندرێتەوە بۆ داتای نموونە؟")) return;
    data = clone(defaultData);
    saveData();
    ui.cart = [];
    ui.modal = null;
    flash("داتای نموونە گەڕێندرایەوە");
    render();
  }

  function filteredProducts() {
    const query = ui.productSearch.toLowerCase().trim();
    return data.products.filter((product) => {
      const matchesCategory = ui.category === "all" || !ui.category || product.category === ui.category;
      const matchesQuery = !query || [product.name, product.code, product.category].join(" ").toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }

  function filteredCustomers() {
    const query = ui.customerSearch.toLowerCase().trim();
    return data.customers.filter((customer) => {
      if (!query) return true;
      return [customer.name, customer.phone, customer.address].join(" ").toLowerCase().includes(query);
    });
  }

  function cartTotals() {
    const subtotal = ui.cart.reduce((sum, item) => {
      const product = findProduct(item.productId);
      return sum + (product ? product.price * item.qty : 0);
    }, 0);
    const discount = clamp(parseMoney(ui.discount), 0, subtotal);
    const total = Math.max(0, subtotal - discount);
    const paid = ui.saleMode === "paid" ? total : clamp(parseMoney(ui.paidAmount), 0, total);
    const debt = Math.max(0, total - paid);
    return { subtotal, discount, total, paid, debt };
  }

  function customerBalance(customerId) {
    const debts = data.receipts
      .filter((receipt) => receipt.customerId === customerId)
      .reduce((sum, receipt) => sum + (receipt.debt || 0), 0);
    const payments = data.payments
      .filter((payment) => payment.customerId === customerId)
      .reduce((sum, payment) => sum + (payment.amount || 0), 0);
    return Math.max(0, debts - payments);
  }

  function customerLedger(customerId) {
    const debts = data.receipts
      .filter((receipt) => receipt.customerId === customerId && receipt.debt > 0)
      .map((receipt) => ({
        kind: "debt",
        date: receipt.date,
        amount: receipt.debt,
        title: `فرۆشتنی قەرز ${receipt.id}`,
        note: `${receipt.items.length} کاڵا - کۆ ${money(receipt.total)}`,
        ref: receipt.id
      }));
    const payments = data.payments
      .filter((payment) => payment.customerId === customerId)
      .map((payment) => ({
        kind: "payment",
        date: payment.date,
        amount: payment.amount,
        title: `پارەدان ${payment.id}`,
        note: payment.note,
        ref: payment.id
      }));
    return [...debts, ...payments].sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  function customersWithDebt() {
    return data.customers
      .filter((customer) => !customer.isCash)
      .map((customer) => ({ ...customer, balance: customerBalance(customer.id) }))
      .filter((customer) => customer.balance > 0)
      .sort((a, b) => b.balance - a.balance);
  }

  function totalDebt() {
    return data.customers.reduce((sum, customer) => sum + customerBalance(customer.id), 0);
  }

  function totalPayments() {
    return data.payments.reduce((sum, payment) => sum + payment.amount, 0);
  }

  function todaySales() {
    return data.receipts.filter((receipt) => isToday(receipt.date)).reduce((sum, receipt) => sum + receipt.total, 0);
  }

  function monthSales() {
    const now = new Date();
    return data.receipts
      .filter((receipt) => {
        const date = new Date(receipt.date);
        return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
      })
      .reduce((sum, receipt) => sum + receipt.total, 0);
  }

  function totalProfit() {
    return data.receipts.reduce((sum, receipt) => {
      const lineProfit = receipt.items.reduce((itemSum, item) => itemSum + ((item.price - item.cost) * item.qty), 0);
      return sum + lineProfit - (receipt.discount || 0);
    }, 0);
  }

  function inventoryValue() {
    return data.products.reduce((sum, product) => sum + (product.cost * product.stock), 0);
  }

  function lowStockProducts() {
    return data.products.filter((product) => product.stock <= product.reorder);
  }

  function categorySalesReport() {
    const rows = new Map();
    data.receipts.forEach((receipt) => {
      receipt.items.forEach((item) => {
        rows.set(item.category, (rows.get(item.category) || 0) + item.total);
      });
    });
    return [...rows.entries()]
      .map(([category, total]) => ({ category, total }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 8);
  }

  function stockStatus(product) {
    if (product.stock <= 0) return "out";
    if (product.stock <= product.reorder) return "low";
    return "ok";
  }

  function stockLabel(product) {
    if (product.stock <= 0) return "تەواوبوو";
    if (product.stock <= product.reorder) return "کەمە";
    return "باشە";
  }

  function receiptMarkup(receipt) {
    return `
      <article class="receipt-paper">
        <div class="receipt-brand">
          <img src="${logoPath}" alt="لۆگۆی پێشەنگای هارون">
          <h1>${escapeHtml(data.settings.storeName)}</h1>
          <strong class="arabic">${escapeHtml(data.settings.storeNameLocal)}</strong>
          <span>${escapeHtml(data.settings.phone)}</span>
          <span>${escapeHtml(data.settings.address)}</span>
        </div>
        <div class="receipt-meta">
          <div><span>پسووڵە</span><strong>${escapeHtml(receipt.id)}</strong></div>
          <div><span>بەروار</span><strong>${formatShortDate(receipt.date)}</strong></div>
          <div><span>کاشێر</span><strong>${escapeHtml(receipt.cashier)}</strong></div>
          <div><span>کڕیار</span><strong>${escapeHtml(receipt.customerName)}</strong></div>
        </div>
        <table class="receipt-items">
          <thead><tr><th>کاڵا</th><th>بڕ</th><th>کۆ</th></tr></thead>
          <tbody>
            ${receipt.items.map((item) => `
              <tr>
                <td>${escapeHtml(item.name)}<br><strong>${money(item.price)}</strong></td>
                <td>${item.qty}</td>
                <td>${money(item.total)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
        <div class="receipt-total">
          <div><span>کۆی لاوەکی</span><strong>${money(receipt.subtotal)}</strong></div>
          <div><span>داشکاندن</span><strong>${money(receipt.discount)}</strong></div>
          <div><span>پارەدراو</span><strong>${money(receipt.paid)}</strong></div>
          <div><span>قەرز</span><strong>${money(receipt.debt)}</strong></div>
          <div class="grand"><span>کۆی گشتی</span><strong>${money(receipt.total)}</strong></div>
        </div>
        <div class="receipt-footer">
          <div>${escapeHtml(receipt.paymentType)}</div>
          <div>${escapeHtml(data.settings.footer)}</div>
        </div>
      </article>
    `;
  }

  function paymentMarkup(payment) {
    const balance = customerBalance(payment.customerId);
    return `
      <article class="receipt-paper">
        <div class="receipt-brand">
          <img src="${logoPath}" alt="لۆگۆی پێشەنگای هارون">
          <h1>${escapeHtml(data.settings.storeName)}</h1>
          <strong class="arabic">${escapeHtml(data.settings.storeNameLocal)}</strong>
          <span>${escapeHtml(data.settings.phone)}</span>
        </div>
        <div class="receipt-meta">
          <div><span>پارەدان</span><strong>${escapeHtml(payment.id)}</strong></div>
          <div><span>بەروار</span><strong>${formatShortDate(payment.date)}</strong></div>
          <div><span>کڕیار</span><strong>${escapeHtml(payment.customerName)}</strong></div>
          <div><span>کاشێر</span><strong>${escapeHtml(payment.cashier)}</strong></div>
        </div>
        <div class="receipt-total">
          <div class="grand"><span>پارەدراو</span><strong>${money(payment.amount)}</strong></div>
          <div><span>ماوە</span><strong>${money(balance)}</strong></div>
          <div><span>تێبینی</span><strong>${escapeHtml(payment.note)}</strong></div>
        </div>
        <div class="receipt-footer">${escapeHtml(data.settings.footer)}</div>
      </article>
    `;
  }

  function statementMarkup(customer) {
    const ledger = customerLedger(customer.id);
    return `
      <article class="receipt-paper">
        <div class="receipt-brand">
          <img src="${logoPath}" alt="لۆگۆی پێشەنگای هارون">
          <h1>${escapeHtml(data.settings.storeName)}</h1>
          <strong class="arabic">${escapeHtml(data.settings.storeNameLocal)}</strong>
          <span>${escapeHtml(data.settings.phone)}</span>
        </div>
        <div class="receipt-meta">
          <div><span>کڕیار</span><strong>${escapeHtml(customer.name)}</strong></div>
          <div><span>بەروار</span><strong>${formatShortDate(new Date())}</strong></div>
          <div><span>باڵانس</span><strong>${money(customerBalance(customer.id))}</strong></div>
        </div>
        <table class="receipt-items">
          <thead><tr><th>بەروار</th><th>جۆر</th><th>کۆ</th></tr></thead>
          <tbody>
            ${ledger.map((row) => `
              <tr>
                <td>${formatShortDate(row.date)}</td>
                <td>${escapeHtml(row.kind === "payment" ? "پارەدان" : "قەرز")}</td>
                <td>${row.kind === "payment" ? "-" : "+"}${money(row.amount)}</td>
              </tr>
            `).join("") || `<tr><td colspan="3">هیچ تۆمارێک نییە</td></tr>`}
          </tbody>
        </table>
        <div class="receipt-total">
          <div class="grand"><span>باڵانس</span><strong>${money(customerBalance(customer.id))}</strong></div>
        </div>
        <div class="receipt-footer">${escapeHtml(data.settings.footer)}</div>
      </article>
    `;
  }

  function printReceipt(receiptId) {
    const receipt = findReceipt(receiptId);
    if (!receipt) return;
    printMarkup(receiptMarkup(receipt));
  }

  function printPayment(paymentId) {
    const payment = findPayment(paymentId);
    if (!payment) return;
    printMarkup(paymentMarkup(payment));
  }

  function printStatement(customerId) {
    const customer = findCustomer(customerId);
    if (!customer) return;
    printMarkup(statementMarkup(customer));
  }

  function printMarkup(markup) {
    printRoot.innerHTML = markup;
    printRoot.setAttribute("aria-hidden", "false");
    window.setTimeout(() => window.print(), 80);
  }

  function nextNumber(prefix, number) {
    return `${prefix}-${String(number).padStart(5, "0")}`;
  }

  function findProduct(id) {
    return data.products.find((product) => product.id === id);
  }

  function findCustomer(id) {
    return data.customers.find((customer) => customer.id === id);
  }

  function findReceipt(id) {
    return data.receipts.find((receipt) => receipt.id === id);
  }

  function findPayment(id) {
    return data.payments.find((payment) => payment.id === id);
  }

  function textValue(formData, key) {
    return String(formData.get(key) || "").trim();
  }

  function numberValue(formData, key) {
    return parseMoney(formData.get(key));
  }

  function parseMoney(value) {
    const parsed = Number(String(value ?? "").replace(/,/g, ""));
    return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function money(value) {
    const amount = Number(value || 0);
    return `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Math.round(amount))} ${data.settings.currency || "د.ع"}`;
  }

  function pad2(value) {
    return String(value).padStart(2, "0");
  }

  function formatDate(value) {
    const date = new Date(value);
    const month = soraniMonths[date.getMonth()];
    return `${pad2(date.getDate())} ${month} ${date.getFullYear()}، ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
  }

  function formatShortDate(value) {
    const date = new Date(value);
    const month = soraniMonths[date.getMonth()];
    return `${pad2(date.getDate())} ${month}، ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
  }

  function isToday(value) {
    const date = new Date(value);
    const now = new Date();
    return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth() && date.getDate() === now.getDate();
  }

  function flash(text, type = "success") {
    ui.message = { text, type };
    window.setTimeout(() => {
      if (ui.message?.text === text) {
        ui.message = null;
        render();
      }
    }, 2600);
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function escapeAttr(value) {
    return escapeHtml(value);
  }

  function icon(name) {
    const icons = {
      cart: `<path d="M6 6h15l-2 9H8L6 6Z"/><path d="M6 6 5 3H2"/><circle cx="9" cy="20" r="1.7"/><circle cx="18" cy="20" r="1.7"/>`,
      box: `<path d="m3 7 9-4 9 4-9 4-9-4Z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/>`,
      users: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
      wallet: `<path d="M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/><path d="M3 7V5a2 2 0 0 1 2-2h12"/><path d="M16 13h5"/><circle cx="17.5" cy="13" r="1"/>`,
      receipt: `<path d="M5 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1V2H5Z"/><path d="M9 7h6"/><path d="M9 11h6"/><path d="M9 15h4"/>`,
      chart: `<path d="M3 3v18h18"/><path d="M7 15v-4"/><path d="M12 15V7"/><path d="M17 15V9"/>`,
      settings: `<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.8 1.8 0 0 0 .36 2l.05.05a2.1 2.1 0 0 1-3 3l-.05-.05a1.8 1.8 0 0 0-2-.36 1.8 1.8 0 0 0-1 1.64V22a2.1 2.1 0 0 1-4.2 0v-.08a1.8 1.8 0 0 0-1-1.64 1.8 1.8 0 0 0-2 .36l-.05.05a2.1 2.1 0 0 1-3-3l.05-.05a1.8 1.8 0 0 0 .36-2 1.8 1.8 0 0 0-1.64-1H2a2.1 2.1 0 0 1 0-4.2h.08a1.8 1.8 0 0 0 1.64-1 1.8 1.8 0 0 0-.36-2l-.05-.05a2.1 2.1 0 0 1 3-3l.05.05a1.8 1.8 0 0 0 2 .36h.04a1.8 1.8 0 0 0 1-1.64V2a2.1 2.1 0 0 1 4.2 0v.08a1.8 1.8 0 0 0 1 1.64h.04a1.8 1.8 0 0 0 2-.36l.05-.05a2.1 2.1 0 0 1 3 3l-.05.05a1.8 1.8 0 0 0-.36 2v.04a1.8 1.8 0 0 0 1.64 1H22a2.1 2.1 0 0 1 0 4.2h-.08a1.8 1.8 0 0 0-1.64 1Z"/>`,
      login: `<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/>`,
      logout: `<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>`,
      trash: `<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 15H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>`,
      edit: `<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"/>`,
      plus: `<path d="M12 5v14"/><path d="M5 12h14"/>`,
      save: `<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h8"/>`,
      printer: `<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/>`,
      download: `<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>`,
      upload: `<path d="M12 15V3"/><path d="m7 8 5-5 5 5"/><path d="M5 21h14"/>`
    };
    return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[name] || icons.box}</svg>`;
  }
})();
