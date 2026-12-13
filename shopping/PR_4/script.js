let allProducts = [];
let pricing = { currency: "₹", delivery: 50 };
let cart = JSON.parse(localStorage.getItem("pr4Cart")) || [];

const $ = id => document.getElementById(id);
const saveCart = () => localStorage.setItem("pr4Cart", JSON.stringify(cart));

async function fetchJSON(url) {
    const res = await fetch(url);
    if (!res.ok) {
        throw new Error(`${url} (HTTP ${res.status})`);
    }
    return res.json();
}

async function loadProducts(featured = false) {
    const grid = $("productGrid");
    const filter = $("categoryFilter");
    if (!grid) return;

    grid.innerHTML = "<p>Loading products...</p>";
    try {
        const [products, categories] = await Promise.all([
            fetchJSON("data/products.json"),
            fetchJSON("data/categories.json")
        ]);
        allProducts = featured ? products.slice(0, 4) : products;

        if (filter) {
            filter.innerHTML = categories
                .map(c => `<option value="${c.value}">${c.label}</option>`)
                .join("");
            filter.value = localStorage.getItem("preferredCategory") || "all";
        }
        filterProducts();
    } catch (e) {
        grid.innerHTML = `<p class="error-msg">Error loading products: ${e.message}. Run using Live Server.</p>`;
    }
}

function filterProducts() {
    const grid = $("productGrid");
    const filter = $("categoryFilter");
    const cat = filter ? filter.value : "all";
    if (filter) {
        localStorage.setItem("preferredCategory", cat);
    }

    const list = cat === "all"
        ? allProducts
        : allProducts.filter(p => p.category === cat);

    grid.innerHTML = list.map(p => `
        <div class="card" data-category="${p.category}">
            <div class="product-icon">${p.icon}</div>
            <h3>${p.name}</h3>
            <p class="price">₹${p.price}</p>
            <button class="btn-toggle" onclick="toggleDetails(this)">More Details</button>
            <p class="details hidden">${p.desc}</p>
            <button class="btn-action" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
    `).join("");
}

function toggleDetails(btn) {
    const isHidden = btn.nextElementSibling.classList.toggle("hidden");
    btn.innerText = isHidden ? "More Details" : "Hide Details";
}

function addToCart(id) {
    const prod = allProducts.find(p => p.id === id);
    if (!prod) return;

    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty++;
    } else {
        cart.push({ id: prod.id, name: prod.name, price: prod.price, qty: 1 });
    }
    saveCart();
    alert(`${prod.name} was added to your cart!`);
}

function changeQty(id, d) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += d;
    }
    cart = cart.filter(i => i.qty > 0);
    saveCart();
    displayCart();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    displayCart();
}

async function displayCart() {
    const box = $("cartItems");
    const totalEl = $("totalPrice");
    const summary = $("orderSummary");
    const breakdown = $("priceBreakdown");

    if (summary && breakdown) {
        try {
            pricing = await fetchJSON("data/pricing.json");
        } catch {}
    }

    const c = pricing.currency;
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

    if (box && totalEl) {
        box.innerHTML = cart.length
            ? cart.map(i => `
                <div class="cart-item">
                    <span>${i.name} - ${c}${i.price} x ${i.qty}</span>
                    <button class="btn-remove" onclick="removeFromCart(${i.id})">Remove</button>
                    <button class="btn-toggle" onclick="changeQty(${i.id}, 1)">+</button>
                    <button class="btn-toggle" onclick="changeQty(${i.id}, -1)">-</button>
                </div>
            `).join("")
            : "<p>Your cart is empty.</p>";
        totalEl.innerText = `Total: ${c}${subtotal}`;
    }

    if (summary && breakdown) {
        const rows = cart
            .map(i => `<tr><td>${i.name}</td><td>${i.qty}</td><td>${c}${i.price * i.qty}</td></tr>`)
            .join("");
        const del = cart.length ? pricing.delivery : 0;

        summary.innerHTML = `
            <tr><th>Item</th><th>Qty</th><th>Amount</th></tr>
            ${rows || "<tr><td colspan='3'>No items in cart.</td></tr>"}
        `;
        breakdown.innerHTML = `
            <tr><th>Price Breakdown</th><th>Amount</th></tr>
            <tr><td>Subtotal</td><td>${c}${subtotal}</td></tr>
            <tr><td>Delivery</td><td>${c}${del}</td></tr>
            <tr><th>Total</th><th>${c}${subtotal + del}</th></tr>
        `;
    }
}
function validateCheckout(e) {
    e.preventDefault();
    const name = $("custName").value.trim();
    const addr = $("custAddress").value.trim();
    const msg = $("successMsg");

    $("nameErr").innerText = name ? "" : "Please enter your full name.";
    $("addressErr").innerText = !addr
        ? "Please enter your delivery address."
        : addr.length < 10
            ? "Address is too short."
            : "";
    msg.classList.add("hidden");

    if (!name || addr.length < 10) return;
    if (!cart.length) {
        alert("Please add items to cart before checking out.");
        return;
    }

    msg.classList.remove("hidden");
    cart = [];
    saveCart();
    displayCart();
    e.target.reset();
}
function validateEnquiry(e) {
    e.preventDefault();
    const email = $("enqEmail").value.trim();
    const text = $("enqMessage").value.trim();
    const ok = $("enqSuccess");

    $("emailErr").innerText = email.includes("@") ? "" : "Please enter a valid email address.";
    $("msgErr").innerText = text ? "" : "Message cannot be empty.";
    ok.classList.add("hidden");

    if (email.includes("@") && text) {
        ok.classList.remove("hidden");
        e.target.reset();
    }
}
