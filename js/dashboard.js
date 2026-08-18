// MAHSULOTLAR
const productsData = [
    { id: 1, name: "Qirmizi T-shirt", price: 45000, emoji: "👕" },
    { id: 2, name: "Qora Jeans", price: 85000, emoji: "👖" },
    { id: 3, name: "Sneaker", price: 120000, emoji: "👟" },
    { id: 4, name: "Sun Glasses", price: 65000, emoji: "😎" },
    { id: 5, name: "Dress", price: 150000, emoji: "👗" },
    { id: 6, name: "Boots", price: 140000, emoji: "👢" },
    { id: 7, name: "Watch", price: 250000, emoji: "⌚" },
    { id: 8, name: "Bag", price: 180000, emoji: "👜" },
    { id: 9, name: "Smartphone", price: 3500000, emoji: "📱" },
    { id: 10, name: "Earbuds", price: 450000, emoji: "🎧" },
    { id: 11, name: "Sports Shirt", price: 55000, emoji: "🏃" },
    { id: 12, name: "Jacket", price: 200000, emoji: "🧥" },
];

let cart = [];

// CHECK LOGIN
function checkLogin() {
    const user = localStorage.getItem('currentUser');
    if (!user) {
        window.location.href = 'login.html';
    }
}

// MAHSULOTLARNI KO'RSATISH
function displayProducts(products) {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';

    if (products.length === 0) {
        grid.innerHTML = '<p style="text-align:center; grid-column:1/-1; color:#999;">Mahsulot topilmadi 😞</p>';
        return;
    }

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">${product.price.toLocaleString()} so'm</div>
                <button class="product-button" onclick="addToCart(${product.id})">
                    Savatga Qo'sh
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// SAVATGA QO'SHISH
function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartCount();
    showNotification(`✅ ${product.name} savatga qo'shildi!`);
}

// SAVAT HISOBI
function updateCartCount() {
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = total;
}

// SAVAT OCHISH
function openCart() {
    document.getElementById('cart-modal').classList.add('active');
    renderCart();
}

// SAVAT YOPISH
function closeCart() {
    document.getElementById('cart-modal').classList.remove('active');
}

// SAVAT RENDER
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartFooter = document.getElementById('cart-footer');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align:center; color:#999;">Savat bo\'sh 😢</p>';
        cartFooter.style.display = 'none';
        return;
    }

    cartFooter.style.display = 'block';
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div style="font-size:32px;">${item.emoji}</div>
            <div class="cart-item-info">
                <div style="font-weight:600;">${item.name}</div>
                <div style="color:var(--primary); font-weight:700;">${item.price.toLocaleString()} so'm</div>
                <div style="margin-top:8px;">
                    <button onclick="changeQuantity(${item.id}, -1)" style="background:var(--light); border:none; width:24px; cursor:pointer;">−</button>
                    <span style="margin:0 8px;">${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)" style="background:var(--light); border:none; width:24px; cursor:pointer;">+</button>
                    <button onclick="removeFromCart(${item.id})" style="background:none; border:none; color:red; cursor:pointer; float:right;">🗑️</button>
                </div>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    document.getElementById('cart-total').textContent = total.toLocaleString() + ' so\'m';
}

// MIQDOR O'ZGARTIRISH
function changeQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartCount();
            renderCart();
        }
    }
}

// SAVATDAN O'CHIRISH
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCart();
}

// QIDIRISH
function searchProducts() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const filtered = productsData.filter(p => p.name.toLowerCase().includes(query));
    displayProducts(filtered);
}

// SOTIB OLISH
function checkout() {
    if (cart.length === 0) return;

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`✅ Buyurtma qabul qilindi!\n\nJami: ${total.toLocaleString()} so'm\n\nBizning menedjer sizga tez orada bog'lanadi!`);
    
    cart = [];
    updateCartCount();
    closeCart();
}

// NOTIFICATION
function showNotification(message) {
    const notif = document.createElement('div');
    notif.className = 'notification';
    notif.textContent = message;
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 2000);
}

// PAGE LOAD
window.addEventListener('DOMContentLoaded', () => {
    checkLogin();
    displayProducts(productsData);
});