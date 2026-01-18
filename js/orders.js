const currentUser = localStorage.getItem('currentUser');
let products = JSON.parse(localStorage.getItem('products')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let tempCart = [];

const orderModal = document.getElementById('order-modal');
const itemSelect = document.getElementById('item-select');
const cartTableBody = document.getElementById('cart-table-body');
const grandTotalDisplay = document.getElementById('grand-total');
document.getElementById('user').innerText = currentUser;
document.getElementById('logout').hidden = false;

// --- Modal Controls ---
window.openOrderModal = () => {
    tempCart = [];
    renderCart();
    populateProductSelect();
    orderModal.style.display = "block";
}

window.closeOrderModal = () => {
    orderModal.style.display = "none";
}

function populateProductSelect() {
    itemSelect.options.length = 0;
    products.forEach(p=> {
        if(p.stock < p.minimum) {
            const option = document.createElement('option');
            option.value = p.id;
            option.text = p.name;

            itemSelect.appendChild(option);
        }
    });
}

// --- Cart Logic ---
window.addItemToCart = () => {
    const productId = itemSelect.value;
    const qty = parseInt(document.getElementById('item-qty').value);
    let orderProduct = products.find(p => p.id === Number(productId));

    if (productId === "" || qty <= 0) return alert("Select a product and valid quantity");

    console.log(orderProduct);

    // Check if adding this exceeds stock (considering items already in cart)
    const existingInCart = tempCart.find(item => item.id === Number(productId));

    if (existingInCart) {
        existingInCart.qty += qty;
        existingInCart.subtotal = existingInCart.qty * existingInCart.price;
    } else {
        tempCart.push({
            id: orderProduct.id,
            name: orderProduct.name,
            qty: qty,
        });
    }

    renderCart();
}

function renderCart() {
    cartTableBody.innerHTML = '';
    let total = 0;

    tempCart.forEach((item, index) => {
        cartTableBody.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.qty}</td>
                <td><button class="btn-delete" onclick="removeFromCart(${index})">Remove</button></td>
            </tr>`;
    });

    grandTotalDisplay.innerText = tempCart.reduce((sum, item) => sum + item.qty, 0);;
    document.getElementById('finalize-btn').disabled = tempCart.length === 0;
}

window.removeFromCart = (index) => {
    tempCart.splice(index, 1);
    renderCart();
}

// --- Finalize Order ---
window.finalizeOrder = () => {
    // 1. Update Stock in Products Array
    const d = new Date();
    tempCart.forEach(cartItem => {
        const product = products.find(p => p.id === cartItem.id || p.name === cartItem.name);
        if (product) product.stock -= cartItem.qty;
    });

    // 2. Create Order Record
    const newOrder = {
        id: `PO${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${orders.length + 1}`,
        date: new Date().toLocaleString(),
        items: tempCart.map(i => `${i.name} (x${i.qty})`).join(', '),
        total: parseFloat(grandTotalDisplay.innerText),
        status: 'pending'
    };

    orders.push(newOrder);

    // 3. Save to LocalStorage
    localStorage.setItem('products', JSON.stringify(products));
    localStorage.setItem('orders', JSON.stringify(orders));

    alert("Order Saved Successfully!");
    closeOrderModal();
    renderOrderHistory();
}

function renderOrderHistory() {
    const historyTable = document.getElementById('order-history-table');
    const currentUserRole = localStorage.getItem('userRole');
    const urlParams = new URLSearchParams(window.location.search);
    const filter = urlParams.get('orders');
    let filterOrders = orders;


    if(filter === 'pending') {
        filterOrders = orders.filter(o => o.status === 'pending');
        console.log(filterOrders)
    }

    filterOrders.forEach(o => {
        if(o.status === 'pending') {
            if (currentUserRole === 'admin') {
                actionContent = `<button class="btn-edit" onclick="approveOrder('${o.id}')">Approve</button>`;
            } else {
                actionContent = `<span style="color: #666; font-style: italic;">Awaiting Admin</span>`;
            }
        } else {
            actionContent = `<span style="color: green; font-weight: bold;">✓ Approved</span>`;
        }

        const row = `
            <tr>
                <td>${o.id}</td>
                <td>${o.date}</td>
                <td>${o.items}</td>
                <td>${o.total}</td>
                <td><small>${o.status}</small></td>
                <td>${actionContent}</td>
            </tr>
        `;

        historyTable.innerHTML += row;
    });
}

window.approveOrder = (orderId) => {
    console.log(orderId);
    const order = orders.find(o => o.id === orderId);
    if (order && order.status === 'pending') {
        if (confirm(`Approve Order ${orderId}?`)) {
            order.status = 'approved';
            localStorage.setItem('orders', JSON.stringify(orders));
            renderOrderHistory();
        }
    }
}

// Initial Load
renderOrderHistory();