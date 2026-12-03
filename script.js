const products = {
  sticker: {
    name: "Lets run away sticker",
    price: 5,
    image: "images/sticker.png",
    details: "4" Printed on vinyl. Waterproof, scratch-proof and long-lasting."
  },
  print: {
    name: "Dunks",
    price: 4,
    image: "images/print.png",
    details: "3" vinyl soft touvh sticker."
  },
  keycharm: {
    name: "Raven",
    price: 5,
    image: "images/keycharm.png",
    details: "4" matte sticker. Waterproof, scratch-proof and long-lasting."
  }
};

// Turns 5 into "$5.00"
function money(number) {
  return "$" + number.toFixed(2);
}


// =====================================================
// 2. THE CART
// It looks like this:  { sticker: 2, print: 1 }
// (product id : how many)
// =====================================================
let cart = JSON.parse(localStorage.getItem("shopCart")) || {};

function saveCart() {
  localStorage.setItem("shopCart", JSON.stringify(cart));
  showCart();
}

function addToCart(id, qty) {
  cart[id] = (cart[id] || 0) + qty;
  saveCart();
}

function changeQty(id, change) {
  cart[id] = cart[id] + change;
  if (cart[id] < 1) {
    cart[id] = 1;
  }
  saveCart();
}

function removeItem(id) {
  delete cart[id];
  saveCart();
}

function getTotal() {
  let total = 0;
  for (let id in cart) {
    total = total + products[id].price * cart[id];
  }
  return total;
}

// Draws the cart panel and updates the number on the cart button
function showCart() {
  let html = "";
  let count = 0;

  for (let id in cart) {
    count = count + cart[id];
    html += `
      <div class="cart-item">
        <img src="${products[id].image}" alt="${products[id].name}">
        <div class="cart-item-info">
          <div class="cart-item-top">
            <span>${products[id].name}</span>
            <strong>${money(products[id].price * cart[id])}</strong>
          </div>
          <span class="qty">
            <button onclick="changeQty('${id}', -1)">-</button>
            ${cart[id]}
            <button onclick="changeQty('${id}', 1)">+</button>
          </span>
          <button class="trash" onclick="removeItem('${id}')">🗑️</button>
        </div>
      </div>
    `;
  }

  if (count === 0) {
    html = "<p>Your cart is empty.</p>";
  }

  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-items").innerHTML = html;
  document.getElementById("cart-total").textContent = money(getTotal());
}

function toggleCart() {
  document.getElementById("cart-drawer").classList.toggle("open");
}


// =====================================================
// 3. PRODUCT PAGE
// The link looks like product.html?id=sticker
// =====================================================
let currentId = "sticker";
let qty = 1;

if (document.getElementById("product-name")) {
  const params = new URLSearchParams(window.location.search);
  currentId = params.get("id") || "sticker";

  document.getElementById("product-name").textContent = products[currentId].name;
  document.getElementById("product-price").textContent = money(products[currentId].price);
  document.getElementById("product-image").src = products[currentId].image;
  document.getElementById("product-details").textContent = products[currentId].details;
}

function changeProductQty(change) {
  qty = qty + change;
  if (qty < 1) {
    qty = 1;
  }
  document.getElementById("product-qty").textContent = qty;
}

function addCurrentProduct() {
  addToCart(currentId, qty);
  document.getElementById("cart-drawer").classList.add("open");
}


// =====================================================
// 4. CHECKOUT PAGE
// =====================================================
if (document.getElementById("checkout-items")) {
  let html = "";
  for (let id in cart) {
    html += `
      <div class="summary-line">
        <span>${products[id].name} x ${cart[id]}</span>
        <span>${money(products[id].price * cart[id])}</span>
      </div>
    `;
  }
  document.getElementById("checkout-items").innerHTML = html;
  document.getElementById("sum-total").textContent = money(getTotal());

  document.getElementById("checkout-form").onsubmit = function (event) {
    event.preventDefault();   // stops the page from reloading

    if (getTotal() === 0) {
      alert("Your cart is empty!");
      return;
    }

    const customerName = document.getElementById("name").value;
    cart = {};
    saveCart();

    document.getElementById("checkout-area").innerHTML = `
      <div class="thank-you">
        <h2>Thank you, ${customerName}!</h2>
        <p>Your demo order was placed. No payment was taken because this is a prototype.</p>
        <a href="index.html" class="pill">Back to home</a>
      </div>
    `;
  };
}


// =====================================================
// 5. START when the page loads
// =====================================================
showCart();
document.getElementById("cart-button").onclick = toggleCart;
