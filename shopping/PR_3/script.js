let cart = JSON.parse(localStorage.getItem("pr123Cart")) || [];
const saveCart = () => localStorage.setItem("pr123Cart", JSON.stringify(cart));

function addToCart(name, price) {
    cart.push({ name, price });
    saveCart();
    alert(name + " was added to your cart!");
}

function displayCart() {
    const cartBox = document.getElementById("cartItems");
    const totalText = document.getElementById("totalPrice");
    const summary = document.getElementById("orderSummary");
    const breakdown = document.getElementById("priceBreakdown");
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    if (cartBox && totalText) {
        cartBox.innerHTML = cart.length
            ? cart.map((item, i) => `<div class="cart-item"><span>${item.name} - ₹${item.price}</span><button class="btn-remove" onclick="removeFromCart(${i})">Remove</button></div>`).join("")
            : "<p>Your cart is empty.</p>";
        totalText.innerText = "Total: ₹" + total;
    }

    if (summary && breakdown) {
        const rows = cart.map(item => `<tr><td>${item.name}</td><td>₹${item.price}</td></tr>`).join("");
        const delivery = cart.length ? 50 : 0;
        summary.innerHTML = `<tr><th>Item</th><th>Amount</th></tr>${rows || "<tr><td colspan='2'>No items in cart.</td></tr>"}`;
        breakdown.innerHTML = `<tr><th>Price Breakdown</th><th>Amount</th></tr><tr><td>Subtotal</td><td>₹${total}</td></tr><tr><td>Delivery</td><td>₹${delivery}</td></tr><tr><th>Total</th><th>₹${total + delivery}</th></tr>`;
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    displayCart();
}

function filterProducts() {
    const cat = document.getElementById("categoryFilter").value;
    localStorage.setItem("preferredCategory", cat);
    for (const card of document.getElementsByClassName("card")) {
        card.style.display = (cat === "all" || card.dataset.category === cat) ? "" : "none";
    }
}

function toggleDetails(btn) {
    const hidden = btn.nextElementSibling.classList.toggle("hidden");
    btn.innerText = hidden ? "More Details" : "Hide Details";
}

function validateCheckout(e) {
    e.preventDefault();
    const name = document.getElementById("custName").value.trim();
    const addr = document.getElementById("custAddress").value.trim();
    const nameErr = document.getElementById("nameErr");
    const addrErr = document.getElementById("addressErr");
    const msg = document.getElementById("successMsg");

    nameErr.innerText = name ? "" : "Please enter your full name.";
    addrErr.innerText = !addr ? "Please enter your delivery address." : addr.length < 10 ? "Address is too short." : "";
    msg.classList.add("hidden");

    if (!name || addr.length < 10) return;
    if (!cart.length) return alert("Please add items to cart before checking out.");
    msg.classList.remove("hidden");
    cart = [];
    saveCart();
    displayCart();
    e.target.reset();
}

function validateEnquiry(e) {
    e.preventDefault();
    const email = document.getElementById("enqEmail").value.trim();
    const text = document.getElementById("enqMessage").value.trim();
    const emailErr = document.getElementById("emailErr");
    const msgErr = document.getElementById("msgErr");
    const ok = document.getElementById("enqSuccess");

    emailErr.innerText = email.includes("@") ? "" : "Please enter a valid email address.";
    msgErr.innerText = text ? "" : "Message cannot be empty.";
    ok.classList.add("hidden");

    if (email.includes("@") && text) {
        ok.classList.remove("hidden");
        e.target.reset();
    }
}

window.onload = function () {
    displayCart();
    const filter = document.getElementById("categoryFilter");
    const saved = localStorage.getItem("preferredCategory");
    if (filter && saved) {
        filter.value = saved;
        filterProducts();
    }
};
