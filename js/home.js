// Load data from localStorage
const products = JSON.parse(localStorage.getItem('products')) || [];
const orders = JSON.parse(localStorage.getItem('orders')) || [];
const currentUser = localStorage.getItem('currentUser');


function calculateDashboard() {
    const totalItems = products.length;
    const belowMin = products.filter(p => p.stock > 0 && p.stock < (p.minimum || 10)).length;
    const noQty = products.filter(p => p.stock <= 0).length;
    const totalOrders = orders.length
    const pendingOrders = orders.filter(o => o.status === 'pending').length;

    // Update the UI
    document.getElementById('total-items').innerText = totalItems;
    document.getElementById('below-min-items').innerText = belowMin;
    document.getElementById('no-qty-items').innerText = noQty;
    document.getElementById('total-orders').innerText = totalOrders;
    document.getElementById('pending-orders').innerText = pendingOrders;

    document.getElementById('user').innerText = currentUser;
    document.getElementById('logout').hidden = false;
}

// Initialize calculations
calculateDashboard();