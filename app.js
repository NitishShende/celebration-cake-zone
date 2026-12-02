
/* ==========================================
   CELEBRATION CAKE ZONE
   Complete Website JavaScript
========================================== */

"use strict";

/* ==========================================
   1. PRODUCT CATALOGUE — 60 PRODUCTS
========================================== */



/* ==========================================
   CELEBRATION CAKE ZONE
   Complete Website JavaScript
========================================== */

"use strict";

/* ==========================================
   1. PRODUCT IMAGE PATHS
========================================== */

function photo(search, lock) {
  const imageMap = {
    "black forest cake": "images/cakes/black-forest.jpg",
    "chocolate truffle cake": "images/cakes/chocolate-truffle.jpg",
    "pineapple cream cake": "images/cakes/pineapple.jpg",
    "red velvet cake": "images/cakes/red-velvet.jpg",
    "white forest cake": "images/cakes/white-forest.jpg",
    "butterscotch cake": "images/cakes/butterscotch.jpg",
    "chocolate birthday cake": "images/cakes/chocolate-cake.jpg",
    "photo print cake": "images/cakes/photo-cake.jpg",
    "designer theme cake": "images/cakes/theme-cake.jpg",
    "vanilla cream cake": "images/cakes/vanilla-cake.jpg",
    "strawberry cream cake": "images/cakes/strawberry-cake.jpg",
    "mango cake dessert": "images/cakes/mango-cake.jpg",
    "oreo chocolate cake": "images/cakes/oreo-cake.jpg",
    "kitkat cake": "images/cakes/kitkat-cake.jpg",
    "ferrero rocher cake": "images/cakes/ferrero-cake.jpg",
    "blueberry cake": "images/cakes/blueberry-cake.jpg",
    "coffee cream cake": "images/cakes/coffee-cake.jpg",
    "fresh fruit cake": "images/cakes/fruit-cake.jpg",
    "anniversary cake": "images/cakes/anniversary-cake.jpg",
    "wedding cake": "images/cakes/wedding-cake.jpg"
  };

  return imageMap[String(search).toLowerCase().trim()] ||
    "https://placehold.co/700x600/fff3e3/70483c?text=Celebration+Cake+Zone";
}
 


const PRODUCTS = [

  // =============== 20 CAKES ===============

  {id:"black-forest",name:"Black Forest Cake",category:"classic",group:"cakes",description:"Chocolate sponge, cream and cherries",price:499,image:photo("black forest cake",101),label:"Bestseller"},
  {id:"chocolate-truffle",name:"Chocolate Truffle Cake",category:"chocolate",group:"cakes",description:"Rich chocolate layers and ganache",price:599,image:photo("chocolate truffle cake",102)},
  {id:"pineapple",name:"Pineapple Cake",category:"classic",group:"cakes",description:"Fresh pineapple and whipped cream",price:449,image:photo("pineapple cream cake",103)},
  {id:"red-velvet",name:"Red Velvet Cake",category:"premium",group:"cakes",description:"Red velvet sponge with creamy frosting",price:699,image:photo("red velvet cake",104),label:"Popular"},
  {id:"white-forest",name:"White Forest Cake",category:"classic",group:"cakes",description:"White chocolate, cream and cherries",price:549,image:photo("white forest cake",105)},
  {id:"butterscotch",name:"Butterscotch Cake",category:"classic",group:"cakes",description:"Crunchy praline and butterscotch cream",price:499,image:photo("butterscotch cake",106)},
  {id:"chocolate-cake",name:"Chocolate Cake",category:"chocolate",group:"cakes",description:"Classic rich chocolate cream cake",price:549,image:photo("chocolate birthday cake",107)},
  {id:"photo-cake",name:"Photo Cake",category:"premium",group:"cakes",description:"Personalised photo cake for special moments",price:799,image:photo("photo print cake",108)},
  {id:"theme-cake",name:"Theme Cake",category:"premium",group:"cakes",description:"Beautiful customised theme cake",price:999,image:photo("designer theme cake",109),label:"Custom"},
  {id:"vanilla-cake",name:"Vanilla Cake",category:"classic",group:"cakes",description:"Soft vanilla sponge and fresh cream",price:399,image:photo("vanilla cream cake",110)},
  {id:"strawberry-cake",name:"Strawberry Cake",category:"classic",group:"cakes",description:"Strawberry cream with fruity layers",price:549,image:photo("strawberry cream cake",111)},
  {id:"mango-cake",name:"Mango Cake",category:"classic",group:"cakes",description:"Mango flavoured cream and sponge",price:549,image:photo("mango cake dessert",112)},
  {id:"oreo-cake",name:"Oreo Cake",category:"chocolate",group:"cakes",description:"Chocolate cake with Oreo cookies",price:649,image:photo("oreo chocolate cake",113)},
  {id:"kitkat-cake",name:"KitKat Cake",category:"chocolate",group:"cakes",description:"Chocolate cake decorated with wafer bars",price:699,image:photo("kitkat cake",114)},
  {id:"ferrero-cake",name:"Ferrero Rocher Cake",category:"premium",group:"cakes",description:"Chocolate hazelnut celebration cake",price:899,image:photo("ferrero rocher cake",115)},
  {id:"blueberry-cake",name:"Blueberry Cake",category:"premium",group:"cakes",description:"Blueberry filling with creamy frosting",price:699,image:photo("blueberry cake",116)},
  {id:"coffee-cake",name:"Coffee Cake",category:"chocolate",group:"cakes",description:"Coffee flavoured cream and sponge",price:599,image:photo("coffee cream cake",117)},
  {id:"fruit-cake",name:"Fresh Fruit Cake",category:"premium",group:"cakes",description:"Seasonal fruits with fresh cream",price:649,image:photo("fresh fruit cake",118)},
  {id:"anniversary-cake",name:"Anniversary Cake",category:"premium",group:"cakes",description:"Elegant cake for anniversary celebrations",price:899,image:photo("anniversary cake",119)},
  {id:"wedding-cake",name:"Wedding Cake",category:"premium",group:"cakes",description:"Elegant multi-layer celebration cake",price:1999,image:photo("wedding cake",120),label:"Special"},

  // =============== 10 PASTRIES ===============

 
{id:"chocolate-pastry",name:"Chocolate Pastry",category:"pastries",description:"Soft chocolate pastry with cream",price:80,image:"images/pastries/chocolate-pastry.jpg"},
{id:"pineapple-pastry",name:"Pineapple Pastry",category:"pastries",description:"Pineapple cream pastry",price:70,image:"images/pastries/pineapple-pastry.jpg"},
{id:"red-velvet-pastry",name:"Red Velvet Pastry",category:"pastries",description:"Red velvet sponge and cream cheese",price:100,image:"images/pastries/red-velvet-pastry.jpg"},
{id:"black-forest-pastry",name:"Black Forest Pastry",category:"pastries",description:"Chocolate, cream and cherry pastry",price:80,image:"images/pastries/black-forest-pastry.jpg"},
{id:"white-forest-pastry",name:"White Forest Pastry",category:"pastries",description:"White chocolate and cream pastry",price:85,image:"images/pastries/white-forest-pastry.jpg"},
{id:"butterscotch-pastry",name:"Butterscotch Pastry",category:"pastries",description:"Butterscotch cream and crunchy praline",price:80,image:"images/pastries/butterscotch-pastry.jpg"},
{id:"mango-pastry",name:"Mango Pastry",category:"pastries",description:"Mango cream layered pastry",price:90,image:"images/pastries/mango-pastry.jpg"},
{id:"strawberry-pastry",name:"Strawberry Pastry",category:"pastries",description:"Strawberry cream pastry",price:90,image:"images/pastries/strawberry-pastry.jpg"},
{id:"coffee-pastry",name:"Coffee Pastry",category:"pastries",description:"Coffee cream pastry",price:90,image:"images/pastries/coffee-pastry.jpg"},
{id:"fruit-pastry",name:"Fresh Fruit Pastry",category:"pastries",description:"Fresh fruit topped pastry",price:100,image:"images/pastries/fruit-pastry.jpg"},


 
// =============== 8 CUPCAKES ===============

{id:"chocolate-cupcake",name:"Chocolate Cupcake",category:"cupcakes",description:"Chocolate sponge with chocolate frosting",price:65,image:"images/cupcakes/chocolate-cupcake.jpg"},
{id:"vanilla-cupcake",name:"Vanilla Cupcake",category:"cupcakes",description:"Vanilla sponge with creamy topping",price:55,image:"images/cupcakes/vanilla-cupcake.jpg"},
{id:"red-velvet-cupcake",name:"Red Velvet Cupcake",category:"cupcakes",description:"Red velvet with cream cheese frosting",price:75,image:"images/cupcakes/red-velvet-cupcake.jpg"},
{id:"strawberry-cupcake",name:"Strawberry Cupcake",category:"cupcakes",description:"Strawberry frosting and soft sponge",price:70,image:"images/cupcakes/strawberry-cupcake.jpg"},
{id:"oreo-cupcake",name:"Oreo Cupcake",category:"cupcakes",description:"Oreo cream topped cupcake",price:75,image:"images/cupcakes/oreo-cupcake.jpg"},
{id:"butterscotch-cupcake",name:"Butterscotch Cupcake",category:"cupcakes",description:"Butterscotch frosting and praline",price:70,image:"images/cupcakes/butterscotch-cupcake.jpg"},
{id:"coffee-cupcake",name:"Coffee Cupcake",category:"cupcakes",description:"Coffee flavoured cupcake",price:70,image:"images/cupcakes/coffee-cupcake.jpg"},
{id:"fruit-cupcake",name:"Fruit Cupcake",category:"cupcakes",description:"Fresh fruit and cream topping",price:75,image:"images/cupcakes/fruit-cupcake.jpg"},

 // =============== 15 SWEETS ===============

{id:"motichoor-ladoo",name:"Motichoor Ladoo",category:"sweets",description:"Traditional motichoor ladoo",price:300,unit:"kg",image:"images/sweets/motichoor-ladoo.jpg"},

{id:"besan-ladoo",name:"Besan Ladoo",category:"sweets",description:"Traditional gram flour ladoo",price:350,unit:"kg",image:"images/sweets/besan-ladoo.jpg"},

{id:"kaju-katli",name:"Kaju Katli",category:"sweets",description:"Classic cashew sweet with silver leaf",price:800,unit:"kg",image:"images/sweets/kaju-katli.jpg"},

{id:"gulab-jamun",name:"Gulab Jamun",category:"sweets",description:"Soft syrup-soaked gulab jamun",price:300,unit:"kg",image:"images/sweets/gulab-jamun.jpg"},

{id:"milk-peda",name:"Milk Peda",category:"sweets",description:"Traditional creamy milk peda",price:400,unit:"kg",image:"images/sweets/milk-peda.jpg"},

{id:"plain-barfi",name:"Milk Barfi",category:"sweets",description:"Classic milk-based barfi",price:400,unit:"kg",image:"images/sweets/plain-barfi.jpg"},

{id:"rasgulla",name:"Rasgulla",category:"sweets",description:"Soft and spongy rasgulla",price:250,unit:"kg",image:"images/sweets/rasgulla.jpg"},

{id:"rasmalai",name:"Rasmalai",category:"sweets",description:"Soft chenna in creamy milk",price:450,unit:"kg",image:"images/sweets/rasmalai.jpg"},

{id:"soan-papdi",name:"Soan Papdi",category:"sweets",description:"Flaky traditional Indian sweet",price:350,unit:"kg",image:"images/sweets/soan-papdi.jpg"},

{id:"kalakand",name:"Kalakand",category:"sweets",description:"Rich milk cake sweet",price:450,unit:"kg",image:"images/sweets/kalakand.jpg"},

{id:"coconut-barfi",name:"Coconut Barfi",category:"sweets",description:"Traditional coconut sweet",price:350,unit:"kg",image:"images/sweets/coconut-barfi.jpg"},

{id:"kaju-roll",name:"Kaju Roll",category:"sweets",description:"Cashew roll with rich filling",price:850,unit:"kg",image:"images/sweets/kaju-roll.jpg"},

{id:"chocolate-barfi",name:"Chocolate Barfi",category:"sweets",description:"Chocolate flavoured Indian barfi",price:450,unit:"kg",image:"images/sweets/chocolate-barfi.jpg"},

{id:"dry-fruit-ladoo",name:"Dry Fruit Ladoo",category:"sweets",description:"Rich ladoo with assorted dry fruits",price:650,unit:"kg",image:"images/sweets/dry-fruit-ladoo.jpg"},

{id:"moong-dal-halwa",name:"Moong Dal Halwa",category:"sweets",description:"Traditional rich moong dal halwa",price:500,unit:"kg",image:"images/sweets/moong-dal-halwa.jpg"},

  // =============== 7 DESSERTS ===============

  
// =============== 7 DESSERTS ===============

{id:"chocolate-mousse",name:"Chocolate Mousse",category:"desserts",description:"Smooth and creamy chocolate mousse",price:120,image:"images/desserts/chocolate-mousse.jpg"},
{id:"brownie",name:"Chocolate Brownie",category:"desserts",description:"Rich chocolate brownie",price:100,image:"images/desserts/chocolate-brownie.jpg"},
{id:"brownie-icecream",name:"Brownie with Ice Cream",category:"desserts",description:"Warm brownie served with ice cream",price:160,image:"images/desserts/brownie-icecream.jpg"},
{id:"dessert-cup",name:"Chocolate Dessert Cup",category:"desserts",description:"Layered chocolate dessert in a cup",price:100,image:"images/desserts/chocolate-dessert-cup.jpg"},
{id:"tiramisu",name:"Tiramisu",category:"desserts",description:"Coffee-flavoured layered dessert",price:180,image:"images/desserts/tiramisu.jpg"},
{id:"cheesecake",name:"Cheesecake",category:"desserts",description:"Creamy cheesecake with biscuit base",price:180,image:"images/desserts/cheesecake.jpg"},
{id:"fruit-custard",name:"Fruit Custard",category:"desserts",description:"Creamy custard with fresh fruits",price:100,image:"images/desserts/fruit-custard.jpg"}


];


/* ==========================================
   2. STORAGE AND COMMON HELPERS
========================================== */

const CART_KEY = "ccz_cart";
const ORDERS_KEY = "ccz_orders";

function loadData(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.warn("Could not load saved data:", error);
    return [];
  }
}

let cart = loadData(CART_KEY);
let orders = loadData(ORDERS_KEY);

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error("Cart could not be saved:", error);
    toast("Storage full. Please clear some browser data.");
  }
}

function saveOrders() {
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch (error) {
    console.error("Orders could not be saved:", error);
    toast("Order could not be saved in this browser.");
  }
}

function money(amount) {
  return "₹" + Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2
  });
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function localDate() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function toast(message) {
  let element = document.getElementById("toast");

  if (!element) {
    element = document.createElement("div");
    element.id = "toast";
    element.className = "toast";
    document.body.appendChild(element);
  }

  element.textContent = message;
  element.classList.add("show");

  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => {
    element.classList.remove("show");
  }, 2800);
}


/* ==========================================
   3. PRODUCT RENDERING AND FILTERS
========================================== */

function getProductPrice(product, weight = 1) {
  return product.unit === "kg"
    ? product.price * weight
    : product.price;
}

function renderProducts(filter = "all") {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  let filtered = PRODUCTS;

  if (filter === "cakes") {
    filtered = PRODUCTS.filter(product => product.group === "cakes");
  } else if (filter !== "all") {
    filtered = PRODUCTS.filter(product => product.category === filter);
  }

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-cart"><h3>No products found</h3></div>`;
    return;
  }

  grid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img
          src="${escapeHTML(product.image)}"
          alt="${escapeHTML(product.name)}"
          loading="lazy"
          onerror="this.onerror=null;this.src='https://placehold.co/700x600/fff3e3/70483c?text=Cake+Zone';"
        >
        ${product.label ? `<span class="product-badge">${escapeHTML(product.label)}</span>` : ""}
      </div>

      <div class="product-info">
        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.description)}</p>

        ${product.unit === "kg" ? `
          <label class="weight-label" for="weight-${escapeHTML(product.id)}">Choose weight</label>
          <select class="weight-select" id="weight-${escapeHTML(product.id)}">
            <option value="0.25">250 grams</option>
            <option value="0.5">500 grams</option>
            <option value="1">1 kg</option>
          </select>
        ` : ""}

        <div class="product-bottom">
          <div>
            <div class="product-price">
              ${money(product.price)}${product.unit === "kg" ? '<span class="product-unit"> / kg</span>' : ""}
            </div>
          </div>

          <button
            class="add-cart-btn"
            data-add-product="${escapeHTML(product.id)}"
          >
            + Add
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function setupFilters() {
  const filters = document.getElementById("filters");
  if (!filters) return;

  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    filters.querySelectorAll(".filter-btn").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
}


/* ==========================================
   4. CART FUNCTIONS
========================================== */

function addToCart(productId) {
  const product = PRODUCTS.find(item => item.id === productId);
  if (!product) return;

  let weight = 1;

  if (product.unit === "kg") {
    const select = document.getElementById(`weight-${product.id}`);
    weight = Number(select?.value || 0.25);
  }

  const existing = cart.find(item =>
    item.id === productId &&
    Number(item.weight || 0) === weight
  );

  if (existing) {
    if (product.unit === "kg") {
      existing.qty = Number(existing.qty || 1) + 1;
    } else {
      existing.qty = Number(existing.qty || 1) + 1;
    }
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      unit: product.unit || "",
      weight: product.unit === "kg" ? weight : 0,
      qty: 1,
      custom: false
    });
  }

  saveCart();
  updateCart();
  toast(`${product.name} added to cart`);
}

function cartItemTotal(item) {
  if (item.custom) return 0;

  if (item.unit === "kg") {
    return Number(item.price) * Number(item.weight) * Number(item.qty);
  }

  return Number(item.price) * Number(item.qty);
}

function cartSubtotal() {
  return cart.reduce((total, item) => total + cartItemTotal(item), 0);
}

function updateCart() {
  const countElement = document.getElementById("cart-count");
  const totalElement = document.getElementById("cart-total");
  const itemsElement = document.getElementById("cart-items");

  const count = cart.reduce((total, item) => total + Number(item.qty || 1), 0);

  if (countElement) countElement.textContent = count;
  if (totalElement) totalElement.textContent = money(cartSubtotal());

  if (!itemsElement) return;

  if (!cart.length) {
    itemsElement.innerHTML = `
      <div class="empty-cart">
        <span>🛒</span>
        <h3>Your cart is empty</h3>
        <p>Add something delicious to get started.</p>
      </div>
    `;
    return;
  }

  itemsElement.innerHTML = cart.map((item, index) => {
    const weightText = item.unit === "kg"
      ? `${Number(item.weight) * 1000} g each`
      : "";

    return `
      <div class="cart-item">
        <img
          src="${escapeHTML(item.image || "")}"
          alt="${escapeHTML(item.name)}"
          onerror="this.onerror=null;this.src='https://placehold.co/100x100/fff3e3/70483c?text=Item';"
        >

        <div class="cart-item-info">
          <h4>${escapeHTML(item.name)}</h4>
          ${item.custom
            ? `<p>Custom cake request — price to be confirmed</p>`
            : `<p>${money(cartItemTotal(item))} ${weightText ? `· ${weightText}` : ""}</p>`
          }

          <div class="cart-quantity">
            <button data-cart-action="minus" data-index="${index}" aria-label="Decrease quantity">−</button>
            <span>${Number(item.qty || 1)}</span>
            <button data-cart-action="plus" data-index="${index}" aria-label="Increase quantity">+</button>
          </div>
        </div>

        <button
          class="remove-item"
          data-cart-action="remove"
          data-index="${index}"
        >
          Remove
        </button>
      </div>
    `;
  }).join("");
}

function changeQty(index, change) {
  const item = cart[index];
  if (!item) return;

  item.qty = Number(item.qty || 1) + change;

  if (item.qty <= 0) {
    cart.splice(index, 1);
  }

  saveCart();
  updateCart();
}

function removeItem(index) {
  if (!cart[index]) return;
  cart.splice(index, 1);
  saveCart();
  updateCart();
  toast("Item removed from cart");
}

function openCart() {
  document.getElementById("cart-drawer")?.classList.add("active");
  document.getElementById("cart-overlay")?.classList.add("active");
}

function closeCart() {
  document.getElementById("cart-drawer")?.classList.remove("active");
  document.getElementById("cart-overlay")?.classList.remove("active");
}


/* ==========================================
   5. MODAL HELPERS
========================================== */

function openModal(content) {
  const backdrop = document.getElementById("modal-backdrop");
  const modalContent = document.getElementById("modal-content");

  if (!backdrop || !modalContent) return;

  modalContent.innerHTML = content;
  backdrop.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modal-backdrop")?.classList.remove("active");
  document.body.style.overflow = "";
}


/* ==========================================
   6. CUSTOM CAKE REQUEST
========================================== */

function openCustom() {
  closeCart();

  openModal(`
    <span class="eyebrow">PERSONALISED FOR YOU</span>
    <h2>Design Your Dream Cake</h2>
    <p>Share your requirements. Our team can confirm availability and pricing.</p>

    <form id="custom-form">

      <div>
        <label for="custom-name">Your Name *</label>
        <input id="custom-name" name="name" required maxlength="80" placeholder="Enter your name">
      </div>

      <div>
        <label for="custom-phone">Phone Number *</label>
        <input id="custom-phone" name="phone" required inputmode="tel" pattern="[0-9+ -]{10,15}" placeholder="Enter phone number">
      </div>

      <div>
        <label for="custom-occasion">Occasion *</label>
        <select id="custom-occasion" name="occasion" required>
          <option value="">Select occasion</option>
          <option>Birthday</option>
          <option>Anniversary</option>
          <option>Wedding</option>
          <option>Engagement</option>
          <option>Baby Shower</option>
          <option>Other</option>
        </select>
      </div>

      <div>
        <label for="custom-flavour">Preferred Flavour</label>
        <select id="custom-flavour" name="flavour">
          <option value="">Select flavour</option>
          <option>Chocolate</option>
          <option>Black Forest</option>
          <option>Butterscotch</option>
          <option>Vanilla</option>
          <option>Red Velvet</option>
          <option>Pineapple</option>
          <option>Other / Discuss with us</option>
        </select>
      </div>

      <div>
        <label for="custom-design">Cake Design and Requirements *</label>
        <textarea id="custom-design" name="design" required maxlength="1000" placeholder="Describe your cake design, size, colours and other details"></textarea>
      </div>

      <div>
        <label for="custom-date">Required Date *</label>
        <input type="date" id="custom-date" name="date" min="${localDate()}" required>
      </div>

      <div>
        <label for="custom-budget">Approximate Budget</label>
        <select id="custom-budget" name="budget">
          <option value="">Select budget</option>
          <option>Below ₹500</option>
          <option>₹500 - ₹1,000</option>
          <option>₹1,000 - ₹2,000</option>
          <option>₹2,000 - ₹3,000</option>
          <option>Above ₹3,000</option>
        </select>
      </div>

      <button class="btn btn-primary" type="submit">Add Custom Request to Cart</button>
    </form>
  `);
}

function submitCustomRequest(form) {
  const data = new FormData(form);

  const details = {
    customerName: data.get("name"),
    phone: data.get("phone"),
    occasion: data.get("occasion"),
    flavour: data.get("flavour"),
    design: data.get("design"),
    date: data.get("date"),
    budget: data.get("budget")
  };

  const existingIndex = cart.findIndex(item => item.custom);

  const customItem = {
    id: "custom-" + Date.now(),
    name: "Custom Cake Request",
    price: 0,
    image: photo("custom celebration cake", 901),
    qty: 1,
    unit: "",
    weight: 0,
    custom: true,
    details
  };

  if (existingIndex >= 0) {
    cart[existingIndex] = customItem;
  } else {
    cart.push(customItem);
  }

  saveCart();
  updateCart();
  closeModal();
  openCart();
  toast("Custom cake request added");
}


/* ==========================================
   7. CHECKOUT
========================================== */

function checkout() {
  if (!cart.length) {
    toast("Your cart is empty");
    return;
  }

  closeCart();

  const subtotal = cartSubtotal();

  openModal(`
    <span class="eyebrow">ALMOST THERE</span>
    <h2>Complete Your Order</h2>
    <p>Enter your details to create a demo order.</p>

    <div class="checkout-summary">
      <strong>Order subtotal: ${money(subtotal)}</strong>
      <p>Delivery charges and custom cake pricing, if applicable, will be confirmed separately.</p>
    </div>

    <form id="checkout-form">

      <div>
        <label for="customer-name">Full Name *</label>
        <input id="customer-name" name="name" required maxlength="80" placeholder="Your full name">
      </div>

      <div>
        <label for="customer-phone">Phone Number *</label>
        <input id="customer-phone" name="phone" required inputmode="tel" pattern="[0-9+ -]{10,15}" placeholder="Your phone number">
      </div>

      <div>
        <label for="customer-email">Email (Optional)</label>
        <input id="customer-email" name="email" type="email" placeholder="Your email address">
      </div>

      <div>
        <label for="fulfilment">Order Type *</label>
        <select id="fulfilment" name="fulfilment" required>
          <option value="delivery">Home Delivery</option>
          <option value="pickup">Store Pickup</option>
        </select>
      </div>

      <div>
        <label for="order-date">Required Date *</label>
        <input type="date" id="order-date" name="date" min="${localDate()}" required>
      </div>

      <div>
        <label for="order-time">Preferred Time *</label>
        <input type="time" id="order-time" name="time" required>
      </div>

      <div id="address-field">
        <label for="customer-address">Delivery Address *</label>
        <textarea id="customer-address" name="address" placeholder="House number, street, area, city and landmark"></textarea>
      </div>

      <div>
        <label for="order-notes">Additional Notes</label>
        <textarea id="order-notes" name="notes" maxlength="1000" placeholder="Any additional instructions"></textarea>
      </div>

      <button type="submit" class="btn btn-primary">Place Demo Order</button>
    </form>
  `);

  const fulfilment = document.getElementById("fulfilment");
  const addressField = document.getElementById("address-field");
  const addressInput = document.getElementById("customer-address");

  function toggleAddress() {
    const isDelivery = fulfilment.value === "delivery";
    addressField.style.display = isDelivery ? "block" : "none";
    addressInput.required = isDelivery;
  }

  fulfilment.addEventListener("change", toggleAddress);
  toggleAddress();
}

function submitCheckout(form) {
  const data = new FormData(form);
  const fulfilment = data.get("fulfilment");

  const order = {
    id: "CCZ" + Date.now().toString().slice(-8),
    createdAt: new Date().toISOString(),
    customer: {
      name: data.get("name"),
      phone: data.get("phone"),
      email: data.get("email")
    },
    fulfilment,
    date: data.get("date"),
    time: data.get("time"),
    address: fulfilment === "delivery" ? data.get("address") : "Store Pickup",
    notes: data.get("notes"),
    items: JSON.parse(JSON.stringify(cart)),
    total: cartSubtotal(),
    status: "Order Received"
  };

  orders.unshift(order);
  saveOrders();

  cart = [];
  saveCart();
  updateCart();

  openModal(`
    <div class="order-success">
      <span>🎉</span>
      <h2>Thank You!</h2>
      <p>Your demo order has been created in this browser.</p>
      <div class="order-id">${escapeHTML(order.id)}</div>
      <p><strong>Keep this Order ID safe.</strong></p>
      <p>Order status: ${escapeHTML(order.status)}</p>
      <p>Subtotal: ${money(order.total)}</p>
      <button class="btn btn-primary" id="success-close" type="button">Continue Shopping</button>
    </div>
  `);
}


/* ==========================================
   8. ORDER TRACKING
========================================== */

function trackOrder(event) {
  event.preventDefault();

  const input = document.getElementById("track-id");
  const result = document.getElementById("track-result");

  if (!input || !result) return;

  const orderId = input.value.trim().toUpperCase();

  const order = orders.find(item =>
    String(item.id || "").toUpperCase() === orderId
  );

  if (!order) {
    result.innerHTML = `
      <div class="tracking-card">
        <h3>Order Not Found</h3>
        <p>No matching order was found in this browser's saved demo orders.</p>
      </div>
    `;
    return;
  }

  result.innerHTML = `
    <div class="tracking-card">
      <h3>Order ${escapeHTML(order.id)}</h3>
      <p><strong>Status:</strong> ${escapeHTML(order.status || "Order Received")}</p>
      <p><strong>Customer:</strong> ${escapeHTML(order.customer?.name || "Customer")}</p>
      <p><strong>Order date:</strong> ${escapeHTML(order.date || "")}</p>
      <p><strong>Order type:</strong> ${escapeHTML(order.fulfilment || "")}</p>
      <p><strong>Subtotal:</strong> ${money(order.total)}</p>
    </div>
  `;

  result.scrollIntoView({behavior:"smooth",block:"nearest"});
}


/* ==========================================
   9. ADMIN AND KITCHEN DEMO
========================================== */

function renderManagement(type) {
  const isAdmin = type === "admin";
  const title = isAdmin ? "Admin Dashboard" : "Kitchen Staff Dashboard";
  const password = isAdmin ? "admin123" : "staff123";
  const sessionKey = isAdmin ? "ccz_admin_session" : "ccz_staff_session";

  document.body.innerHTML = `
    <main class="management-page">
      <div class="management-container">

        <div class="management-header">
          <div>
            <span class="eyebrow">CELEBRATION CAKE ZONE</span>
            <h1>${title}</h1>
          </div>
          <a class="management-back" href="${location.pathname}">Back to Website</a>
        </div>

        <div id="management-content"></div>
        <div id="management-toast" class="toast"></div>

      </div>
    </main>
  `;

  if (sessionStorage.getItem(sessionKey) === "true") {
    renderManagementOrders(type);
    return;
  }

  document.getElementById("management-content").innerHTML = `
    <div class="management-card management-form">
      <h2>${title} Login</h2>
      <p>Enter the demo password to continue.</p>

      <form id="management-login">
        <label for="management-password">Demo Password</label>
        <input type="password" id="management-password" required placeholder="Enter password">
        <button type="submit" class="btn btn-primary">Login</button>
      </form>
    </div>
  `;

  document.getElementById("management-login").addEventListener("submit", event => {
    event.preventDefault();

    const entered = document.getElementById("management-password").value;

    if (entered !== password) {
      managementToast("Incorrect demo password");
      return;
    }

    sessionStorage.setItem(sessionKey, "true");
    renderManagementOrders(type);
  });
}

function managementToast(message) {
  const element = document.getElementById("management-toast");

  if (!element) {
    toast(message);
    return;
  }

  element.textContent = message;
  element.classList.add("show");

  clearTimeout(managementToast.timer);
  managementToast.timer = setTimeout(() => {
    element.classList.remove("show");
  }, 2500);
}

function renderManagementOrders(type) {
  const container = document.getElementById("management-content");
  if (!container) return;

  const isAdmin = type === "admin";

  if (!orders.length) {
    container.innerHTML = `
      <div class="management-card management-empty">
        <h2>No Orders Yet</h2>
        <p>Orders created in this browser will appear here.</p>
      </div>
      <button class="btn btn-outline" id="management-logout">Logout</button>
    `;

    document.getElementById("management-logout").addEventListener("click", () => {
      sessionStorage.removeItem(isAdmin ? "ccz_admin_session" : "ccz_staff_session");
      location.reload();
    });
    return;
  }

  container.innerHTML = `
    <div class="management-card">
      <h2>${isAdmin ? "All Customer Orders" : "Kitchen Order Queue"}</h2>
      <p>Total saved demo orders: ${orders.length}</p>

      <div class="management-table-wrap">
        <table class="management-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Phone</th>
              <th>Items & Details</th>
              <th>Date</th>
              <th>Type</th>
              <th>Subtotal</th>
              <th>Status</th>
              <th>Update</th>
            </tr>
          </thead>
          <tbody>
            ${orders.map((order, index) => `
              <tr>
                <td>${escapeHTML(order.id)}</td>
                <td>${escapeHTML(order.customer?.name || "")}</td>
                <td>${escapeHTML(order.customer?.phone || "")}</td>
                <td>
                  ${(order.items || []).map(item => `
                    <div>
                      <strong>${escapeHTML(item.name)}</strong>
                      × ${Number(item.qty || 1)}
                      ${item.unit === "kg" ? `(${Number(item.weight) * 1000}g each)` : ""}
                      ${item.custom && item.details ? `
                        <details>
                          <summary>Custom cake details</summary>
                          <p>Occasion: ${escapeHTML(item.details.occasion)}</p>
                          <p>Flavour: ${escapeHTML(item.details.flavour)}</p>
                          <p>Design: ${escapeHTML(item.details.design)}</p>
                          <p>Date: ${escapeHTML(item.details.date)}</p>
                          <p>Budget: ${escapeHTML(item.details.budget)}</p>
                          <p>Contact: ${escapeHTML(item.details.phone)}</p>
                        </details>
                      ` : ""}
                    </div>
                  `).join("")}
                  ${order.notes ? `<p>Notes: ${escapeHTML(order.notes)}</p>` : ""}
                  ${order.address ? `<p>Address: ${escapeHTML(order.address)}</p>` : ""}
                </td>
                <td>${escapeHTML(order.date || "")}<br>${escapeHTML(order.time || "")}</td>
                <td>${escapeHTML(order.fulfilment || "")}</td>
                <td>${money(order.total)}</td>
                <td>${escapeHTML(order.status || "Order Received")}</td>
                <td>
                  <select data-order-status="${index}">
                    ${[
                      "Order Received",
                      "Confirmed",
                      "Preparing",
                      "Ready",
                      "Out for Delivery",
                      "Completed",
                      "Cancelled"
                    ].map(status => `
                      <option value="${status}" ${order.status === status ? "selected" : ""}>
                        ${status}
                      </option>
                    `).join("")}
                  </select>
                  <button data-update-order="${index}">Save</button>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <button class="btn btn-outline" id="management-logout">Logout</button>
  `;

  document.getElementById("management-logout").addEventListener("click", () => {
    sessionStorage.removeItem(isAdmin ? "ccz_admin_session" : "ccz_staff_session");
    location.reload();
  });
}

function updateOrderStatus(index) {
  const select = document.querySelector(`[data-order-status="${index}"]`);
  if (!select || !orders[index]) return;

  orders[index].status = select.value;
  saveOrders();
  renderManagementOrders(location.hash === "#admin" ? "admin" : "kitchen");
  managementToast("Order status updated");
}


/* ==========================================
   10. MOBILE MENU AND EVENT HANDLERS
========================================== */

function setupMobileMenu() {
  const button = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");

  if (!button || !nav) return;

  button.addEventListener("click", () => {
    nav.classList.toggle("open");
    button.setAttribute(
      "aria-expanded",
      nav.classList.contains("open") ? "true" : "false"
    );
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
    });
  });
}

function setupCartEvents() {
  document.getElementById("cart-open")?.addEventListener("click", openCart);
  document.getElementById("cart-close")?.addEventListener("click", closeCart);
  document.getElementById("cart-overlay")?.addEventListener("click", closeCart);

  document.getElementById("checkout-open")?.addEventListener("click", checkout);

  document.getElementById("cart-items")?.addEventListener("click", event => {
    const button = event.target.closest("[data-cart-action]");
    if (!button) return;

    const index = Number(button.dataset.index);
    const action = button.dataset.cartAction;

    if (action === "plus") changeQty(index, 1);
    if (action === "minus") changeQty(index, -1);
    if (action === "remove") removeItem(index);
  });

  document.getElementById("product-grid")?.addEventListener("click", event => {
    const button = event.target.closest("[data-add-product]");
    if (!button) return;

    addToCart(button.dataset.addProduct);
  });
}

function setupModalEvents() {
  document.getElementById("custom-start")?.addEventListener("click", openCustom);

  document.getElementById("modal-close")?.addEventListener("click", closeModal);

  document.getElementById("modal-backdrop")?.addEventListener("click", event => {
    if (event.target.id === "modal-backdrop") closeModal();
  });

  document.getElementById("modal-content")?.addEventListener("submit", event => {
    if (event.target.id === "custom-form") {
      event.preventDefault();
      submitCustomRequest(event.target);
    }

    if (event.target.id === "checkout-form") {
      event.preventDefault();
      submitCheckout(event.target);
    }
  });

  document.getElementById("modal-content")?.addEventListener("click", event => {
    if (event.target.id === "success-close") {
      closeModal();
    }
  });
}

function setupTracking() {
  document.getElementById("track-form")?.addEventListener("submit", trackOrder);
}

function setupManagementEvents() {
  document.body.addEventListener("click", event => {
    const button = event.target.closest("[data-update-order]");
    if (!button) return;

    updateOrderStatus(Number(button.dataset.updateOrder));
  });
}


/* ==========================================
   11. WEBSITE INITIALISATION
========================================== */

function initialiseWebsite() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  renderProducts();
  updateCart();

  setupFilters();
  setupMobileMenu();
  setupCartEvents();
  setupModalEvents();
  setupTracking();
  setupManagementEvents();

  if (location.hash === "#admin") {
    renderManagement("admin");
  } else if (location.hash === "#kitchen") {
    renderManagement("kitchen");
  }
}

document.addEventListener("DOMContentLoaded", initialiseWebsite);
