'use strict';

const SITE = {
    name: '🛍️ ShopEasy Portal',
    tagline: 'Smart Shopping Website Portal',
    year: 2026,
    address: 'Sector 29, Nigdi Pradhikaran, Akurdi, Pune - 411044',
    email: 'support@shopeasy.in',
    phone: '020-27653054'
};

const NAV_ITEMS = [
    { path: '', label: 'Home' },
    { path: 'products', label: 'Products' },
    { path: 'cart', label: 'Cart' },
    { path: 'checkout', label: 'Checkout' },
    { path: 'contact', label: 'Contact' }
];

function renderHeader(box) {
    box.innerHTML = `
        <div class="logo">${SITE.name}</div>
        <p>${SITE.tagline}</p>
    `;
}

function renderNav(box) {
    const count = getCart().reduce((sum, i) => sum + i.qty, 0);
    box.textContent = '';
    const ul = document.createElement('ul');

    NAV_ITEMS.forEach(item => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = '#/' + item.path;
        a.textContent = item.path === 'cart' ? `${item.label} (${count})` : item.label;
        a.dataset.route = item.path;
        li.appendChild(a);
        ul.appendChild(li);
    });

    box.appendChild(ul);
}

function setActiveNav(path) {
    document.querySelectorAll('#site-nav a[data-route]').forEach(a => {
        a.classList.toggle('active', a.dataset.route === path);
    });
}

function renderFooter(box) {
    box.innerHTML = `
        <p>&copy; ${SITE.year} ${SITE.name}</p>
        <p>${SITE.address} | Email: ${SITE.email} | Phone: ${SITE.phone}</p>
    `;
}
