/* LIVORA customer account pages - browser-side demonstration only. */
(function () {
    const user = JSON.parse(localStorage.getItem('loggedInUser') || 'null');
    if (!user || !user.email) {
        const requested = window.location.pathname.split('/').pop() || 'dashboard.html';
        window.location.replace('login.html?return=' + encodeURIComponent(requested));
        return;
    }

    const emailKey = user.email.toLowerCase().replace(/[^a-z0-9]/g, '_');
    const money = value => '₱' + Number(value || 0).toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const safe = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
    const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (error) { return fallback; } };
    const page = document.body.dataset.accountPage || 'dashboard';
    document.querySelectorAll('.account-sidebar .account-nav-item[href]').forEach(link => { if (link.getAttribute('href') === (window.location.pathname.split('/').pop() || 'dashboard.html')) link.classList.add('active'); });

    document.querySelectorAll('[data-account-name]').forEach(el => el.textContent = user.name || 'Customer');
    document.querySelectorAll('[data-account-email]').forEach(el => el.textContent = user.email);
    const navAccount = document.getElementById('navAccount');
    if (navAccount) { navAccount.textContent = 'My Account'; navAccount.href = 'dashboard.html'; }

    document.querySelectorAll('[data-sign-out]').forEach(button => button.addEventListener('click', () => {
        localStorage.removeItem('loggedInUser');
        window.location.href = 'index.html';
    }));

    const wishlist = read('wishlist_' + user.email.toLowerCase(), []);
    const orders = read('livoraOrders', []).filter(order => (order.customer?.email || '').toLowerCase() === user.email.toLowerCase());
    const addresses = read('livoraAddresses_' + emailKey, []);
    const settings = read('livoraSettings_' + emailKey, { emailUpdates: true, orderUpdates: true });

    if (page === 'dashboard') {
        const pending = orders.filter(order => !/delivered|completed|cancelled/i.test(order.status || '')).length;
        const completed = orders.filter(order => /delivered|completed/i.test(order.status || '')).length;
        document.getElementById('metricOrders').textContent = orders.length;
        document.getElementById('metricPending').textContent = pending;
        document.getElementById('metricCompleted').textContent = completed;
        document.getElementById('metricWishlist').textContent = wishlist.length;
        const recent = document.getElementById('recentOrders');
        const sorted = [...orders].sort((a,b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)).slice(0, 4);
        recent.innerHTML = sorted.length ? sorted.map(order => `<tr><td>${safe(order.reference || 'Order')}</td><td>${new Date(order.createdAt).toLocaleDateString('en-PH')}</td><td>${money(order.subtotal)}</td><td><span class="account-status">${safe(order.status || 'Pending')}</span></td><td><a class="account-order-track-link" href="track-order.html?order=${encodeURIComponent(order.reference || '')}&phone=${encodeURIComponent(order.customer?.phone || order.deliveryAddress?.phone || '')}">Track order →</a></td></tr>`).join('') : '<tr><td colspan="5" class="account-empty-cell">You have no orders yet. Your purchases will appear here.</td></tr>';
    }

    if (page === 'orders') {
        const target = document.getElementById('ordersList');
        const sorted = [...orders].sort((a,b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        target.innerHTML = sorted.length ? sorted.map(order => `<article class="account-order-card"><div class="account-order-top"><div><span class="account-muted">ORDER REFERENCE</span><h3>${safe(order.reference || 'LIVORA Order')}</h3><p>${new Date(order.createdAt).toLocaleString('en-PH')}</p></div><span class="account-status">${safe(order.status || 'Pending confirmation')}</span></div><div class="account-order-items">${(order.items || []).map(item => `<div><img src="${safe(item.image || 'images/livora-logo.png')}" alt=""><span>${safe(item.name)} <small>× ${Number(item.quantity) || 1}</small></span><strong>${money((Number(item.price) || 0) * (Number(item.quantity) || 1))}</strong></div>`).join('')}</div><div class="account-order-bottom"><span>Payment: ${safe(order.payment || 'Not specified')}</span><strong>Total: ${money(order.subtotal)}</strong></div><a class="account-order-track-link" href="track-order.html?order=${encodeURIComponent(order.reference || '')}&phone=${encodeURIComponent(order.customer?.phone || order.deliveryAddress?.phone || '')}">View delivery progress →</a></article>`).join('') : '<div class="account-empty"><h3>No orders yet</h3><p>When you place an order, its details and status will appear here.</p><a class="account-primary-link" href="products.html">Explore furniture</a></div>';
    }

    if (page === 'profile') {
        document.getElementById('profileName').value = user.name || '';
        document.getElementById('profileEmail').value = user.email || '';
        document.getElementById('profileForm').addEventListener('submit', event => {
            event.preventDefault();
            const name = document.getElementById('profileName').value.trim();
            if (!name) return;
            const accounts = read('accounts', []);
            const account = accounts.find(item => item.email.toLowerCase() === user.email.toLowerCase());
            if (account) account.name = name;
            localStorage.setItem('accounts', JSON.stringify(accounts));
            user.name = name;
            localStorage.setItem('loggedInUser', JSON.stringify(user));
            document.querySelectorAll('[data-account-name]').forEach(el => el.textContent = name);
            document.getElementById('profileMessage').textContent = 'Your profile has been updated.';
        });
    }

    if (page === 'addresses') {
        const list = document.getElementById('addressList');
        const render = () => {
            const current = read('livoraAddresses_' + emailKey, []);
            list.innerHTML = current.length ? current.map((address, index) => `<article class="account-address-card"><div><strong>${safe(address.label || 'Delivery address')}</strong><p>${safe(address.fullName)} · ${safe(address.phone)}</p><p>${safe(address.address)}, ${safe(address.city)}, ${safe(address.province)} ${safe(address.postalCode)}</p></div><button type="button" class="account-text-button" data-remove-address="${index}">Remove</button></article>`).join('') : '<div class="account-empty-cell">No saved addresses yet. Add an address for quicker checkout.</div>';
            list.querySelectorAll('[data-remove-address]').forEach(button => button.addEventListener('click', () => { const updated = read('livoraAddresses_' + emailKey, []); updated.splice(Number(button.dataset.removeAddress), 1); localStorage.setItem('livoraAddresses_' + emailKey, JSON.stringify(updated)); render(); }));
        };
        document.getElementById('addressForm').addEventListener('submit', event => {
            event.preventDefault();
            const form = event.currentTarget;
            const data = Object.fromEntries(new FormData(form).entries());
            const current = read('livoraAddresses_' + emailKey, []);
            current.push(data);
            localStorage.setItem('livoraAddresses_' + emailKey, JSON.stringify(current));
            form.reset(); render();
        });
        render();
    }

    if (page === 'settings') {
        document.getElementById('emailUpdates').checked = !!settings.emailUpdates;
        document.getElementById('orderUpdates').checked = !!settings.orderUpdates;
        document.getElementById('settingsForm').addEventListener('submit', event => {
            event.preventDefault();
            localStorage.setItem('livoraSettings_' + emailKey, JSON.stringify({ emailUpdates: document.getElementById('emailUpdates').checked, orderUpdates: document.getElementById('orderUpdates').checked }));
            document.getElementById('settingsMessage').textContent = 'Your preferences have been saved.';
        });
        document.getElementById('passwordForm').addEventListener('submit', event => {
            event.preventDefault();
            const current = document.getElementById('currentPassword').value;
            const next = document.getElementById('newPassword').value;
            const confirm = document.getElementById('confirmNewPassword').value;
            const message = document.getElementById('passwordMessage');
            const accounts = read('accounts', []);
            const account = accounts.find(item => item.email.toLowerCase() === user.email.toLowerCase());
            if (!account || account.password !== current) { message.textContent = 'Your current password is incorrect.'; message.style.color = '#a34f45'; return; }
            if (next.length < 6 || next !== confirm) { message.textContent = next !== confirm ? 'The new passwords do not match.' : 'Use at least 6 characters for your new password.'; message.style.color = '#a34f45'; return; }
            account.password = next;
            localStorage.setItem('accounts', JSON.stringify(accounts));
            document.getElementById('passwordForm').reset();
            message.textContent = 'Your password has been updated in this browser.';
            message.style.color = '#55704d';
        });
    }
})();
