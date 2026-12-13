'use strict';

async function productsView(app) {
    app.innerHTML = `
        <div class="banner">
            <h2>All Products</h2>
            <p>Browse our complete collection across all categories.</p>
        </div>
        <div class="filter-section">
            <label for="categoryFilter">Filter by Category: </label>
            <select id="categoryFilter"></select>
        </div>
        <div class="product-grid" id="productGrid"><p>Loading products...</p></div>
    `;

    const filter = app.querySelector('#categoryFilter');
    const grid = app.querySelector('#productGrid');

    try {
        const [products, categories] = await Promise.all([
            getData('products'),
            getData('categories')
        ]);

        filter.innerHTML = categories
            .map(c => `<option value="${c.value}">${c.label}</option>`)
            .join('');
        filter.value = localStorage.getItem('preferredCategory') || 'all';

        const draw = () => {
            const cat = filter.value;
            localStorage.setItem('preferredCategory', cat);
            const list = cat === 'all' ? products : products.filter(p => p.category === cat);
            grid.innerHTML = list.map(productCardHTML).join('');
            grid.querySelectorAll('[data-add-id]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const prod = products.find(p => p.id === Number(btn.dataset.addId));
                    if (prod) addToCart(prod);
                });
            });
        };

        filter.addEventListener('change', draw);
        draw();
    } catch (e) {
        grid.innerHTML = `<p class="error-msg">Error loading products: ${e.message}. Run using Live Server.</p>`;
    }
}
