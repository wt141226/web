'use strict';

async function homeView(app) {
    app.innerHTML = `
        <div class="banner">
            <h2>Discover Quality Products</h2>
            <p>Your one-stop shop for electronics, fashion, and books.</p>
        </div>
        <div class="product-grid" id="featuredGrid"><p>Loading featured products...</p></div>
    `;

    const grid = app.querySelector('#featuredGrid');
    try {
        const products = await getData('products');
        const featured = products.slice(0, 4);
        grid.innerHTML = featured.map(productCardHTML).join('');
        grid.querySelectorAll('[data-add-id]').forEach(btn => {
            btn.addEventListener('click', () => {
                const prod = featured.find(p => p.id === Number(btn.dataset.addId));
                if (prod) addToCart(prod);
            });
        });
    } catch (e) {
        grid.innerHTML = `<p class="error-msg">Error loading products: ${e.message}. Run using Live Server.</p>`;
    }
}
