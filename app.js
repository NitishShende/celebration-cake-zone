
/* ==========================================
   CELEBRATION CAKE ZONE
   Main Website JavaScript
========================================== */

const PRODUCTS = [
  // CAKES
  {
    id: "black-forest",
    name: "Black Forest",
    category: "cakes",
    description: "Chocolate sponge, cream and cherries",
    price: 499,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700&q=80",
    label: "Bestseller"
  },
  {
    id: "chocolate-truffle",
    name: "Chocolate Truffle",
    category: "chocolate",
    description: "Rich chocolate layers and ganache",
    price: 599,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700&q=80",
    label: "Popular"
  },
  {
    id: "pineapple",
    name: "Pineapple Cake",
    category: "classic",
    description: "Soft sponge with pineapple cream",
    price: 449,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=700&q=80"
  },
  {
    id: "red-velvet",
    name: "Red Velvet",
    category: "premium",
    description: "Classic red velvet with smooth cream",
    price: 699,
    image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=700&q=80",
    label: "Premium"
  },
  {
    id: "white-forest",
    name: "White Forest",
    category: "classic",
    description: "White chocolate, cream and cherries",
    price: 549,
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=700&q=80"
  },
  {
    id: "butterscotch",
    name: "Butterscotch",
    category: "classic",
    description: "Crunchy praline with creamy layers",
    price: 499,
    image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=700&q=80"
  },
  {
    id: "photo-cake",
    name: "Photo Cake",
    category: "premium",
    description: "A personalised cake for your memories",
    price: 799,
    image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=700&q=80",
    label: "Personalised"
  },
  {
    id: "theme-cake",
    name: "Theme Cake",
    category: "premium",
    description: "Custom themed celebration cake",
    price: 999,
    image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=700&q=80"
  },

  // PASTRIES
  {
    id: "chocolate-pastry",
    name: "Chocolate Pastry",
    category: "pastries",
    description: "Rich chocolate pastry",
    price: 80,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700&q=80"
  },
  {
    id: "pineapple-pastry",
    name: "Pineapple Pastry",
    category: "pastries",
    description: "Soft pineapple cream pastry",
    price: 70,
    image: "https://images.unsplash.com/photo-1562440499-64c9a111f713?w=700&q=80"
  },
  {
    id: "red-velvet-pastry",
    name: "Red Velvet Pastry",
    category: "pastries",
    description: "Smooth red velvet layers",
    price: 100,
    image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=700&q=80"
  },

  // CUPCAKES
  {
    id: "chocolate-cupcake",
    name: "Chocolate Cupcake",
    category: "cupcakes",
    description: "Chocolate cupcake with creamy topping",
    price: 65,
    image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=700&q=80"
  },
  {
    id: "vanilla-cupcake",
    name: "Vanilla Cupcake",
    category: "cupcakes",
    description: "Soft vanilla cupcake",
    price: 55,
    image: "https://images.unsplash.com/photo-1519869325930-281384150729?w=700&q=80"
  },

  // DESSERTS
  {
    id: "chocolate-dessert",
    name: "Chocolate Dessert",
    category: "desserts",
    description: "A delicious chocolate treat",
    price: 120,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700&q=80"
  },
  {
    id: "dessert-cup",
    name: "Dessert Cup",
    category: "desserts",
    description: "Creamy layered dessert",
    price: 100,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700&q=80"
  },

  // SWEETS
  {
    id: "motichoor-ladoo",
    name: "Motichoor Ladoo",
    category: "sweets",
    description: "Traditional Indian sweet",
    price: 300,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1605197161470-5d8f6f2f2f5c?w=700&q=80"
  },
  {
    id: "kaju-katli",
    name: "Kaju Katli",
    category: "sweets",
    description: "Rich cashew sweet",
    price: 800,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1589119908995-c6837fa14848?w=700&q=80",
    label: "Popular"
  },
  {
    id: "gulab-jamun",
    name: "Gulab Jamun",
    category: "sweets",
    description: "Traditional syrup-soaked sweet",
    price: 300,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1666190092159-6f7e8f7f8c3e?w=700&q=80"
  },
  {
    id: "milk-peda",
    name: "Milk Peda",
    category: "sweets",
    description: "Traditional milk-based sweet",
    price: 400,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1605197161470-5d8f6f2f2f5c?w=700&q=80"
  },
  {
    id: "barfi",
    name: "Barfi",
    category: "sweets",
    description: "Classic Indian mithai",
    price: 400,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1589119908995-c6837fa14848?w=700&q=80"
  },
  {
    id: "rasgulla",
    name: "Rasgulla",
    category: "sweets",
    description: "Soft and spongy Bengali sweet",
    price: 250,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1666190092159-6f7e8f7f8c3e?w=700&q=80"
  }
];

/* ==========================================
   STORAGE
========================================== */

const CART_KEY = "ccz_cart";
const ORDERS_KEY = "ccz_orders";

let cart = loadData(CART_KEY, []);
let orders = loadData(ORDERS_KEY, []);
let activeFilter = "all";

function loadData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error("Storage error:", error);
    return fallback;
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function saveOrders() {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function money(amount) {
  return "₹" + Number(amount || 0).toLocaleString("en-IN");
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

/* ==========================================
   TOAST MESSAGE
========================================== */

function toast(message) {
  const element = document.getElementById("toast");
  if (!element) return;

  element.textContent = message;
  element.classList.add("show");

  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => {
    element.classList.remove("show");
  }, 2600);
}

/* ==========================================
   PRODUCT DISPLAY
========================================== */

function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const filtered = PRODUCTS.filter(product => {
    if (activeFilter === "all") return true;
    if (activeFilter === "cakes") {
      return ["cakes", "chocolate", "classic", "premium"].includes(product.category);
    }
    return product.category === activeFilter;
  });

  grid.innerHTML = filtered.map(product => `
    <article class="product-card">
      ${product.label ? `<span class="product-badge">${escapeHTML(product.label)}</span>` : ""}
      <img
        src="${escapeHTML(product.image)}"
        alt="${escapeHTML(product.name)}"
        loading="lazy"
        onerror="this.src='https://placehold.co/600x400/f1e5d5/493126?text=Celebration+Cake+Zone'">

      <div class="product-info">
        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.description)}</p>
        <div class="product-price">
          ${money(product.price)}${product.unit ? " / " + escapeHTML(product.unit) : ""}
        </div>
        <button
          class="btn btn-primary"
          type="button"
          onclick="addToCart('${product.id}')">
          Add to Cart
        </button>
      </div>
    </article>
  `).join("");
}

/* ==========================================
   CATEGORY FILTERS
========================================== */

function setupFilters() {
  const filters = document.getElementById("filters");
  if (!filters) return;

  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    activeFilter = button.dataset.filter;

    filters.querySelectorAll(".filter-btn").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    renderProducts();
  });
}

/* ==========================================
   CART
========================================== */

function addToCart(productId) {
  const product = PRODUCTS.find(item => item.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      unit: product.unit || "",
      qty: 1,
      custom: false
    });
  }

  saveCart();
  updateCart();
  toast(product.name + " added to cart");
}

function updateCart() {
  const countElement = document.getElementById("cart-count");
  const totalElement = document.getElementById("cart-total");
  const itemsElement = document.getElementById("cart-items");

  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => {
    return sum + (item.custom ? 0 : item.price * item.qty);
  }, 0);

  if (countElement) countElement.textContent = count;
  if (totalElement) totalElement.textContent = money(total);

  if (!itemsElement) return;

  if (!cart.length) {
    itemsElement.innerHTML = `
      <div class="empty-cart">
        <h3>Your cart is empty</h3>
        <p>Add something delicious to get started.</p>
      </div>`;
    return;
  }

  itemsElement.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${escapeHTML(item.image || "")}" alt="${escapeHTML(item.name)}">
      <div class="cart-item-info">
        <h3>${escapeHTML(item.name)}</h3>
        <p>${item.custom ? "Price to be confirmed" : money(item.price)}</p>
        <div class="cart-quantity">
          <button type="button" onclick="changeQty('${item.id}', -1)">−</button>
          <span>${item.qty}</span>
          <button type="button" onclick="changeQty('${item.id}', 1)">+</button>
        </div>
        <button class="remove-item" type="button" onclick="removeItem('${item.id}')">
          Remove
        </button>
      </div>
    </div>
  `).join("");
}

function changeQty(id, amount) {
  const item = cart.find(product => product.id === id);
  if (!item) return;

  item.qty += amount;

  if (item.qty <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  saveCart();
  updateCart();
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCart();
  toast("Item removed");
}

function openCart() {
  document.getElementById("cart-drawer")?.classList.add("open");
  document.getElementById("cart-overlay")?.classList.add("open");
}

function closeCart() {
  document.getElementById("cart-drawer")?.classList.remove("open");
  document.getElementById("cart-overlay")?.classList.remove("open");
}

/* ==========================================
   MODAL
========================================== */

function openModal(content) {
  const modal = document.getElementById("modal-backdrop");
  const body = document.getElementById("modal-content");

  if (!modal || !body) return;

  body.innerHTML = content;
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modal-backdrop")?.classList.remove("open");
  document.body.style.overflow = "";
}

/* ==========================================
   CUSTOM CAKE REQUEST
========================================== */

function openCustom() {
  openModal(`
    <h2>Design Your Dream Cake</h2>
    <p>Tell us what you have in mind. Final pricing will be confirmed by our team.</p>

    <form id="custom-form">
      <label>Your Name</label>
      <input name="name" type="text" placeholder="Enter your name" required>

      <label>Phone Number</label>
      <input name="phone" type="tel" pattern="[0-9]{10}" maxlength="10" placeholder="10-digit mobile number" required>

      <label>Cake Occasion</label>
      <select name="occasion" required>
        <option value="">Select occasion</option>
        <option>Birthday</option>
        <option>Anniversary</option>
        <option>Wedding</option>
        <option>Engagement</option>
        <option>Other</option>
      </select>

      <label>Flavour Preference</label>
      <input name="flavour" type="text" placeholder="Chocolate, vanilla, etc.">

      <label>Design / Theme Details</label>
      <textarea name="design" rows="3" placeholder="Describe your cake design..." required></textarea>

      <label>Preferred Date</label>
      <input name="date" type="date" required>

      <label>Approximate Budget (₹)</label>
      <input name="budget" type="number" min="0" placeholder="Your approximate budget">

      <button class="btn btn-primary" type="submit">Submit Custom Request</button>
    </form>
  `);

  const form = document.getElementById("custom-form");
  const dateInput = form.querySelector('[name="date"]');
  dateInput.min = new Date().toISOString().split("T")[0];

  form.addEventListener("submit", event => {
    event.preventDefault();

    const data = Object.fromEntries(new FormData(form).entries());

    const request = {
      id: "CUSTOM-" + Date.now(),
      name: "Custom Cake Request",
      price: 0,
      qty: 1,
      image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=700&q=80",
      custom: true,
      details: data
    };

    cart.push(request);
    saveCart();
    updateCart();
    closeModal();
    toast("Custom cake request added. Price will be confirmed.");
    openCart();
  });
}

/* ==========================================
   CHECKOUT
========================================== */

function checkout() {
  if (!cart.length) {
    toast("Your cart is empty");
    return;
  }

  closeCart();

  const subtotal = cart.reduce((sum, item) => {
    return sum + (item.custom ? 0 : item.price * item.qty);
  }, 0);

  openModal(`
    <h2>Complete Your Order</h2>
    <p>Share your details so we can process your order request.</p>

    <div class="checkout-summary">
      <strong>Product total: ${money(subtotal)}</strong>
      <p>Custom cake prices and delivery charges, if applicable, will be confirmed separately.</p>
    </div>

    <form id="checkout-form">
      <label>Full Name</label>
      <input name="name" type="text" placeholder="Your name" required>

      <label>Mobile Number</label>
      <input name="phone" type="tel" pattern="[0-9]{10}" maxlength="10" placeholder="10-digit mobile number" required>

      <label>Email (optional)</label>
      <input name="email" type="email" placeholder="Email address">

      <label>Order Type</label>
      <select name="fulfilment" id="fulfilment" required>
        <option value="Delivery">Home Delivery</option>
        <option value="Pickup">Store Pickup</option>
      </select>

      <label>Preferred Date</label>
      <input name="date" type="date" required>

      <label>Preferred Time</label>
      <input name="time" type="time" required>

      <div id="delivery-address-field">
        <label>Delivery Address</label>
        <textarea name="address" rows="3" placeholder="House number, area, landmark, Raipur"></textarea>
      </div>

      <label>Additional Instructions (optional)</label>
      <textarea name="notes" rows="2" placeholder="Any special instructions?"></textarea>

      <button class="btn btn-primary" type="submit">Place Order Request</button>
    </form>
  `);

  const form = document.getElementById("checkout-form");
  const fulfilment = document.getElementById("fulfilment");
  const addressField = document.getElementById("delivery-address-field");
  const addressInput = form.querySelector('[name="address"]');
  const dateInput = form.querySelector('[name="date"]');

  dateInput.min = new Date().toISOString().split("T")[0];
  addressInput.required = true;

  fulfilment.addEventListener("change", () => {
    const delivery = fulfilment.value === "Delivery";
    addressField.style.display = delivery ? "block" : "none";
    addressInput.required = delivery;
  });

  form.addEventListener("submit", event => {
    event.preventDefault();

    const data = Object.fromEntries(new FormData(form).entries());
    const orderId = "CCZ" + Date.now().toString().slice(-8);

    const order = {
      id: orderId,
      customer: data,
      items: [...cart],
      total: subtotal,
      status: "Order Received",
      createdAt: new Date().toISOString()
    };

    orders.push(order);
    saveOrders();

    cart = [];
    saveCart();
    updateCart();
    closeModal();

    openModal(`
      <div class="order-success">
        <h2>Thank You!</h2>
        <p>Your order request has been recorded in this browser.</p>
        <h3>Your Order ID</h3>
        <p class="order-id">${escapeHTML(orderId)}</p>
        <p>Please save this ID to track your demo order.</p>
        <button class="btn btn-primary" id="success-close" type="button">Continue Shopping</button>
      </div>
    `);

    document.getElementById("success-close").addEventListener("click", closeModal);
  });
}

/* ==========================================
   ORDER TRACKING
========================================== */

function trackOrder(event) {
  event.preventDefault();

  const input = document.getElementById("track-id");
  const result = document.getElementById("track-result");

  if (!input || !result) return;

  const orderId = input.value.trim().toUpperCase();
  const order = orders.find(item => item.id.toUpperCase() === orderId);

  if (!order) {
    result.innerHTML = "<p>Order not found. Please check your order ID in this browser.</p>";
    return;
  }

  result.innerHTML = `
    <div class="tracking-card">
      <h3>Order ${escapeHTML(order.id)}</h3>
      <p><strong>Customer:</strong> ${escapeHTML(order.customer.name)}</p>
      <p><strong>Status:</strong> ${escapeHTML(order.status)}</p>
      <p><strong>Total:</strong> ${money(order.total)}</p>
      <p><strong>Order Date:</strong> ${new Date(order.createdAt).toLocaleString("en-IN")}</p>
    </div>
  `;
}

/* ==========================================
   ADMIN AND KITCHEN DEMO DASHBOARD
========================================== */

const ORDER_STATUSES = [
  "Order Received",
  "Confirmed",
  "Preparing",
  "Ready",
  "Out for Delivery",
  "Completed",
  "Cancelled"
];

function renderManagement(type) {
  const isAdmin = type === "admin";
  const title = isAdmin ? "Admin Dashboard" : "Kitchen Staff Dashboard";
  const password = isAdmin ? "admin123" : "staff123";
  const sessionKey = isAdmin ? "ccz_admin_login" : "ccz_staff_login";

  document.body.innerHTML = `
    <main class="admin-page">
      <div class="admin-container">
        <div class="admin-card">
          <h1>${title}</h1>
          <p>Celebration Cake Zone – Demo Management Panel</p>
          <button type="button" onclick="location.href=location.pathname">Back to Website</button>
        </div>

        <div id="management-login" class="login-card">
          <h2>Login</h2>
          <form id="management-login-form">
            <label>Demo Password</label>
            <input id="management-password" type="password" placeholder="Enter demo password" required>
            <button type="submit">Login</button>
            <p id="management-error"></p>
          </form>
          <p>Demo access only. This password system is not secure for real business use.</p>
        </div>

        <div id="management-dashboard" class="management-card" style="display:none">
          <h2>Order Management</h2>
          <button type="button" id="management-logout">Logout</button>
          <div id="management-orders"></div>
        </div>
      </div>
    </main>
  `;

  const loginForm = document.getElementById("management-login-form");
  const loginPanel = document.getElementById("management-login");
  const dashboard = document.getElementById("management-dashboard");

  function showDashboard() {
    loginPanel.style.display = "none";
    dashboard.style.display = "block";
    renderManagementOrders(type);
  }

  if (sessionStorage.getItem(sessionKey) === "true") {
    showDashboard();
  }

  loginForm.addEventListener("submit", event => {
    event.preventDefault();

    const entered = document.getElementById("management-password").value;
    if (entered === password) {
      sessionStorage.setItem(sessionKey, "true");
      showDashboard();
    } else {
      document.getElementById("management-error").textContent = "Incorrect password.";
    }
  });

  document.getElementById("management-logout").addEventListener("click", () => {
    sessionStorage.removeItem(sessionKey);
    location.reload();
  });
}

function renderManagementOrders(type) {
  const container = document.getElementById("management-orders");
  if (!container) return;

  if (!orders.length) {
    container.innerHTML = "<p>No orders have been placed in this browser yet.</p>";
    return;
  }

  container.innerHTML = `
    <div style="overflow-x:auto">
      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Phone</th>
            <th>Items</th>
            <th>Total</th>
            <th>Status</th>
            <th>Update</th>
          </tr>
        </thead>
        <tbody>
          ${orders.map(order => `
            <tr>
              <td>${escapeHTML(order.id)}</td>
              <td>${escapeHTML(order.customer.name)}</td>
              <td>${escapeHTML(order.customer.phone)}</td>
              <td>${order.items.map(item => `${escapeHTML(item.name)} × ${item.qty}`).join("<br>")}</td>
              <td>${money(order.total)}</td>
              <td>${escapeHTML(order.status)}</td>
              <td>
                <select onchange="updateOrderStatus('${order.id}', this.value)">
                  ${ORDER_STATUSES.map(status => `
                    <option value="${escapeHTML(status)}" ${order.status === status ? "selected" : ""}>
                      ${escapeHTML(status)}
                    </option>
                  `).join("")}
                </select>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function updateOrderStatus(orderId, status) {
  const order = orders.find(item => item.id === orderId);
  if (!order || !ORDER_STATUSES.includes(status)) return;

  order.status = status;
  saveOrders();
  renderManagementOrders(location.hash === "#kitchen" ? "kitchen" : "admin");
  toast("Order status updated");
}

/* ==========================================
   MOBILE MENU
========================================== */

function setupMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");

  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
    });
  });
}

/* ==========================================
   INITIALISE WEBSITE
========================================== */

function initialiseWebsite() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  renderProducts();
  updateCart();
  setupFilters();
  setupMobileMenu();

  document.getElementById("cart-open")?.addEventListener("click", openCart);
  document.getElementById("cart-close")?.addEventListener("click", closeCart);
  document.getElementById("cart-overlay")?.addEventListener("click", closeCart);
  document.getElementById("checkout-open")?.addEventListener("click", checkout);
  document.getElementById("custom-start")?.addEventListener("click", openCustom);
  document.getElementById("track-form")?.addEventListener("submit", trackOrder);
  document.getElementById("modal-close")?.addEventListener("click", closeModal);

  document.getElementById("modal-backdrop")?.addEventListener("click", event => {
    if (event.target.id === "modal-backdrop") closeModal();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeModal();
      closeCart();
    }
  });

  if (location.hash === "#admin") {
    renderManagement("admin");
  } else if (location.hash === "#kitchen") {
    renderManagement("kitchen");
  }
}

document.addEventListener("DOMContentLoaded", initialiseWebsite);
