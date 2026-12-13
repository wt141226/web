'use strict';

async function checkoutView(app) {
    let pricing = { currency: '₹', delivery: 50 };
    try {
        pricing = await getData('pricing');
    } catch {}

    app.innerHTML = `
        <div class="cart-container">
            <div class="cart-items-section">
                <h2>Order Summary</h2>
                <table id="orderSummary"></table>
                <table id="priceBreakdown"></table>
            </div>
            <div class="checkout-section">
                <h2>Checkout Details</h2>
                <form id="checkoutForm">
                    <div class="input-group">
                        <input type="text" id="custName" placeholder="Full Name">
                        <span class="error-msg" id="nameErr"></span>
                    </div>
                    <div class="input-group">
                        <textarea id="custAddress" placeholder="Delivery Address"></textarea>
                        <span class="error-msg" id="addressErr"></span>
                    </div>
                    <button type="submit" class="btn-action w-100">Confirm Order</button>
                </form>
                <p id="successMsg" class="success-msg hidden">Order placed successfully!</p>
            </div>
        </div>
    `;

    const drawSummary = () => {
        const cart = getCart();
        const c = pricing.currency;
        const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
        const del = cart.length ? pricing.delivery : 0;
        const rows = cart.map(i => `<tr><td>${i.name}</td><td>${i.qty}</td><td>${c}${i.price * i.qty}</td></tr>`).join('');

        app.querySelector('#orderSummary').innerHTML = `
            <tr><th>Item</th><th>Qty</th><th>Amount</th></tr>
            ${rows || "<tr><td colspan='3'>No items in cart.</td></tr>"}
        `;
        app.querySelector('#priceBreakdown').innerHTML = `
            <tr><th>Price Breakdown</th><th>Amount</th></tr>
            <tr><td>Subtotal</td><td>${c}${subtotal}</td></tr>
            <tr><td>Delivery</td><td>${c}${del}</td></tr>
            <tr><th>Total</th><th>${c}${subtotal + del}</th></tr>
        `;
    };

    app.querySelector('#checkoutForm').addEventListener('submit', e => {
        e.preventDefault();
        const name = app.querySelector('#custName').value.trim();
        const addr = app.querySelector('#custAddress').value.trim();
        const msg = app.querySelector('#successMsg');

        app.querySelector('#nameErr').textContent = name ? '' : 'Please enter your full name.';
        app.querySelector('#addressErr').textContent = !addr
            ? 'Please enter your delivery address.'
            : addr.length < 10
                ? 'Address is too short.'
                : '';
        msg.classList.add('hidden');

        if (!name || addr.length < 10) return;
        if (!getCart().length) {
            alert('Please add items to cart before checking out.');
            return;
        }

        msg.classList.remove('hidden');
        saveCart([]);
        drawSummary();
        e.target.reset();
    });

    drawSummary();
}
