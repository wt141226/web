'use strict';

const DATA_URLS = {
    products: 'data/products.json',
    categories: 'data/categories.json',
    pricing: 'data/pricing.json'
};

const dataCache = {};

async function fetchJSON(url) {
    const res = await fetch(url);
    if (!res.ok) {
        throw new Error(`Could not load ${url} (HTTP ${res.status})`);
    }
    return res.json();
}

function getData(name) {
    if (!dataCache[name]) {
        dataCache[name] = fetchJSON(DATA_URLS[name]).catch(err => {
            delete dataCache[name];
            throw err;
        });
    }
    return dataCache[name];
}

function getCart() {
    return JSON.parse(localStorage.getItem('pr5Cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('pr5Cart', JSON.stringify(cart));
    renderNav(document.getElementById('site-nav'));
    setActiveNav(parseHash(window.location.hash).path);
}

function addToCart(product) {
    const cart = getCart();
    const item = cart.find(i => i.id === product.id);
    if (item) {
        item.qty++;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
    }
    saveCart(cart);
    alert(`${product.name} was added to your cart!`);
}

function toggleDetails(btn) {
    const hidden = btn.nextElementSibling.classList.toggle('hidden');
    btn.innerText = hidden ? 'More Details' : 'Hide Details';
}

function productCardHTML(p) {
    return `
        <div class="card" data-category="${p.category}">
            <div class="product-icon">${p.icon}</div>
            <h3>${p.name}</h3>
            <p class="price">₹${p.price}</p>
            <button class="btn-toggle" onclick="toggleDetails(this)">More Details</button>
            <p class="details hidden">${p.desc}</p>
            <button class="btn-action" data-add-id="${p.id}">Add to Cart</button>
        </div>
    `;
}
