/* LIVORA order tracking - front-end demonstration using browser storage. */
(function () {
    const read = (key, fallback) => {
        try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
        catch (error) { return fallback; }
    };
    const safe = value => String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char]));
    const money = value => '₱' + Number(value || 0).toLocaleString('en-PH', {
        minimumFractionDigits: 2, maximumFractionDigits: 2
    });
    const normalizePhone = value => String(value || '').replace(/\D/g, '');
    const statuses = [
        'Pending confirmation', 'Confirmed', 'Preparing order',
        'Ready for delivery', 'Out for delivery', 'Delivered'
    ];
    const statusNotes = {
        'Pending confirmation': 'Your order has been received and is waiting for store confirmation.',
        'Confirmed': 'LIVORA has confirmed your order and is preparing the next steps.',
        'Preparing order': 'Your furniture is being prepared for dispatch.',
        'Ready for delivery': 'Your order is ready and waiting for delivery dispatch.',
        'Out for delivery': 'Your order is on its way to the delivery address.',
        'Delivered': 'Your order has been marked as delivered.',
        'Cancelled': 'This order has been cancelled. Please contact LIVORA if you need assistance.',
        'Delivery issue': 'There is an issue with the delivery. Please contact LIVORA for an update.'
    };
    const statusClass = status => String(status || '').toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
    const timeline = (order) => {
        const current = order.status || 'Pending confirmation';
        const history = Array.isArray(order.statusHistory) && order.statusHistory.length
            ? order.statusHistory
            : [{ status: current, updatedAt: order.createdAt, note: statusNotes[current] || '' }];
        const latestByStatus = new Map();
        history.forEach(entry => latestByStatus.set(entry.status, entry));
        const isAlternative = current === 'Cancelled' || current === 'Delivery issue';
        const currentIndex = statuses.indexOf(current);
        const steps = statuses.map((status, index) => {
            const entry = latestByStatus.get(status);
            const done = !isAlternative && currentIndex >= index;
            const active = status === current;
            const date = entry && entry.updatedAt ? new Date(entry.updatedAt).toLocaleString('en-PH') : '';
            return `<li class="tracking-step ${done ? 'is-complete' : ''} ${active ? 'is-current' : ''}">
                <span class="tracking-step-marker" aria-hidden="true">${done ? '✓' : index + 1}</span>
                <div><strong>${safe(status)}</strong>${active ? `<span class="tracking-current-label">Current status</span>` : ''}${date ? `<small>${safe(date)}</small>` : ''}</div>
            </li>`;
        }).join('');
        const alternative = isAlternative ? `<div class="tracking-alert ${current === 'Cancelled' ? 'is-cancelled' : ''}"><strong>${safe(current)}</strong><p>${safe(statusNotes[current] || '')}</p></div>` : '';
        return `${alternative}<ol class="tracking-timeline">${steps}</ol>`;
    };

    const trackForm = document.getElementById('trackOrderForm');
    if (trackForm) {
        const referenceInput = document.getElementById('trackingReference');
        const phoneInput = document.getElementById('trackingPhone');
        const result = document.getElementById('trackingResult');
        const message = document.getElementById('trackingMessage');
        const params = new URLSearchParams(window.location.search);
        if (params.get('order')) referenceInput.value = params.get('order');
        if (params.get('phone')) phoneInput.value = params.get('phone');

        // Keep locally stored tickets discoverable after the confirmation screen is closed.
        const savedTicketList = document.getElementById('savedTicketList');
        if (savedTicketList) {
            const savedOrders = read('livoraOrders', []).slice().sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
            savedTicketList.innerHTML = savedOrders.length ? savedOrders.map(order => `
                <article class="saved-ticket-card">
                    <div><span>ORDER TICKET</span><strong>${safe(order.reference)}</strong>
                    <small>${safe(new Date(order.createdAt).toLocaleDateString('en-PH'))} · ${safe(order.status || 'Pending confirmation')}</small></div>
                    <button type="button" data-open-ticket="${safe(order.reference)}">Track ticket</button>
                </article>`).join('') : '<p class="saved-ticket-empty">Your order tickets will appear here after checkout.</p>';
            savedTicketList.querySelectorAll('[data-open-ticket]').forEach(button => button.addEventListener('click', () => {
                const savedOrder = savedOrders.find(order => order.reference === button.dataset.openTicket);
                if (!savedOrder) return;
                referenceInput.value = savedOrder.reference;
                phoneInput.value = '';
                result.hidden = true;
                message.textContent = 'Ticket number loaded. Enter the contact number used at checkout, then select View order status.';
                phoneInput.focus();
            }));
        }

        trackForm.addEventListener('submit', event => {
            event.preventDefault();
            result.hidden = true;
            message.textContent = '';
            const reference = referenceInput.value.trim().toUpperCase();
            const phone = normalizePhone(phoneInput.value);
            const order = read('livoraOrders', []).find(item =>
                String(item.reference || '').toUpperCase() === reference &&
                (normalizePhone(item.customer?.phone) === phone || normalizePhone(item.deliveryAddress?.phone) === phone)
            );
            if (!order) {
                message.textContent = 'We could not find an order matching those details. Check your ticket number and contact number, then try again.';
                return;
            }
            const customerName = order.customer?.fullName || order.deliveryAddress?.fullName || 'Customer';
            const items = (order.items || []).map(item => `<li>${safe(item.name)} <span>× ${Math.max(1, Number(item.quantity) || 1)}</span></li>`).join('');
            const current = order.status || 'Pending confirmation';
            result.innerHTML = `<div class="tracking-result-heading"><div><span class="tracking-overline">ORDER TICKET</span><h2>${safe(order.reference)}</h2><p>Placed ${safe(new Date(order.createdAt).toLocaleString('en-PH'))}</p></div><span class="tracking-status ${statusClass(current)}">${safe(current)}</span></div>
                <div class="tracking-summary-grid"><div><span>Customer</span><strong>${safe(customerName)}</strong></div><div><span>Order subtotal</span><strong>${money(order.subtotal)}</strong></div><div><span>Payment method</span><strong>${safe(order.payment || 'Not specified')}</strong></div></div>
                <section class="tracking-progress-section"><h3>Delivery progress</h3><p>${safe(statusNotes[current] || 'Your order status has been updated.')}</p>${timeline(order)}</section>
                <section class="tracking-items-section"><h3>Items in this order</h3><ul>${items || '<li>Order items are unavailable.</li>'}</ul></section>
                <p class="tracking-help">Need help with this order? Please contact LIVORA and provide your order ticket number.</p>`;
            result.hidden = false;
            result.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    const adminList = document.getElementById('adminOrdersList');
    if (adminList) {
        const renderAdminOrders = () => {
            const orders = read('livoraOrders', []).slice().sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
            adminList.innerHTML = orders.length ? orders.map(order => {
                const status = order.status || 'Pending confirmation';
                const options = [...statuses, 'Delivery issue', 'Cancelled'];
                return `<article class="admin-order-card" data-admin-order="${safe(order.reference)}">
                    <div class="admin-order-heading"><div><span class="tracking-overline">ORDER TICKET</span><h2>${safe(order.reference)}</h2><p>${safe(new Date(order.createdAt).toLocaleString('en-PH'))}</p></div><strong class="tracking-status ${statusClass(status)}">${safe(status)}</strong></div>
                    <div class="admin-order-details"><div><span>Customer</span><strong>${safe(order.customer?.fullName || 'Guest customer')}</strong></div><div><span>Contact</span><strong>${safe(order.customer?.phone || 'Not provided')}</strong></div><div><span>Email</span><strong>${safe(order.customer?.email || 'Guest checkout')}</strong></div><div><span>Order subtotal</span><strong>${money(order.subtotal)}</strong></div></div>
                    <div class="admin-order-products"><strong>Items</strong><p>${(order.items || []).map(item => `${safe(item.name)} × ${Math.max(1, Number(item.quantity) || 1)}`).join(' · ')}</p></div>
                    <label class="admin-status-control">Update order status<select data-status-for="${safe(order.reference)}">${options.map(option => `<option value="${safe(option)}" ${option === status ? 'selected' : ''}>${safe(option)}</option>`).join('')}</select></label>
                </article>`;
            }).join('') : '<div class="tracking-empty"><h2>No orders yet</h2><p>Orders placed through checkout will appear here in this browser demo.</p></div>';

            adminList.querySelectorAll('select[data-status-for]').forEach(select => {
                select.addEventListener('change', () => {
                    const allOrders = read('livoraOrders', []);
                    const order = allOrders.find(item => item.reference === select.dataset.statusFor);
                    if (!order) return;
                    const nextStatus = select.value;
                    if (order.status === nextStatus) return;
                    order.status = nextStatus;
                    if (!Array.isArray(order.statusHistory)) {
                        order.statusHistory = [{ status: 'Pending confirmation', updatedAt: order.createdAt, note: statusNotes['Pending confirmation'] }];
                    }
                    order.statusHistory.push({ status: nextStatus, updatedAt: new Date().toISOString(), note: statusNotes[nextStatus] || '' });
                    localStorage.setItem('livoraOrders', JSON.stringify(allOrders));
                    renderAdminOrders();
                });
            });
        };
        renderAdminOrders();
    }
})();
