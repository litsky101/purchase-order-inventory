const modal = document.getElementById('product-modal');
const productForm = document.getElementById('product-form');
const inventoryTable = document.getElementById('inventory-table');
const modalTitle = document.getElementById('modal-title');
const currentUser = localStorage.getItem('currentUser');

let products = JSON.parse(localStorage.getItem('products')) || [];

document.getElementById('user').innerText = currentUser;
document.getElementById('logout').hidden = false;

// --- Modal Controls ---
window.openModal = (index = null) => {
    modal.style.display = "block";
    if (index !== null) {
        // Prepare for Edit
        modalTitle.innerText = "Edit Product";
        const p = products[index];
        document.getElementById('name').value = p.name;
        document.getElementById('stock').value = p.stock;
        document.getElementById('min-qty').value = p.minimum;
        document.getElementById('edit-index').value = index;
    } else {
        // Prepare for Create
        modalTitle.innerText = "Add New Product";
        productForm.reset();
        document.getElementById('edit-index').value = "";
    }
}

window.closeModal = () => {
    modal.style.display = "none";
    productForm.reset();
}

// Close modal if user clicks outside of the box
window.onclick = (event) => {
    if (event.target == modal) closeModal();
}

// --- CRUD Logic ---
function displayProducts() { 
    // 1. Get the filter from the URL (e.g., ?filter=belowMin)
    const urlParams = new URLSearchParams(window.location.search);
    const filter = urlParams.get('filter');

    // 2. Filter the array based on the parameter
    let filteredProducts = products;
    let statusText = "Showing: All Products";

    if (filter === 'belowMin') {
        filteredProducts = products.filter(p => p.stock > 0 && p.stock < (p.minimum || 10));
        statusText = "Showing: Below Minimum Stock";
    } else if (filter === 'noQty') {
        filteredProducts = products.filter(p => p.stock <= 0);
        statusText = "Showing: Out of Stock";
    }

    // 3. (Optional) Show a badge indicating the current filter
    const statusContainer = document.getElementById('filter-status');
    if(statusContainer) statusContainer.innerHTML = `<span class="filter-badge">${statusText}</span>`;

    inventoryTable.innerHTML = '';

    filteredProducts.forEach((product, index) => {
        const row = `<tr>
            <td>${product.name}</td>
            <td>${product.stock}</td>
            <td>
                <div class="status ${product.stock < product.minimum && product.stock > 0 ? "warning" : product.stock < 1 ? "danger" : ""}">
                    ${product.stock < product.minimum && product.stock > 0 ? "<span>Below minimum </span>" : product.stock < 1 ? "<span>Out of Stock</span>" : "In Stock"}
                </div>
            </td>
            <td>
                <button class="btn-edit" onclick="openModal(${index})">Edit</button>
                <button class="btn-delete" onclick="deleteProduct(${index})">Delete</button>
            </td>
        </tr>`;
        inventoryTable.innerHTML += row;
    });
}

productForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const index = document.getElementById('edit-index').value;
    const newProduct = {
        id: products.length + 1,
        name: document.getElementById('name').value,
        stock: parseInt(document.getElementById('stock').value),
        minimum: parseInt(document.getElementById('min-qty').value)
    };

    if (index === "") {
        products.push(newProduct);
    } else {
        products[index] = newProduct;
    }

    localStorage.setItem('products', JSON.stringify(products));
    closeModal();
    displayProducts();
});

window.deleteProduct = (index) => {
    if(confirm("Are you sure you want to delete this product?")) {
        products.splice(index, 1);
        localStorage.setItem('products', JSON.stringify(products));
        displayProducts();
    }
};

displayProducts();