'use strict';

function notFoundView(app) {
    app.innerHTML = `
        <div class="banner">
            <h2>Page Not Found</h2>
            <p>The page you requested does not exist.</p>
            <a href="#/" class="btn-action">Go Home</a>
        </div>
    `;
}
