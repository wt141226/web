'use strict';

async function cartView(app) {
    app.innerHTML = `
        <div class="cart-container">
            <div class="cart-items-section">
                <h2>Shopping Cart</h2>
                <div id="cartItems">Loading cart...</div>
                <h3 id="totalPrice">Total: ₹0</h3>
                <a href="#/checkout" class="btn-action">Proceed to Checkout</a>
            </div>
        </div>
    `;

    let currency = '₹';
    try {
        const pricing = await getData('pricing');
        currency = pricing.currency;
    } catch {}

    const draw = () => {
        const cart = getCart();
        const box = app.querySelector('#cartItems');
        const totalEl = app.querySelector('#totalPrice');
        const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

        if (!cart.length) {
            box.innerHTML = '<p>Your cart is empty.</p>';
            totalEl.textContent = `Total: ${currency}0`;
            return;
        }

        box.innerHTML = cart.map(i => `
            <div class="cart-item">
                <span>${i.name} - ${currency}${i.price} x ${i.qty}</span>
                <button class="btn-remove" data-remove="${i.id}">Remove</button>
                <button class="btn-toggle" data-inc="${i.id}">+</button>
                <button class="btn-toggle" data-dec="${i.id}">-</button>
            </div>
        `).join('');
        totalEl.textContent = `Total: ${currency}${total}`;

        box.querySelectorAll('[data-inc]').forEach(b => b.addEventListener('click', () => updateQty(Number(b.dataset.inc), 1)));
        box.querySelectorAll('[data-dec]').forEach(b => b.addEventListener('click', () => updateQty(Number(b.dataset.dec), -1)));
        box.querySelectorAll('[data-remove]').forEach(b => b.addEventListener('click', () => removeItem(Number(b.dataset.remove))));
    };

    const updateQty = (id, delta) => {
        let cart = getCart();
        const item = cart.find(i => i.id === id);
        if (item) item.qty += delta;
        saveCart(cart.filter(i => i.qty > 0));
        draw();
    };

    const removeItem = id => {
        saveCart(getCart().filter(i => i.id !== id));
        draw();
    };

    draw();
}
