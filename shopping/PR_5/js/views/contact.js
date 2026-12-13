'use strict';

function contactView(app) {
    app.innerHTML = `
        <div class="form-container">
            <h2>Send an Enquiry</h2>
            <form id="enquiryForm">
                <div class="input-group">
                    <input type="email" id="enqEmail" placeholder="Email Address">
                    <span class="error-msg" id="emailErr"></span>
                </div>
                <div class="input-group">
                    <textarea id="enqMessage" placeholder="Your Query/Message..."></textarea>
                    <span class="error-msg" id="msgErr"></span>
                </div>
                <button type="submit" class="btn-action w-100">Submit Enquiry</button>
            </form>
            <p id="enqSuccess" class="success-msg hidden">We have received your enquiry!</p>
        </div>
    `;

    app.querySelector('#enquiryForm').addEventListener('submit', e => {
        e.preventDefault();
        const email = app.querySelector('#enqEmail').value.trim();
        const text = app.querySelector('#enqMessage').value.trim();
        const ok = app.querySelector('#enqSuccess');

        app.querySelector('#emailErr').textContent = email.includes('@') ? '' : 'Please enter a valid email address.';
        app.querySelector('#msgErr').textContent = text ? '' : 'Message cannot be empty.';
        ok.classList.add('hidden');

        if (email.includes('@') && text) {
            ok.classList.remove('hidden');
            e.target.reset();
        }
    });
}
