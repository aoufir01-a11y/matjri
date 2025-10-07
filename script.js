// Sample products data (will be saved to localStorage)
let products = [
    { id: 1, name: 'هاتف ذكي', price: 299, image: 'https://via.placeholder.com/250x200?text=Phone' },
    { id: 2, name: 'لابتوب', price: 999, image: 'https://via.placeholder.com/250x200?text=Laptop' },
    { id: 3, name: 'سماعات', price: 49, image: 'https://via.placeholder.com/250x200?text=Headphones' },
    { id: 4, name: 'كاميرا', price: 599, image: 'https://via.placeholder.com/250x200?text=Camera' }
];

// Shopping cart array
let cart = [];

// Load products from localStorage on page load
function loadProducts() {
    const savedProducts = localStorage.getItem('ecommerceProducts');
    if (savedProducts) {
        products = JSON.parse(savedProducts);
    } else {
        // Save initial products if none exist
        saveProducts();
    }
}

// Save products to localStorage
function saveProducts() {
    localStorage.setItem('ecommerceProducts', JSON.stringify(products));
}

// Generate unique ID for new products
function generateId() {
    return Date.now(); // Simple unique ID based on timestamp
}

// Function to render products
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>السعر: $${product.price}</p>
            <button class="add-to-cart" onclick="addToCart(${product.id})">إضافة إلى السلة</button>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Function to add new product via form
function addNewProduct(event) {
    event.preventDefault(); // Prevent form submission
    
    const name = document.getElementById('productName').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const image = document.getElementById('productImage').value;
    
    if (!name || !price || !image) {
        alert('يرجى ملء جميع الحقول!');
        return;
    }
    
    const newProduct = {
        id: generateId(),
        name: name,
        price: price,
        image: image
    };
    
    products.push(newProduct);
    saveProducts(); // Save to localStorage
    renderProducts(); // Re-render the products list
    
    // Clear the form
    document.getElementById('addProductForm').reset();
    
    alert('تم إضافة المنتج بنجاح!');
}

// Function to add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCart();
}

// Function to remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Function to update cart display
function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const total = document.getElementById('total');
    
    cartItems.innerHTML = '';
    let subtotal = 0;
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item');
        cartItem.innerHTML = `
            <span>${item.name} (x${item.quantity}) - $${item.price * item.quantity}</span>
            <button class="remove-item" onclick="removeFromCart(${item.id})">إزالة</button>
        `;
        cartItems.appendChild(cartItem);
        subtotal += item.price * item.quantity;
    });
    
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    total.textContent = subtotal;
}

// Checkout function (basic alert for demo)
document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('السلة فارغة!');
    } else {
        alert('تم إتمام الشراء بنجاح! الإجمالي: $' + document.getElementById('total').textContent);
        cart = []; // Clear cart
        updateCart();
    }
});

// Basic search functionality (demo - filters products)
document.querySelector('.search-bar button').addEventListener('click', () => {
    const query = document.querySelector('.search-bar input').value.toLowerCase();
    const filteredProducts = products.filter(p => p.name.toLowerCase().includes(query));
    // For simplicity,